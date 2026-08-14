# 网易云音乐扫码登录工具 (netease-qr-login)

自托管网易云播放器（如 [eryu](https://github.com/sebastianevan200-stack/eryu)）的扫码登录插件：
生成二维码 → 用户用网易云 App 扫码 → 自动获取 `MUSIC_U` cookie → 写入配置文件。

无需账号密码，无需手动复制 cookie，全程自动。

## 依赖

```bash
pip3 install --break-system-packages pycryptodome qrcode pillow
```

> 若系统有 PEP 668 保护，需要加 `--break-system-packages`。

## 用法

```bash
# 完整流程：生成二维码 + 轮询等待扫码 + 写配置
python3 netease_qr_login.py

# 只生成二维码图片，不轮询（适合 AI 助手分两步执行）
python3 netease_qr_login.py --qr-only

# 自定义二维码图片路径
python3 netease_qr_login.py --out /sdcard/Download/my_qr.png

# 自定义配置文件路径
python3 netease_qr_login.py --cred /path/to/.netease_cred
```

默认二维码输出：`/sdcard/Download/eryu_qrcode.png`
默认配置文件：当前目录下的 `.netease_cred`，内容为 `MUSIC_U=<值>`

## 扫码流程

1. 运行脚本后屏幕/图片会出现二维码（有效期约 2 分钟）
2. 打开网易云音乐 App → 扫一扫 → 扫码并确认登录
3. 脚本自动轮询，成功后打印 `LOGIN_OK` 并把 `MUSIC_U` 写入配置文件
4. 将配置文件内容填到 eryu 的 `server/.netease_cred`，启动 `python3 server/eryu.py` 即可

## 输出标记（供 AI 解析）

| 标记 | 含义 |
|---|---|
| `UNIKEY_OK <url>` | 二维码内容获取成功 |
| `QR_SAVED <path>` | 二维码图片已保存 |
| `STATUS <code>` | 轮询状态（800=过期，801=待扫码，802=已扫待确认，803=成功） |
| `LOGIN_OK` | 登录成功 |
| `NICKNAME <name>` | 登录账号昵称 |
| `CRED_WRITTEN <path>` | cookie 已写入 |

## MUSIC_U 有效期

无固定期限，一般可用数月。以下情况会失效：改密码、异地顶号、风控监测异常请求、长期不使用。失效后重新跑一次本脚本即可。

## 加密说明

网易云 weapi 加密：AES-CBC（固定密钥 `0CoJUm6Qyw8W8jud` + 随机 16 位 secret）+ RSA（公开公钥加密随机 secret）。
接口：`/weapi/login/qrcode/unikey` 获取二维码，`/weapi/login/qrcode/check` 轮询状态。
