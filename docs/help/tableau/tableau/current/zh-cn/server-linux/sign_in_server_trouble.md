---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3158c76a7b04357c64bf2c4b5a6e4decd78226335f4d53016487bb351db2ab5d
title: 排查服务器登录问题
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/sign_in_server_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/sign_in_server_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a79462bb7463328fe15dd1f33f57015131fcc9926d33a0f9c74cad8b53a1b092
description: Troubleshoot sign-in problems for TSM and Tableau Server.
---
[跳转到主要内容](#main-content)

# 排查服务器登录问题

Tableau 服务管理器 (TSM) 与 Tableau Server 之间有若干不同的登录选项。

- **TSM** — 如果您无法登录到 TSM，请确保使用对安装 TSM 的计算机具有管理权限的用户的凭据。此用户可能是也可能不是 Tableau Server 管理员。不管您是登录到 Web UI 还是 CLI，情况都是如此。有关详细信息，请参见[登录到 Tableau 服务管理器 Web UI](https://help.tableau.com/current/server-linux/zh-cn/sign_in_tsm.htm)。
- **Tableau Server** —
    
    - 管理员：如果以管理员身份登录到 Tableau Server，您必须使用在 Tableau Server 中具有管理员角色的用户的凭据。您在首次安装 Tableau 时创建初始管理员，但在安装并运行 Tableau 之后可以添加其他用户作为管理员。有关详细信息，请参见[登录到 Tableau Server 管理区域](https://help.tableau.com/current/server-linux/zh-cn/sign_in_server_admin.htm)。
    - 非管理员用户：如果以用户身份登录到 Tableau Server，您需要使用已添加到 Tableau Server 的用户的凭据。有关详细信息，请参见[登录 Tableau Server 或 Tableau Cloud](https://help.tableau.com/current/pro/desktop/zh-cn/sign_in_server.htm)。
        
        **注意：**如果具有有效凭据的用户无法登录到 Tableau Server，请确保您未添加未应用待定更改的节点。如果有待定新节点，则可能无法登录到 Tableau Server。

## 故障排查方案