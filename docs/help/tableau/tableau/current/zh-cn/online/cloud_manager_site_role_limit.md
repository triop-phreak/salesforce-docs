---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f631d87a47824f8f6b9cc38a1d4a0cc9c8a6a361390e18517d47cc02aa9f1c68
title: 管理站点角色限制
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/cloud_manager_site_role_limit.md
canonical_url: https://help.tableau.com/current/online/zh-cn/cloud_manager_site_role_limit.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6829c371e4bc060b93882770d98ce173173a02e3306240dc2f840b9aef39c9fa
description: Set site role limits in Tableau Cloud Manager to cap Creator, Explorer, and Viewer licenses per site.
---
[跳转到主要内容](#main-content)

# 管理站点角色限制

在 Tableau Cloud Manager (TCM) 中，云管理员可以设置站点角色限制，该限制定义了站点可消耗的每种许可证类型（Creator、Explorer 或 Viewer（查看者））的最大数量。创建角色限制后，站点上的用户将按照云管理员设置的限制自动消耗其分配角色的许可证。

**注意：**云管理员只能访问 TCM，并且不消耗许可证。若要获得站点访问权限，您可以为自己分配一个站点角色，或者由另一个云管理员分配一个站点角色。有关详细信息，请参见[管理用户的站点成员身份](https://help.tableau.com/current/online/zh-cn/cloud_manager_users.htm#manage-site-membership)。

如果将用户添加到多个 Tableau Cloud 站点，则他们会计入每个单独站点的角色限制。但对于 TCM 内的整体许可证消耗而言，一个用户仅消耗一个许可证。此许可证与他们所属的所有站点中分配的最高站点角色相对应。

让我们考虑以下场景，其中云管理员在两个站点上设置站点角色限制：

- **站点 A：**3 个 Creator、5 个 Explorer、10 个 Viewer（查看者）许可证
- **站点 B：**2 个 Creator、4 个 Explorer、6 个 Viewer（查看者）许可证

在两个站点工作的 Jane 被添加为站点 A上 的 Creator，以及站点 B 上的 Explorer。在站点 A，Jane 被计为 3 个 Creator 之一。在站点 B 上，Jane 被计为 4 个 Explorer 之一

尽管 Jane 是两个站点的成员，但她只消耗 TCM 中的一个 Creator 许可证，因为这是跨站点分配的最高角色。

## 在站点上创建或修改角色限制

默认情况下，Tableau Cloud Manager (TCM) 中的每个站点都使用_云限制_，即购买的许可证总数。向站点添加用户时，TCM 会检查云限制，以确保用户数量不超过可用的许可证总数。

为了管理组织的 Tableau Cloud 许可证，云管理员可以设置站点角色限制。此功能可以控制租户内不同站点之间的许可证分配。

若要设置站点角色限制，请按以下步骤操作：

1. 以云管理员身份登录到 Tableau Cloud Manager。
2. 导航到“站点”页面，并选择要修改的站点。
3. 单击“操作”菜单或省略号图标 (**...**)，并选择 “站点角色限制”。
4. 在对话框中，为想要修改的站点角色选择“站点角色限制”，然后输入所需的值。
    
    ![](/tableau/current/zh-cn/online/zh-cn/Img/tcm_set_site_role_limits.png)
    
    **注意：**站点角色限制必须等于或大于所使用的许可证数量，并且不能超过该站点角色的云限制。
5. 单击“保存”。

设置站点角色限制后，最大许可证数量将显示在 TCM 的“站点”页面上。

![](/tableau/current/zh-cn/online/zh-cn/Img/tcm_site_role_limits.png)

在站点级别，站点管理员可以在“用户”页面上查看其站点的角色限制。

![](/tableau/current/zh-cn/online/zh-cn/Img/tcm_site_role_limits_info.png)

## 满足站点角色限制时

当将用户添加到站点时，他们会自动消耗分配给其站点角色的许可证。但是，如果已达到该角色的最大许可证数量（站点角色限制），则会发生以下情况：

- 如果某个站点角色的所有许可证都已在使用中，但更高级别角色有可用的许可证，则该用户将被添加到该站点并消耗更高级别角色的许可证。例如，如果没有可用的 Explorer 许可证，则添加为 Explorer 的用户将消耗可用的 Creator 许可证。
- 如果没有更高角色许可证可用，则用户将作为“未许可”用户添加到站点。

消耗与其分配的角色不同的许可证的用户（例如使用 Explorer 许可证的 Viewer（查看者））可能会影响站点角色限制。云管理员可以通过两种方式解决这种情况：

- 取消这些用户的许可，并根据需要更新站点角色限制。有关详细信息，请参见[在站点上创建或修改角色限制](#create-modify-role-limits)。
- 通过 Tableau Webstore 购买其他许可证。有关详细信息，请参见[购买更多许可证](https://help.tableau.com/current/online/zh-cn/to_buy_more_licenses.htm)。