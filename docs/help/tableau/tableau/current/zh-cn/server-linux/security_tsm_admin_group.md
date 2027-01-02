---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30f5fb607a2129519829c02ba2bb327b24d3c8145911689a2508a5b252e5b0e4
title: 配置自定义 TSM 管理组
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/security_tsm_admin_group.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/security_tsm_admin_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4bd693328632dab24b701430caa3b7413718f500461edb8890c553279bfea6b0
description: Configure a custom TSM administration group on Tableau Server.
---
[跳转到主要内容](#main-content)

# 配置自定义 TSM 管理组

本主题介绍如何配置自定义 TSM 管理组。

默认情况下，Tableau Server 安装过程会创建一个名为 `tsmadmin` 的组。此组中的用户被授权为 TSM 的管理员。您可以在安装过程中更改此默认组。请参见[initialize-tsm 脚本的帮助输出](https://help.tableau.com/current/server-linux/zh-cn/initialize_tsm-h.htm)。

如果您已经安装了 Tableau Server，并且希望更改用于 TSM 管理的组，请按照本主题中的过程操作。

您可以将 Tableau Server 配置为使用任意组作为自定义 TSM 管理组。配置完成后，作为自定义组成员的任何用户都将能够管理 TSM。

## 步骤 1：创建新组

在计算机上创建新组不要更改 Linux 创建的默认组的权限。

## 步骤 2：配置 Tableau Server

自定义 TSM 管理组名称存储在 `tsm.authorized.groups` 配置键中。如果要指定组名称（而不是 `tsmadmin`），则需要更新 `tsm.authorized.groups` 配置键，然后重新启动 Tableau Server。

使用 tsm configuration set 命令来设置组名称值。例如，若要将 TSM 管理组名称更改为 `myadmingroup`，请运行以下命令：

tsm configuration set -k tsm.authorized.groups -v myadmingroup

tsm pending-changes apply

**说明**

- 设置 `tsm.authorized.groups` 配置键会覆盖存储在该键上的任何现有值。
- 如果现有 `tsmadmin` 组中有用户，并且使用新值覆盖 `tsm.authorized.groups` 配置键，则不再针对 TSM 为现有 `tsmadmin` 组中的用户授权。
- 您可以通过输入组名称的逗号分隔列表作为值来指定多个组。

## 步骤 3：将用户添加到新组

完成设置 `tsm.authorized.groups` 后，您指定的新组中的任何用户都将在 Tableau Server 上具有完整的 TSM 管理权限。