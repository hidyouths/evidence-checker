# 多源信息核验助手

这是一个面向 Coding 测试任务 3 的本地可运行 Demo。系统将输入文本拆解为断言，围绕每条断言组织支持、反驳和谨慎证据，并生成带引用的核验报告。

## 运行方式

### 方式一：直接静态托管

将 `app/` 目录部署到 GitHub Pages、Vercel、Netlify 或 Cloudflare Pages，即可得到在线访问地址。

### 方式二：本地 Python 服务

```powershell
cd D:\aBAOYAN\zky\软件所\codingtest
python -m http.server 8000
```

打开浏览器访问：

```text
http://localhost:8000/app/
```

### 方式三：Docker

```powershell
docker build -t evidence-checker .
docker run --rm -p 8080:80 evidence-checker
```

打开浏览器访问：

```text
http://localhost:8080
```

## Demo 展示路径

1. 点击“载入示例”或选择不同场景。
2. 点击“开始核验”。
3. 查看断言列表、可信度评分和证据链。
4. 展开单条断言，对证据执行“标记不相关”或“提高权重”。
5. 点击“生成报告”，查看带引用的结构化核验报告。

## 设计说明

- 当前版本采用纯前端静态实现，内置结构化证据库，保证离线稳定演示。
- 评分由来源质量、时效性、语义相关性组成。
- 断言结论分为支持、部分支持、证据不足、存在冲突、疑似错误。
- 后续可接入真实搜索 API、论文库、新闻源、网页抓取和文件上传能力。
