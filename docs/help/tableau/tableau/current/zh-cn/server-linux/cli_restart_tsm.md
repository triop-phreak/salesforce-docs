---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19f6adeb65fb0f8b9c9453040922b7e5b14b75d5cae5958904afff64fb72a978
title: tsm restart
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/cli_restart_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/cli_restart_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c9946947192cefe9af0e94ec4f390a4983de729376b8c7e4f178142a3d1a4a2
description: Reference for the tsm restart command to stop and restart Tableau Server.
---
[跳转到主要内容](#main-content)

# tsm restart

您可以使用 `tsm restart` 命令重新启动 Tableau Server。该命令将在必要时停止服务器，然后启动它。

### 概要

`tsm restart [global options]`

### 选项

\--request-timeout <timeout in seconds>

可选。

等待指定的时间以完成命令。默认值为 1800（30 分钟）。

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