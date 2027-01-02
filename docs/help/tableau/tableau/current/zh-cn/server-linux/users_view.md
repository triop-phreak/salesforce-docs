---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7dac255373b751467695b0cac3cc4c7740bbdc461f1c420bc7fbd3be00585940
title: 查看、管理或移除用户
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/users_view.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b577ba6f86040323fc3a05c344479e5669195aad33b5ab2cad84cd498c7051cb
description: View, manage, or remove users on a Tableau Cloud site.
---
[跳转到主要内容](#main-content)

# 查看、管理或移除用户

服务器管理员可以管理站点的用户，例如添加和移除用户、设置用户所属的组、设置用户的站点角色，诸如此类。服务器管理员可在“所有站点”页面上一次性管理多个站点上的用户。

> [!TIP]
> 
> **提示**：[管理员配置文件](https://help.tableau.com/current/server-linux/zh-cn/admin_profiles.htm)为非管理员用户授予与用户和组管理相关的特定功能，而不会增加他们的内容访问权限。

查看和管理站点上的用户

以服务器管理员或具有管理员配置文件（包含足够功能）的用户身份登录到站点，然后选择“用户”。在此页面上，您可以执行以下任何操作来管理用户：

- 设置组成员身份、设置站点角色或从站点中移除用户。如果已将站点配置为使用 SAML 单点登录，您可以设置所选用户的身份验证类型。如果针对密码政策和帐户访问锁定配置了您的服务器，则可以解锁对用户锁定的帐户的访问权限。如果针对一个或多个[身份池](https://help.tableau.com/current/server-linux/zh-cn/identity_pools.htm)配置了服务器，您可以添加或移除用户。
    
    ![带有操作菜单的“站点用户”列表。](/tableau/current/zh-cn/server-linux/zh-cn/Img/user_site_remove_server.png)
- 选择一个用户的名称以查看其相关详细信息，例如用户拥有的内容、用户订阅的视图，以及用户的帐户设置。
    
    如果满足以下条件 ，则用户的“设置”页面可用：
    
    - 用户仅属于站点管理员控制的站点
    - 站点管理员默认情况下可以管理用户。Tableau Server 管理员可以更改站点管理员的此访问权限。
    
    ![用户个人资料，其中的“操作”突出显示。](/tableau/current/zh-cn/server-linux/zh-cn/Img/user_site_view_settings2.png)
    
    如果将服务器配置为使用内部用户管理系统（本地身份验证），则可以在添加用户之后编辑用户的**“显示名称”**、“电子邮件”和**“密码”**。如果要进行许多更改，您可能会发现从 CSV 文件导入更改更为方便。有关详细信息，请参见[导入用户](https://help.tableau.com/current/server-linux/zh-cn/users_import.htm)和 [CSV 导入文件准则](https://help.tableau.com/current/server-linux/zh-cn/csvguidelines.htm)。

查看和编辑服务器用户

以服务器管理员身份登录到 Tableau Server。在站点菜单上，选择“管理所有站点”，然后选择“用户”。

管理用户的站点成员身份

默认情况下，服务器和站点管理员或者具有管理员配置文件（包含足够功能）的用户可以在单个站点级别管理用户。服务器管理员还能在多个站点上管理用户及其站点角色。您将在“所有站点”级别（服务器级别）执行此操作。

1. 在站点菜单中，选择**“管理所有站点”**，然后选择“用户”。
2. 在“服务器用户”页面上，选中用户旁边的复选框，然后选择“动作”\>“站点成员身份”。
3. 选择一个或多个站点，并为每个站点选择一个站点角色，然后单击“保存”。

搜索用户（或组或站点）

若要搜索特定用户（或组或站点），请使用右上方的筛选器开关显示搜索框和站点角色筛选器。然后使用搜索框或筛选器查找所需的用户（或组或站点）。搜索操作会检查显示名称和用户名属性。

搜索框支持通配符 (\*)。例如，搜索 `John*` 将会返回所有以 _John_ 开头的名称。

此外：

- 从 Tableau Server 2021.4.1 开始，您可以将通配符 (\*) 与特殊字符结合使用来搜索包含特殊字符的名称。例如，`sync-*` 或 `*sync-*`。
- 从 Tableau Server 2022.1.13 开始，当您搜索带有变音符号的名称时，输入的名称必须带有准确的变音符号，才能返回相关结果。例如，若要搜索 _José_，请输入 `José`。搜索 `Jose` 不会返回结果。
- 从 Tableau Server 2022.3.5 开始，您可以在筛选用户名时将通配符 (\*) 与 AND 或 OR 条件结合使用。例如，搜索 `*aw* AND John*` 将返回用户名包含 _aw_ 和名称以 _John_ 开头的所有用户。
    - 请注意，带有 AND 或 OR 的通配符仅在筛选用户名（而不是显示名称）时可用。

![用于按站点角色进行筛选的搜索栏和下拉菜单。](/tableau/current/zh-cn/server-linux/zh-cn/Img/user_view_search.png)

从站点中移除用户

只有在用户未拥有任何内容（例如，项目、工作簿、视图、数据源、集合或数据通知）的情况下，数据源，，您才能移除该用户。如果尝试移除拥有内容的用户，则会将用户站点角色设置为**“未许可”**，但不会移除用户。

如果默认的“所有用户”组启用了“登录时授予站点角色”，则必须将该用户的内容重新分配给其他用户或删除，然后才能取消许可或移除。有关“登录时授予角色”的详细信息，请参见[移除受“登录时授予角色”影响的用户](https://help.tableau.com/current/server-linux/zh-cn/grant_role.htm#remove)。有关更改内容所有权的详细信息，请参见[管理内容所有权](https://help.tableau.com/current/server-linux/zh-cn/owner.htm)。[管理内容所有权](https://help.tableau.com/current/server-linux/zh-cn/owner.htm)

**注意：**在 Tableau Server 上，当管理员从站点中移除用户（并且用户只属于该站点）时，还会从服务器中删除该用户。

1. 以管理员或具有管理员配置文件（包含足够功能）的用户身份登录到站点，并转到“用户”页面。选择要移除的一个或多个用户，然后选择“动作”\>“从站点移除”。
    
    ![带有操作菜单的“站点用户”列表。](/tableau/current/zh-cn/server-linux/zh-cn/Img/user_site_remove_server.png)
2. 在确认对话框中单击**“移除用户”**按钮。

从服务器中移除用户

只有在用户未拥有任何内容（项目、工作簿、视图或数据源）的情况下，您才能移除该用户。如果尝试移除拥有内容的用户，则会将用户站点角色设置为“未许可”，但不会移除用户。

如果用户是多个站点的成员，并拥有其中任何站点的内容，则会从用户未拥有内容的站点中将用户移除。用户将仍然是他们拥有内容的站点上的成员，但被降级为“未许可”站点角色。

1. 在站点菜单中，单击“管理所有站点”，然后单击“用户”。在单站点环境中，单击“用户”。
    
    选择要删除的一个或多个用户，然后单击“动作”\>“删除”。
    
    ![用于在 Tableau Server 上删除用户的表单。](/tableau/current/zh-cn/server-linux/zh-cn/Img/user_srvr_delete.png)
2. 在确认对话框中单击**“删除”**。

更改单个站点的用户的密码

若要更改具有单个站点成员资格的用户的密码，请以站点管理员或服务器管理员或者具有管理配置文件（包含足够功能）的用户身份登录到 Tableau Server。

1. 确保在菜单中选择了正确的站点。
2. 单击“用户”。
3. 单击用户的显示名称。
4. 单击“设置”。
5. 单击“更改密码”链接，编辑密码，然后单击“保存密码”。
    
    ![单击“用户设置”中的“更改密码”链接。](/tableau/current/zh-cn/server-linux/zh-cn/Img/users_change_password.png)

更改多个站点的用户的密码

若要更改具有多个站点成员资格的用户的密码，请以服务器管理员身份登录到 Tableau Server。

1. 在站点菜单中，单击“管理所有站点”。
2. 单击“用户”。
3. 单击用户的显示名称。
4. 单击“更改密码”链接，编辑密码，然后单击“保存密码”。
    
    ![用于更改密码的表单。](/tableau/current/zh-cn/server-linux/zh-cn/Img/users_change_password2.png)