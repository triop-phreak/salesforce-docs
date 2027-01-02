---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 056deb3e241f36eb42471a939d383bb68a6a6f56549ea4cc84500eff25373e34
title: SSL（安全套接字层）
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/ssl.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d54e5334baacd6b4656bfba7f6bf31b6862c76f6cc4e7ca58eeec4e0d924d0a
description: Overview of using SSL to encrypt communication with Tableau Server.
---
[跳转到主要内容](#main-content)

# SSL（安全套接字层）

在这些页面中，我们使用术语“SSL”来泛指在 Web 服务器和客户端之间建立加密链接的安全技术。这包括 TLS（传输层安全性），它是 SSL 的后继者，也是 Tableau Server 所使用的技术。若要使用 SSL，您需要在 Tableau Server 上安装 SSL 证书。

**重要信息：**从版本 2025.2 (Tableau Desktop)、2025.3 (Tableau Server) 和 2025 年 6 月 (Tableau Cloud) 开始，Tableau 使用 OpenSSL 3.4.x 和 2 级安全性。2 级安全性需要 2048 位或更长的密钥。任何现有的 1 级安全密钥将不再有效，您将需要生成和部署新的密钥对。如果您已按照建议生成至少 2048 位长度的密钥，则无需进行操作。有关详细信息， 请参见[生成密钥](https://help.tableau.com/v0.0/server-linux/zh-cn/ssl_cert_create.htm#generate-key)。

可以将 Tableau Server 配置为按以下方法使用 SSL：

- 将 SSL 用于从客户端（Tableau Desktop、Web 浏览器、API 和 tabcmd.exe）到 Tableau Server 的外部 HTTP 流量。
- 在客户端（Tableau Desktop、Web 浏览器、API 和 tabcmd.exe）与 Tableau Server 之间使用相互（双向）SSL。如果使用相互 SSL，则每个客户端还需要一个证书。
- 将 SSL 用于内部服务器组件与存储库之间的 HTTP 流量。此项可配置为对所有连接必需、对用户连接可选，或对所有连接关闭（不推荐）。
- 将 SSL 用于内部服务器组件和服务之间的通信。此功能是版本 2026.3.0 中新增的。

**注意：**Tableau Server 为用户身份验证使用 SSL。不使用 SSL 来处理 Tableau Server 上承载的内容（数据源和工作簿）的权限和授权。

## 此部分中的其他文章