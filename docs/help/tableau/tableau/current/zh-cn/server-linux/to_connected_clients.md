---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b0010eef89257f3306add89876992da87a054d14caac9bd822dd49f2f127c5c
title: 直接从连接的客户端中访问站点
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/to_connected_clients.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f6346d988032c580c251b14ad33a9065d758ad5a2e08a683ca2c6c96a295d770
description: Manage direct access to sites from connected Tableau clients.
---
[跳转到主要内容](#main-content)

# 从连接的客户端中访问站点

默认情况下，Tableau Server 允许用户直接从 Tableau _客户端_中访问站点。在用户首次从客户端中登录时提供凭据之后，它将允许进行这种访问。在这种情况下，客户端是指可与 Tableau Server 交换信息的 Tableau 应用程序或服务。Tableau 客户端的示例包括 Tableau Desktop、Tableau Prep Builder 和 Tableau Mobile。

Tableau Server 通过创建安全 刷新令牌来建立_连接的客户端_，该令牌在用户从客户端中登录时唯一地标识用户。