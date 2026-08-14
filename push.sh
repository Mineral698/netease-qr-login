#!/bin/bash
# 推送到 GitHub: https://github.com/Mineral698/netease-qr-login
# 用法: GITHUB_TOKEN=<你的token> bash push.sh
set -e
REPO="https://github.com/Mineral698/netease-qr-login.git"
if [ -z "$GITHUB_TOKEN" ]; then
  echo "错误: 请先设置 GITHUB_TOKEN 环境变量（GitHub Personal Access Token，需 repo 权限）"
  exit 1
fi
git add -A
git -c user.name="Mineral698" -c user.email="mineral698@users.noreply.github.com" \
  commit -m "Add eryu player server, Operit plugin, docs" || echo "无变更可提交"
git push "https://x-access-token:${GITHUB_TOKEN}@github.com/Mineral698/netease-qr-login.git" main
echo "PUSH_OK"
