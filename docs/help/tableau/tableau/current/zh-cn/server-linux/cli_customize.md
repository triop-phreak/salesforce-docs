---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 288cfc309e715c7adfbd8710bc618218fbfb86777813c40c9d3d232c50879d58
title: tsm customize
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/cli_customize.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/cli_customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03ee23055e32f558d4a57f4961c03e2d6f25928b9e2c99a039a7215f3ca4725f
description: Reference for the tsm customize command to brand the Tableau Server browser experience.
---
[跳转到主要内容](#main-content)

# tsm customize

您可以使用 `tsm customize` 命令自定义 Tableau Server 客户端浏览器体验的外观。

![Tableau Server 浏览页面。](/tableau/current/zh-cn/server-linux/zh-cn/Img/custom_namelogo.png)

| 徽标 | 选项标志 | 最小大小/最大大小（以像素为单位） | 推荐大小（以像素为单位） |
| --- | --- | --- | --- |
| **A** - 窗口选项卡徽标 | 无法更改 | 无法更改 | 无法更改 |
| **B** - 服务器名称 | `--server-name` | 不适用 | 不适用 |
| **C** - 标题徽标 | `--header-logo` | 32 x 32（最小），160 x 160（最大） | 48 x 48 |
| **未显示** - 登录徽标 | `--signin-logo` | 3000 x 3000（最大） |   |
| 标题徽标/登录徽标 | `--logo` | 32 x 32（最小），160 x 160（最大） | 48 x 48 |
| **未显示** - 导航窗格最小化时显示的徽标 | `--compact-logo` | 32 x 32（最大） | 32 x 32 |

使用的图像文件应为 GIF、JPEG 或 PNG 格式。

标题和登录页上的背景色不同。如果为两个位置使用相同的图像（举例来说，如果您使用 `--logo` 选项），视其出现在服务器界面中的何处而定，您的徽标看起来可能会不同。

作为灾难恢复计划的一部分，我们建议将自定义图像文件的备份保留在 Tableau Server 外的安全位置。添加到 Tableau Server 的图像文件将由客户端文件服务存储并分发到其他节点。但是，这些文件不会以可恢复格式存储。请参见[Tableau Server 客户端文件服务](https://help.tableau.com/current/server-linux/zh-cn/server_process_cfs.htm)。

### 概要

`tsm customize [options] [global options]`

运行 `customize` 命令后，必须运行以下命令以应用更改：

`tsm pending-changes apply`

### 选项

**注意：**使用路径，并且图像文件名称不能包括任何空格。

\--compact-logo "<path-to-logo>"

可选。

指定将在导航窗格大小最小化时显示中的图像文件的路径。最大（及最佳）大小为 32 x 32 像素。

\--header-logo "<path-to-logo>"

可选。

指定将仅显示在标题中的图像文件的路径。

\--logo <path-to-logo>

可选。

将为标题和登录窗口显示的单一图像文件的路径。

\--restore-defaults

可选。

将所有自定义选项重置为默认安装状态。

\--server-name <server\_name>

可选。

出现在浏览器选项卡、工具提示和消息中的服务器名称。

\--signin-logo "<path-to-logo>"

可选。

指定将仅显示在登录窗口中的图像文件的路径。

## 全局选项

\-h, --help

可选。

显示命令帮助。

\-p, --password <password>

在会话不是活动状态的情况下为必需，`-u` 或 `--username` 也为必需。

为在 `-u` 或 `--username` 中指定的用户指定密码。

如果密码包括空格或特殊字符，请将其括在引号中：

`--password 'my password'`

\-s, --server https://<hostname>:8850

可选。

对 Tableau 服务管理器使用指定的地址。URL 必须以 `https` 开头，包括端口 8850，并使用服务器名称（而不是 IP 地址）。例如，`https://<tsm_hostname>:8850`。如果没有指定服务器，则假定为 `https://<localhost | dnsname>:8850`。

\--trust-admin-controller-cert

可选。

使用此标志来信任 TSM 控制器上的自签名证书。有关证书信任和 CLI 连接的详细信息，请参见 [连接 TSM 客户端](https://help.tableau.com/current/server-linux/zh-cn/tsm_overview.htm#Connecti)。

\-u, --username <user>

在会话不是活动状态的情况下为必需，`-p` 或 `--password` 也为必需。

指定用户帐户。如果未包括此选项，则使用您登录所使用的凭据运行该命令。