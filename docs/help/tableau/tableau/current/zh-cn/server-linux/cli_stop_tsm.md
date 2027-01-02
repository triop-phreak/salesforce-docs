---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 342a7da5d4086297ae17df611587698390923e78b05034ac6758aa1f655e4647
title: tsm stop
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/cli_stop_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/cli_stop_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40f3d47be606554973b2a3de4ee41f3f14f7dfec31ea78863cf10840b65a4872
description: Reference for the tsm stop command to stop Tableau Server.
---
[跳转到主要内容](#main-content)

# tsm stop

您可以使用 `tsm stop` 命令停止 Tableau Server。如果 Tableau Server 已停止，则此命令不执行任何操作。

### 概要

`tsm stop [option] [global options]`

### 选项

\--ignore-node-status <nodeID>

可选。

在确定服务器是否已停止时，忽略指定的一个节点或多个节点的状态。如果移除错误节点则很有用。用逗号分隔多个节点。

例如，如果节点 2、3 和 5 没有正确响应：`tsm stop --ignore-node-status node2,node3,node5`

**注意：**版本 2020.1 中新增的选项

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