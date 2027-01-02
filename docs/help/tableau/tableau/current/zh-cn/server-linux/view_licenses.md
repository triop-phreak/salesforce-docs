---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0fff42058c951dc274518032f1197ee997f4eefd7900f3d16caeafd72876e64f
title: 查看服务器许可证
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/view_licenses.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/view_licenses.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f3f66b916ab047a71f1b5c7b4f15fa7a6d53626b2405b366a94cc5c52d3c5ee
description: View Tableau Server licenses and product key information.
---
[跳转到主要内容](#main-content)

# 查看服务器许可证

服务器管理员可查看 Tableau Server 的许可证和产品密钥信息。

## 通过 Tableau Server Web UI 查看许可证

您在 Tableau Server 中导航到“许可证”页面的方式取决于您是有单一站点还是多个站点。

- 在包含单一站点的服务器上，单击“设置”，并单击“许可证”：
- 在多站点服务器上，单击站点菜单上的“管理所有站点”，单击“设置”，并单击“许可证”：
    
    **注意：**只有在您以服务器管理员身份登录后，才会显示“管理所有站点”选项。

此页面显示已在服务器上激活的任何许可证的信息，这些许可证包括任何基于用户的（短期）许可证或基于内核的许可证。

1. 在浏览器中打开 TSM：
    
    http://<tsm-computer-name>:8850
2. 单击“**配置**”，然后单击“许可”：
    
    表格将显示产品密钥、过期日期和维护过期信息。
    
    **注意**：TSM Web UI 提供的许可信息量有限。使用 TSM CLI 或 Tableau Server Web UI 来查看其他许可证信息，包括各种类型基于用户的许可证（“Creator”、“Explorer”和“Viewer（查看者）”）的数量。

1. 在初始节点（安装了 TSM 的节点）上以管理员身份打开命令提示符。
2. 运行以下命令：
    
    `tsm licenses list`

该命令列出了在 Tableau Server 部署中激活的许可证。

例如，具有五个 Creator 许可证、五个 Explorer 许可证、100 个 Viewer （查看者）许可证和 Data Management 的服务器将提供类似于如下的命令输出：

![四个 Tableau 许可证的列表及其到期日期的详细信息。](/tableau/current/zh-cn/server-linux/zh-cn/Img/license_list.png)

返回以下字段：

- **KEY**：用于标识许可证的全局唯一 16 字符字符串。
- **TYPE**：描述许可证的类型
    - Term：短期许可证映射到订阅计划，并且必须续订。到期日期列在“LIC EXP”字段下。
    - Perpetual：永久许可证只购买一次，无需续订，但必须刷新以更新 MAINT EXP 或维护到期日期。
    - Cores：内核许可证是映射到运行特定 Tableau Server 服务的计算机上的内核数的许可证。内核许可允许来宾用户访问服务器上或嵌入在其他 Web 服务器上的视图。内核许可证还允许无限制的 Explorer 和 Viewer（查看者）用户。
- **CREATOR**：针对 Tableau Server 部署发放的 Creator 许可证数。
- **EXPLORER**：针对 Tableau Server 部署发放的 Explorer 许可证数。
- **VIEWER**：针对 Tableau Server 部署发放的 Viewer（查看者）许可证数。
- **DATA MANAGEMENT**：Tableau Server 已获得 Data Management 许可 (`True`/`False`)。请参见[关于 Data Management](https://help.tableau.com/current/server-linux/zh-cn/dm_overview.htm)。
- **GUEST ACCESS**：已针对来宾用户授予 Tableau Server 许可。请参见[来宾用户](https://help.tableau.com/current/server-linux/zh-cn/users_guest.htm)。 利用来宾用户的能力需要内核许可。请参见“TYPE”字段。
- **LIC EXP**：许可证过期和 Tableau Server 将停止工作的日期。短期许可证过期。请参见“TYPE”字段。访问 Tableau [客户门户](https://customer.tableausoftware.com/)以刷新许可证。
- **MAINT EXP**：仅适用于旧版永久许可证（TYPE = Perpetual）。对于短期许可证，此字段将输出 `N/A`。MAINT EXP 显示 Tableau Server 部署维护合同的到期日期。若要更新许可证管理密钥，请参见[刷新产品密钥的过期日期和属性](https://help.tableau.com/current/server-linux/zh-cn/license_refresh.htm)。访问 Tableau [客户门户](https://customer.tableausoftware.com/)以查看维护购买历史记录并购买附加维护。
- **可更新：**指定许可证是否为可更新的订阅许可证 (`True`/`False`)。
- **LBLM**：指定是否为 Tableau Server 部署启用了基于登录名的许可证管理 (LBLM) (`True`/`False`)。启用后，LBLM 允许用户登录到 Tableau Server 以许可其 Tableau Desktop 或 Prep 实例，而不是输入产品密钥。有关 LBLM 的详细信息，请参见[基于登录名的许可证管理](https://help.tableau.com/current/server-linux/zh-cn/license_lblm.htm)。
- **SERVER MANAGEMENT**：已针对 Advanced Management（前身为服务器管理加载项）授予 Tableau Server 许可 (`True`/`False`)。有关 Advanced Management 的详细信息，请参见[关于 Tableau Server 上的 Tableau Advanced Management](https://help.tableau.com/current/server-linux/zh-cn/itm_intro.htm)。

**注意**：“Creator”、“Explorer”和“Viewer”用户的许可条款是依据基于用户的许可证（短期许可证）的条款（如果存在）设置的。因此，只拥有基于内核的许可证的服务器将有不受限制的“Explorer”和“Viewer（查看者）”用户和来宾访问权限，但没有“Creator”用户。若要了解详细信息，请参见[在具有基于内核的许可的服务器上使用基于角色的许可证](https://help.tableau.com/current/server-linux/zh-cn/licensing_migrate_from_core.htm#user-based-with-core)。