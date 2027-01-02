---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1563bd600cbef3a7fb0f70f63308e57c28a7a13217a3b33f30fd537246c98514
title: 查看、管理或移除用户
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/users_view.md
canonical_url: https://help.tableau.com/current/online/zh-cn/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5dd34af2dbc7ab53e42ce17619149f5e03450d04f7b3c7efcc94cc37f24d13ae
description: View, manage, or remove users on a Tableau Cloud site.
---
[跳转到主要内容](#main-content)

# 查看、管理或移除用户

站点管理员可以管理站点的用户，例如添加和移除用户、设置用户所属的组、设置用户的站点角色，诸如此类。

查看和管理站点上的用户

以站点管理员身份登录到站点，然后选择“用户”。在此页面上，您可以执行以下任何操作来管理用户：

- 设置组成员身份、设置站点角色或从站点中移除用户。如果已将站点配置为使用单点登录 (SSO)，您可以设置所选用户的身份验证方法。
    
    ![操作菜单中突出显示了“站点角色”的“站点用户”列表。](/tableau/current/zh-cn/online/zh-cn/Img/user_site_view_settings_cloud.png)
- 选择一个用户的名称以查看其相关详细信息，例如用户拥有的内容、用户订阅的视图，以及用户的帐户设置。
    
    只有当用户是您作为站点管理员的站点的成员时，您才可以使用用户的“设置”页面。在“帐户”下，您可以更新用户接收通知的电子邮件地址。电子邮件地址仅用于通知目的，不用于登录。出于安全考虑，您只能更新仅属于一个站点的用户的电子邮件地址。

搜索用户（或组）

若要搜索特定用户（或组），请使用右上方的筛选器开关显示搜索框和站点角色筛选器。然后使用搜索框或筛选器查找所需的用户（或组）。搜索操作会检查显示名称和用户名属性。

搜索框支持通配符 (\*)。例如，搜索 `John*` 将会返回所有以 _John_ 开头的名称。

此外，您可以执行以下操作：

- 将通配符 (\*) 与特殊字符结合使用来搜索包含特殊字符的名称。例如，`sync-*` 或 `*sync-*`。
- 筛选用户名时将通配符 (\*) 与 AND 或 OR 条件结合使用。例如，搜索 `*aw* AND John*` 将返回用户名包含 _aw_ 和名称以 _John_ 开头的所有用户。
    - 请注意，带有 AND 或 OR 的通配符仅在筛选用户名（而不是显示名称）时可用。
- 搜索带有变音符号的名称时，必须输入带有准确变音符号的名称才能返回相关结果。例如，若要搜索 _José_，请输入 `José`。搜索 `Jose` 不会返回结果。

![用于按站点角色进行筛选的搜索栏和下拉菜单。](/tableau/current/zh-cn/online/zh-cn/Img/user_view_search.png)

从站点中移除用户

只有在用户未拥有任何内容（例如，项目、工作簿、视图、数据源、集合或数据通知）的情况下，数据源，，您才能移除该用户。如果尝试移除拥有内容的用户，则会将用户站点角色设置为**“未许可”**，但不会移除用户。

如果默认的“所有用户”组启用了“登录时授予站点角色”，则必须将该用户的内容重新分配给其他用户或删除，然后才能取消许可或移除。有关“登录时授予角色”的详细信息，请参见[移除受“登录时授予角色”影响的用户](https://help.tableau.com/current/online/zh-cn/grant_role.htm#remove)。有关更改内容所有权的详细信息，请参见[管理内容所有权](https://help.tableau.com/current/online/zh-cn/owner.htm)。[管理内容所有权](https://help.tableau.com/current/online/zh-cn/owner.htm)

**注意：**在 Tableau Server 上，当管理员从站点中移除用户（并且用户只属于该站点）时，还会从服务器中删除该用户。

1. 以管理员身份登录到站点，并转到“用户”页面。选择要移除的一个或多个用户，然后选择“动作”\>“从站点移除”。
    
    ![带有操作菜单的“站点用户”列表。](/tableau/current/zh-cn/online/zh-cn/Img/user_site_remove_server.png)
2. 在确认对话框中单击**“移除用户”**按钮。