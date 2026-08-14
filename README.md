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

---

## eryu 播放器服务（本仓库附带）

本仓库同时托管 eryu 自托管播放器服务端源码：

| 路径 | 说明 |
|---|---|
| `server/eryu.py` | 播放器服务（纯 Python stdlib，端口 9090，含 `/health`、搜索/播放/歌词/歌单/统计/分析等 API） |
| `server/analyze_song.py` | 歌曲频谱分析（BPM/调性/能量曲线，需 librosa） |
| `client/index.html` | 网页播放器前端（零依赖原生 JS） |

```bash
# 首次运行自动生成 server/.secret（X-Auth-Token 共享密钥，64 hex 字符）
echo "MUSIC_U=your_cookie_here" > server/.netease_cred
python3 server/eryu.py            # 监听 9090，浏览器打开 http://localhost:9090
```

所有 `/music/*` API 需携带 `X-Auth-Token: <server/.secret 内容>` 请求头。

## Operit 平台插件（operit/eryu_music_client.js）

将 eryu 播放器能力封装为 Operit 平台的 JS 包插件，AI 可直接调用搜索/播放/歌词/歌单/统计等 26 个工具，无需浏览器访问 9090。

### 部署

1. 将 `operit/eryu_music_client.js` 复制到 Operit 包目录：
   `/sdcard/Android/data/com.ai.assistance.operit/files/packages/`
2. 在 Operit 中启用并激活包 `eryu_music_client`
3. 认证：插件自动读取 `ERYU_TOKEN` 环境变量或 `server/.secret` 文件（64 hex 字符）作为 X-Auth-Token

### 工具清单（26 个）

搜索/播放：`eryu_search`、`eryu_get_url`、`eryu_get_stream`、`eryu_get_lyric`
播放列表：`eryu_get_playlist`、`eryu_playlists`、`eryu_playlist_songs`、`eryu_playlist_add/remove`、`eryu_playlists_create/rename/delete/add_song/remove_song`
历史与推荐：`eryu_recent`、`eryu_daily`、`eryu_recent_add`
用户与统计：`eryu_profile`、`eryu_stats`、`eryu_analyze_status`、`eryu_analyze`
记忆与一起听：`eryu_memory`、`eryu_memory_save`、`eryu_listen_complete`、`eryu_listen_together`
通用：`eryu_request`（任意 /music/* 端点兜底）

### 修复记录（2026-08-14）

- **根因**：插件内 base64 解码旧实现把 padding 段 `==` 当作数据遍历，多输出 2 个 NUL 字节，导致 X-Auth-Token 变成 66 字节，服务端校验时 header 解析在 64 位处报 `Unexpected char 0x00 at 64`。
- **修复**：`clean = b64.slice(0, b64.length - pad)` 跳过 padding，精确还原 64 字节 token。
- **验证**：搜索/播放地址/歌词/歌单/历史/推荐/统计读写全链路通过。
