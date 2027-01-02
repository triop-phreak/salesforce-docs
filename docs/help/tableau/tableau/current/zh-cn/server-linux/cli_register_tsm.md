---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 290f111f6b415b758ae7f66a7ab1ab17c74ab1b18882660d47bf3cb267e129bc
title: tsm register
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/cli_register_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/cli_register_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0c7d1b202dcf1bb4cd6161438a829dd547e1f695fe6f30845e6cbc7de6b4323
description: Reference for the tsm register command to register Tableau Server using a registration file.
---
[跳转到主要内容](#main-content)

# tsm register

您可以使用 `tsm register` 命令注册 Tableau Server。此命令使您能显示注册文件模板（使用 `--template` 选项），或提供已填写注册文件的路径（使用 `--file` 选项）。在调用 `tsm register` 命令时，您必须使用这两个选项之一。

### 概要

`tsm register --template | --file <registration-filename> [global options]`

### 选项

\--file <registration-filename>

必需。

包含注册数据的文件的路径。

\--template

必需。

显示注册文件模板。

### 注册字段

注册文件包含这些字段。

`first_name`

注册 Tableau Server 的人员的名字。

`last_name`

注册 Tableau Server 的人员的姓氏。

`phone`

此注册联系人的电话号码。

`email`

此注册联系人的电子邮件地址。

`company`

注册 Tableau Server 的组织的名称。

`industry`

组织的行业。

`company_employees`

组织中的员工数。

`department`

组织内注册 Tableau Server 的人员所在的部门。

`title`

注册 Tableau Server 的人员的职务。

`city`

组织或注册个人所在的城市。

`state`

组织或注册个人所在的州或省。

`zip`

组织或注册个人所在地的邮政编码。

`country`

组织或注册个人所在的国家/地区。

`opt_in`

表示您希望接收来自 Tableau 的营销信息的偏好。对于许多国家/地区，默认值为 `false`。特定于国家/地区的法律可能会影响此字段的默认值。有关详细信息，请参见 Salesforce 网站上的[隐私信息](https://www.salesforce.com/ap/company/privacy/)。

`eula`

确认您接受最终用户许可协议 (EULA)。默认值为 `accept`。您必须接受 EULA 才能使用 Tableau Server。如果您不接受，则无法运行 Tableau Server。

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