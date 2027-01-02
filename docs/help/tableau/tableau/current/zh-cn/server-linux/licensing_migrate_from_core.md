---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bfb42583f24e421c2c9da8b4dd009e45cb0a897333922ff37784b05e6cb414e0
title: 从基于内核的许可迁移到基于角色的许可
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/licensing_migrate_from_core.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/licensing_migrate_from_core.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 026026027f3ceb057167d2f2723d88a28e9c12995cfd6747fb4a57273ab4a75c
description: Migrate Tableau Server from core-based to role-based licensing.
---
[跳转到主要内容](#main-content)

# 从基于内核的许可迁移到基于角色的许可

您可以将 Tableau Server 从基于内核的许可证指标（对在其上安装了 Tableau Server 的处理器内核进行计数）迁移到基于角色的许可证指标（对指定用户进行计数）。若要了解有关许可指标的详细信息，请参见[许可概述](https://help.tableau.com/current/server-linux/zh-cn/license_server_overview.htm#Licensing%20Overview)。

## 准备迁移到基于角色的许可

基于内核的许可证允许的用户数不受限制，包括只能进行查看的来宾帐户。每个用户在添加到 Tableau Server 时都拥有一个站点角色，并且，在许可更改时，这些用户和站点角色将保留。由于基于角色的许可证会限制用户数，因此您应确保新的基于角色的许可证可容纳当前连接到 Tableau Server 的用户数，包括当前使用来宾帐户的用户数。

> [!IMPORTANT]
> 
> **重要信息：**如果新的基于角色的许可证无法容纳全部数量的用户，则某些用户将转变为“**未许可**”站点角色，这可能会占用非常大量的 CPU。如果您有大量用户，则在处理完所有用户之前，您的应用程序服务器进程可能会变得不可用。此操作可能需要数小时才能完成，因此请相应地进行计划。

在迁移之前，请验证您是否拥有用户许可证和相应的产品密钥，以允许所有用户在迁移完成后访问 Tableau Server：

- 登录到 [Tableau 客户门户](http://customer.tableausoftware.com/)以验证许可证并复制相应的产品密钥。
- 若要详细了解站点角色，请参见[设置用户的站点角色](https://help.tableau.com/current/server-linux/zh-cn/users_site_roles.htm)。
- 若要在 Tableau Server 安装中对用户数进行计数，请导出用户列表，以便使用诸如 Microsoft Excel 等工具对其进行计数。若要了解如何导出用户列表，请参见[导出用户列表](http://kb.tableau.com/articles/howto/exporting-user-list?lang=zh-cn)。
- 为了减少 CPU 负载，请在迁移之前移除不再存在或需要从您的环境中访问的用户。
- 如果您正在使用 Active Directory，并且未许可的用户仍保留在服务器上，则关闭迁移同步可能会阻止向同步的组自动授予许可证。

## 迁移到基于角色的许可

若要迁移到基于角色的许可，您必须停止 Tableau Server，停用基于内核的产品密钥，激活基于角色的产品密钥，然后启动 Tableau Server。由于此过程将导致 Tableau Server 重新启动并对 Tableau Server 用户造成中断，因此您应在使用率较低的期间迁移许可。

1. 停止 Tableau Server：
    
    使用 [`tsm stop`](https://help.tableau.com/current/server-linux/zh-cn/cli_stop_tsm.htm) 命令。
2. 停用基于内核的产品密钥：
    
    将 [`tsm licenses deactivate`](https://help.tableau.com/current/server-linux/zh-cn/cli_licenses_tsm.htm#TSMDeactivate) 命令与基于内核的产品密钥结合使用。
3. 激活基于角色的产品密钥：
    
    将 [`tsm licenses activate`](https://help.tableau.com/current/server-linux/zh-cn/cli_licenses_tsm.htm#TSMActivate) 命令与基于角色的产品密钥结合使用。
4. 启动 Tableau Server：
    
    使用 [`tsm start`](https://help.tableau.com/current/server-linux/zh-cn/cli_start_tsm.htm) 命令。

## 在具有基于内核的许可的服务器上使用基于角色的许可证

2018.1 版本的 Tableau Server 允许您将基于 Creator 角色的许可证添加到具有基于内核的许可的 Tableau Server 安装。

**注意：**如果将 Tableau Server 安装升级到 2018.1 而不激活基于角色的许可证，Tableau Server 将继续按其以前的方式工作，Tableau Server UI 或权限没有变化，只是旧的“**Viewer**（查看者）”站点角色重命名为“**只读**”。在版本 2018.2 中， **“只读”**站点角色已被弃用，并再次成为“**Viewer**”（查看者）站点角色。

将“**Creator**”许可证引入 Tableau Server 后，所有服务器管理员用户都需要具有“**Creator**”许可证角色，这可能需要其他许可证。管理员可在 Tableau Server 中使用 `tsm licenses activate` 命令激活其他“**Creator**”许可证来提升许可用户的能力。激活这些基于角色的许可证将为您授予基于角色的“Creator”许可证所授予能力与基于内核的许可证所授予能力的组合。若要详细了解不同类型基于角色的许可证，请参见[基于角色的许可证](https://help.tableau.com/current/server-linux/zh-cn/license_server_overview.htm#user-based)。

**注意：**在基于内核的许可下对 Tableau Server 具有完全访问权限的用户（数量不受限制）具有和在基于角色的许可下具有“**Explorer**”许可证的用户同等的能力。“**Creator**”功能仅限于定义的用户许可证模型。

举例来说，如果 Tableau Server 安装有一个包括来宾访问权限的 16 内核许可证，并且您添加了包含 10 个“Creator”许可证的可更新订阅许可证 (USL) 产品密钥，则该服务器将具有以下能力：

- 运行 Tableau Server 的硬件上有限的 16 个处理器内核
- 来宾访问权限
- 不受限的“Explorer”/“Viewer（查看者）”许可证（来源于内核许可证附带的不受限用户许可证）
- 10 个 Creator 许可证

### 完成从基于内核的许可进行的迁移的示例

对上面的示例进行扩展：如果随后停用了基于内核的许可，则以下能力将可用：

- 服务器硬件不受限制
- 无来宾访问权限
- 10 个 Creator 许可证

如果随后添加了 50 个“Explorer”许可证和 200 个“Viewer（查看者）”许可证，则在停用基于内核的许可证之后，以下能力将可用：

- 服务器硬件不受限制
- 无来宾访问权限
- 10 个 Creator 许可证
- 50 个“Explorer”许可证
- 200 个“Viewer（查看者）”许可证