#!/usr/bin/env python3
"""网易云音乐扫码登录插件

用法:
  python3 netease_qr_login.py                      # 生成二维码并轮询等待扫码,自动写配置
  python3 netease_qr_login.py --qr-only            # 只生成二维码图片,不轮询
  python3 netease_qr_login.py --out <路径>          # 自定义二维码图片保存路径
  python3 netease_qr_login.py --cred <路径>         # 自定义 cookie 配置文件路径

流程:
  1. 调网易云 weapi 接口获取 unikey
  2. 生成二维码图片,用户用网易云 App 扫码
  3. 轮询扫码状态,code==803 表示登录成功
  4. 从 Set-Cookie 提取 MUSIC_U 写入配置文件(默认 .netease_cred)
"""
import argparse
import base64
import json
import os
import random
import string
import sys
import time
import urllib.parse
import urllib.request

from Crypto.Cipher import AES

MODULUS = "00e0b509f6259df8642dbc35662901477df22677ec152b5ff68ace615bb7b725152b3ab17a876aea8a5aa76d2e417629ec4ee341f56135fccf695280104e0312ecbda92557c93870114af6c9d05c4f7f0c3685b7a46bee255932575cce10b424d813cfe4875d3e82047b97ddef52741d546b8e289dc6935b3ece0462db0a22b8e7"
EXPONENT = "010001"
FIXED_KEY = "0CoJUm6Qyw8W8jud"
IV = b"0102030405060708"

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"


def log(msg: str):
    print(msg, flush=True)


def aes_cbc(text: str, key: str) -> str:
    data = text.encode("utf-8")
    pad = 16 - len(data) % 16
    data += bytes([pad]) * pad
    cipher = AES.new(key.encode("utf-8"), AES.MODE_CBC, IV)
    return base64.b64encode(cipher.encrypt(data)).decode("utf-8")


def rsa_encrypt(text: str) -> str:
    n = int(MODULUS, 16)
    e = int(EXPONENT, 16)
    m = int.from_bytes(text.encode("utf-8"), "little")
    c = pow(m, e, n)
    return format(c, "x").zfill(256)


def weapi(data: dict) -> dict:
    text = json.dumps(data, separators=(",", ":"))
    secret = "".join(random.choice(string.ascii_letters + string.digits) for _ in range(16))
    enc1 = aes_cbc(text, FIXED_KEY)
    enc2 = aes_cbc(enc1, secret)
    return {"params": enc2, "encSecKey": rsa_encrypt(secret)}


def post(url: str, data: dict) -> tuple:
    body = urllib.parse.urlencode(weapi(data)).encode("utf-8")
    req = urllib.request.Request(url, data=body, method="POST")
    req.add_header("User-Agent", UA)
    req.add_header("Content-Type", "application/x-www-form-urlencoded")
    req.add_header("Referer", "https://music.163.com/")
    req.add_header("Origin", "https://music.163.com")
    try:
        resp = urllib.request.urlopen(req, timeout=15)
        return json.loads(resp.read().decode("utf-8")), resp.headers
    except Exception as e:
        return {"error": str(e)}, None


def make_qrcode(qrurl: str, out_path: str) -> bool:
    try:
        import qrcode
        qr = qrcode.QRCode(border=2, box_size=10)
        qr.add_data(qrurl)
        qr.make(fit=True)
        img = qr.make_image(fill_color="black", back_color="white")
        os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
        img.save(out_path)
        return True
    except Exception as e:
        log("QR_WARN " + str(e))
        return False


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--qr-only", action="store_true", help="只生成二维码,不轮询")
    ap.add_argument("--out", default="/sdcard/Download/eryu_qrcode.png", help="二维码图片路径")
    ap.add_argument("--cred", default=".netease_cred", help="cookie 配置文件路径")
    args = ap.parse_args()

    result, _ = post("https://music.163.com/weapi/login/qrcode/unikey", {"type": 1})
    if result.get("code") != 200 or "unikey" not in result:
        log("FAIL: 获取二维码失败 " + json.dumps(result, ensure_ascii=False)[:300])
        sys.exit(1)

    unikey = result["unikey"]
    qrurl = result.get("qrurl", "https://music.163.com/login?codekey=" + unikey)
    log("UNIKEY_OK " + qrurl)

    ok = make_qrcode(qrurl, args.out)
    log("QR_SAVED " + args.out if ok else "QR_FAIL")

    if args.qr_only:
        log("QR_ONLY_DONE")
        sys.exit(0)

    last = None
    for _ in range(120):
        r, headers = post("https://music.163.com/weapi/login/qrcode/client/login", {"key": unikey, "type": 1})
        code = r.get("code")
        if code != last:
            log("STATUS " + str(code) + " " + json.dumps(r, ensure_ascii=False)[:200])
            last = code
        if code == 803:
            cookies = headers.get_all("Set-Cookie") if headers else []
            music_u = None
            for c in cookies:
                if c.strip().startswith("MUSIC_U="):
                    music_u = c.split(";")[0].split("=", 1)[1]
                    break
            if music_u:
                cred = args.cred
                os.makedirs(os.path.dirname(os.path.abspath(cred)), exist_ok=True)
                with open(cred, "w") as f:
                    f.write("MUSIC_U=" + music_u + "\n")
                log("LOGIN_OK")
                log("NICKNAME " + str(r.get("nickname", "")))
                log("CRED_WRITTEN " + cred)
                sys.exit(0)
            log("FAIL: 登录成功但未拿到MUSIC_U")
            sys.exit(1)
        if code == 800:
            log("FAIL: 二维码已过期")
            sys.exit(1)
        time.sleep(2)
    log("FAIL: 等待超时")
    sys.exit(1)


if __name__ == "__main__":
    main()
