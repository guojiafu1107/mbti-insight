# MBTI Insight

一个基于 Next.js + Upstash Redis 的轻量级 MBTI 性格测试应用。

## 技术栈

- **前端**: Next.js 14 (App Router) + Tailwind CSS
- **后端**: Next.js API Routes (Serverless Functions)
- **数据库**: Upstash Redis
- **部署**: Vercel

## 功能特点

- 93题标准 MBTI 问卷
- 16种人格类型详细分析
- 结果分享功能
- 数据存储7天有效期
- 响应式设计，支持移动端

## 本地开发

1. 安装依赖:
```bash
npm install
```

2. 配置环境变量:
复制 `.env.local.example` 为 `.env.local`，填入你的 Upstash Redis 配置。

3. 运行开发服务器:
```bash
npm run dev
```

4. 打开 [http://localhost:3000](http://localhost:3000)

## 部署到 Vercel

1. 将代码推送到 GitHub
2. 登录 [Vercel](https://vercel.com)
3. 导入项目
4. 配置环境变量:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
5. 点击 Deploy

## 环境变量

| 变量名 | 说明 |
|--------|------|
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST URL |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST Token |

## 项目结构

```
mbti-insight/
├── app/
│   ├── api/submit-test/  # 提交测试 API
│   ├── page.tsx          # 首页
│   ├── test/page.tsx     # 测试页面
│   └── result/[id]/      # 结果页
├── lib/
│   ├── mbtiCalculator.ts # MBTI 计算逻辑
│   ├── questions.ts      # 93题问卷
│   └── redis.ts          # Redis 连接
└── public/               # 静态资源
```

## License

MIT
