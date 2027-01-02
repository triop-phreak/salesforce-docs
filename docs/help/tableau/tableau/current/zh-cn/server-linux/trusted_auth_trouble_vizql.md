---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 151cc7fda26fcaeb5bd1761413233553ab3fd105a6bf980880a11841595c2f1a
title: 与服务器通信时出错 (403)
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36e3a1e1d58860b75031a02e26b5e8ba10e392567313fb521d83cbc23144e5ec
description: Resolve the server communication error 403 during trusted authentication.
---
[跳转到主要内容](#main-content)

# 与服务器通信时出错 (403)

如果 Tableau Server 配置为使用受信任的身份验证，在浏览器中打开新视图并尝试导航回之前打开的视图时，可能会收到此错误消息。

Tableau Server 通过 [tsm configuration set 选项](https://help.tableau.com/current/server-linux/zh-cn/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`（默认情况下设置为 `true`）防止未经授权地重用 VizQL 会话。由于 Tableau Server 配置为使用受信任的身份验证，因此您可能不需要这种级别的保护。若要禁用此选项，您可以使用 [tsm configuration set 选项](https://help.tableau.com/current/server-linux/zh-cn/cli_configuration-set_tsm.htm) 将 `vizqlserver.protect_sessions` 更改为 `false`。从 2024.2.0 开始，Tableau Server 始终会阻止在原始用户注销后重复使用 VizQL 会话。