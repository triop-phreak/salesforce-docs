---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b68e5c999a883b9e1c963a908decbc8bb59150997ded6fe06f4c842b24096b5
title: 与服务器通信时出错 (403)
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2931c6fcf77580b2a7bc107b1d8517ccf251d1db3d837c4503d6f4ba5a219926
description: Resolve the server communication error 403 during trusted authentication.
---
[跳转到主要内容](#main-content)

# 与服务器通信时出错 (403)

如果 Tableau Server 配置为使用受信任的身份验证，在浏览器中打开新视图并尝试导航回之前打开的视图时，可能会收到此错误消息。

Tableau Server 通过 [tsm configuration set 选项](https://help.tableau.com/v0.0/server-linux/zh-cn/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`（默认情况下设置为 `true`）防止未经授权地重用 VizQL 会话。由于 Tableau Server 配置为使用受信任的身份验证，因此您可能不需要这种级别的保护。若要禁用此选项，您可以使用 [tsm configuration set 选项](https://help.tableau.com/v0.0/server-linux/zh-cn/cli_configuration-set_tsm.htm) 将 `vizqlserver.protect_sessions` 更改为 `false`。从 2024.2.0 开始，Tableau Server 始终会阻止在原始用户注销后重复使用 VizQL 会话。