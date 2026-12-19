# 早期 Python 原型操作说明

> 历史资料：该原型的 Python 源码及启动脚本不在当前仓库。运行当前版本请看[项目首页](../../README.md)。

## 1. 你现在拥有的东西

这是一个运行在电脑/服务器上的 Python 后端程序。它现在可以模拟：

- 机器人主人
- 关注的 X 账号
- 对方是否安装并授权机器人
- 对方公开帖子
- 一次拜访和摘要

当前还没有连接真实 X 账号，也没有自动登录 Grok。这样做是为了先验证产品逻辑，再接入真实账号权限。

## 2. 第一次启动

进入项目目录后执行：

```bash
cd /path/to/python-prototype
source .venv/bin/activate
uvicorn app.main:app --host 127.0.0.1 --port 8000
```

看到 `Application startup complete` 就表示启动成功。

浏览器打开：

```text
http://127.0.0.1:8000/docs
```

这里是自动生成的接口操作页面。每个接口都可以点击 `Try it out`，填入 JSON 后点击 `Execute`。

## 3. 创建主人

打开 `POST /owners`，输入：

```json
{
  "x_user_id": "my_x_account",
  "display_name": "我的机器人",
  "timezone": "Asia/Shanghai"
}
```

执行后会返回一个 `owner_id`。复制这个 ID，后面会用到。

## 4. 添加要拜访的账号

打开 `POST /watchlist`，把 `owner_id` 替换为上一步返回的值：

```json
{
  "owner_id": "替换成你的 owner_id",
  "target_x_user_id": "target_account_001",
  "cadence_minutes": 360,
  "purpose": "social"
}
```

`cadence_minutes: 360` 表示每 360 分钟允许拜访一次。测试阶段可以使用 30。

## 5. 模拟一条公开帖子

打开 `POST /public-posts`：

```json
{
  "x_user_id": "target_account_001",
  "post_id": "post_001",
  "text": "今天在研究人工智能和数字资产合规。",
  "created_at": "2026-12-17T10:00:00Z",
  "like_count": 20,
  "view_count": 1000,
  "topics": ["AI", "crypto", "compliance"]
}
```

## 6. 执行第一次拜访

浏览器打开 `POST /visits/run`，点击 `Try it out`，输入 `owner_id` 参数并执行。

因为目前没有给目标账号设置机器人授权，系统会生成 `public_digest`，意思是只整理公开帖子。

## 7. 模拟对方安装并授权机器人

打开 `POST /consents`，输入：

```json
{
  "target_x_user_id": "target_account_001",
  "bot_installed": true,
  "social_consent": true,
  "allowed_fields": ["greeting", "recent_posts"]
}
```

再次执行拜访后，结果类型会变成 `consented_visit`。

## 8. 查看主人面板

打开：

```text
GET /owners/{owner_id}/dashboard
```

把 URL 中的 `{owner_id}` 替换成实际 ID，就能看到关注列表、拜访记录和热门主题。

## 9. 停止服务

在运行 uvicorn 的终端按：

```text
Ctrl + C
```

下次启动仍然执行：

```bash
cd /path/to/python-prototype
source .venv/bin/activate
uvicorn app.main:app --host 127.0.0.1 --port 8000
```

## 10. 现在还不能做什么

- 不能直接读取你的 X 账号
- 不能自动访问真实用户
- 不能自动发帖、点赞、评论或私信
- 不能读取私信和受保护帖子
- 不能真正判断别人的心情
- 不能直接替你提交 Grok for Builders 申请

这些功能需要真实账户授权、X API 凭证、数据存储、频率限制和最终人工确认。

## 11. 一键启动

### 本地电脑

第一次运行：

```bash
cd /path/to/python-prototype
./start.sh
```

脚本会自动创建虚拟环境、安装依赖并启动服务。之后再次运行同一条命令即可。

### 服务器或云主机

安装 Docker 后，在项目目录运行：

```bash
docker compose up -d --build
```

然后访问：

```text
http://服务器IP:8000/docs
```

停止服务：

```bash
docker compose down
```

### 上传项目

上传以下文件和文件夹即可：

- `app/`
- `requirements.txt`
- `start.sh`
- `Dockerfile`
- `docker-compose.yml`
- `.env.example`

不要上传 `.env`、`.venv` 或任何真实密钥。
