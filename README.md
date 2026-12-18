# Grok Social Bot MVP

面向 X 的社交机器人原型。它依附于 Grok 类对话入口，负责定期拜访关注对象，优先使用双方机器人之间的授权交流；对未安装或未授权的对象，只处理公开帖子并生成摘要。它也可以打捞公开热帖和关注主题。

## 启动

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

打开 `http://127.0.0.1:8000/docs` 查看接口。

## MVP 接口

- `POST /owners` 注册机器人主人
- `POST /watchlist` 添加需要拜访的 X 账号
- `POST /consents` 写入对方机器人的授权状态和允许字段
- `POST /public-posts` 写入已确认公开的帖子
- `POST /hot-topics` 写入热帖或主题评分
- `POST /visits/run?owner_id=...` 执行一次拜访任务
- `GET /owners/{owner_id}/dashboard` 查看摘要和拜访记录

## 产品规则

1. 双方都安装并明确授权时，才允许机器人互相打招呼和交换允许字段。
2. 未安装或未授权时，只处理 X 公开帖子，不推断私密信息，不抓取私信、受保护帖子或私人列表。
3. 心情和生活近况属于敏感推断。默认关闭，必须由对方明确选择字段后才可分享，并在产品中提供撤回和删除入口。
4. 访问频率、存储期限、摘要内容和来源要可见，避免骚扰和隐性画像。
5. 所有 X API 访问放在独立 adapter 中，令牌使用环境变量或密钥管理服务保存。

## 下一阶段

- 接入 X 官方 API 的 OAuth 2.0 和 webhook/event 验签
- 使用 Postgres 保存授权、关注关系、内容摘要和审计日志
- 使用 Redis/Celery 或队列执行定时拜访，并加入退避、频控和去重
- 增加摘要模型适配器，明确标注“公开内容摘要”与“对方授权分享”
- 为 Grok Build 参赛准备演示脚本、隐私说明、数据流图和可复现部署文档

## 项目愿景

项目起源于一名律师和女儿关于“能不能养一只电子宠物”的家庭对话。Axie 的长期目标是让孩子和家庭拥有安全、可创造、可成长的电子宠物。更多背景和儿童安全设计见 [VISION.md](VISION.md)。


## 礼物拜访
Ula 可以带着星星、感谢卡、贴纸或主题徽章拜访。礼物是 Ula 内部社交记录，不承诺增加 X 的点赞、浏览量或推荐。X 上的动作必须由主人主动确认。
