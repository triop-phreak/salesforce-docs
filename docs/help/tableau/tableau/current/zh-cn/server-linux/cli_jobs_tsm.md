---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3726b2985a0fa41b5af8536ab0a1b8fa0c5cce6f327986741accd046f9376883
title: tsm jobs
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/cli_jobs_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/cli_jobs_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84105e70bc45b482bbba68340155bfcbbea29e08663b826f40405eaf07e43ffa
description: Reference for tsm jobs commands to list, reconnect to, and cancel Tableau Server jobs.
---
[跳转到主要内容](#main-content)

# tsm jobs

您可以使用 `tsm jobs` 命令列出、重新连接到和取消作业。

- [cancel](#tsm)
- [list](#tsm2)
- [reconnect](#tsm3)

## tsm jobs cancel

取消服务器上的作业。任何作业都可以在它开始运行之前（排队时）被取消。只有某些作业可在已经运行时取消：清理、停用文件存储、生成备份、重启服务器、启动服务器。有关取消作业的详细信息，请参见[取消 TSM 作业](https://help.tableau.com/current/server-linux/zh-cn/tsm-jobs-cancel.htm)。

### 概要

`tsm jobs cancel --id <jobID> [global options]`

### 选项

\-i,--id <jobID>

必需。

要取消的作业的 ID。

## tsm jobs list

列出服务器上的异步作业。

### 概要

`tsm jobs list [--status <status>] [global options]`

### 选项

\-t,--status <status>

可选。

筛选与给定状态匹配的作业。

## tsm jobs reconnect

重新连接到异步作业以显示其进度。如果没有指定作业 ID，则它将重新连接到最新作业。

### 概要

`tsm jobs reconnect[--id <jobID>] [global options]`

### 选项

\-i,--id <jobID>

可选。

指定应重新连接的作业的 ID。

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