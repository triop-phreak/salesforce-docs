---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a08a5c1193e128e78ce60be568b50cb05af306e717c7fa40768c91541df9c964
title: tsm version
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/cli_version_tsm.md
canonical_url: https://help.tableau.com/current/server/zh-cn/cli_version_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d98d94fa7702a73c5d97cb057d55a1fe54c68ce7b2ade460ababca73dead701
description: Reference for the tsm version command to get the versions of TSM and Tableau Server.
---
[跳转到主要内容](#main-content)

# tsm version

您可以使用 `tsm version` 命令获取 TSM 和 Tableau Server 的版本。

### 概要

`tsm version [global options]`

## 全局选项

\-h, --help

可选。

显示命令帮助。

\-p, --password <password>

在会话不是活动状态的情况下为必需，`-u` 或 `--username` 也为必需。

为在 `-u` 或 `--username` 中指定的用户指定密码。

如果密码包括空格或特殊字符，请将其括在引号中：

`--password "my password"`

\-s, --server https://<hostname>:8850

可选。

对 Tableau 服务管理器使用指定的地址。URL 必须以 `https` 开头，包括端口 8850，并使用服务器名称（而不是 IP 地址）。例如，`https://<tsm_hostname>:8850`。如果没有指定服务器，则假定为 `https://<localhost | dnsname>:8850`。

\--trust-admin-controller-cert

可选。

使用此标志来信任 TSM 控制器上的自签名证书。有关证书信任和 CLI 连接的详细信息，请参见 [连接 TSM 客户端](https://help.tableau.com/current/server/zh-cn/tsm_overview.htm#Connecti)。

\-u, --username <user>

在会话不是活动状态的情况下为必需，`-p` 或 `--password` 也为必需。

指定用户帐户。如果未包括此选项，则使用您登录所使用的凭据运行该命令。