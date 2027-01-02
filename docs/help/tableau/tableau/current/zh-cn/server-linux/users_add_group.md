---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed671d875ab07a47d2f96923d6ce39704548d271523f78bd03a111e718f7aae3
title: 向组添加用户
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/users_add_group.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/users_add_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49111459721c136ba0cd36e790b66a474a35d76c98364becb263908b84289391
description: Add users to a group on Tableau Server.
---
[跳转到主要内容](#main-content)

# 向组添加用户

可以将 Tableau Server 用户组织到组中以便更轻松地管理多个用户。可以在服务器上创建组，或者从 Active Directory 导入组。

如果您使用[外部身份存储](https://help.tableau.com/current/server-linux/zh-cn/plan_identity_store.htm#external)（例如 Active Directory）管理用户，请通过外部身份存储本身将用户添加到组。将用户添加到外部身份存储中的组后，Tableau Server 能够通过将外部身份存储中的用户组与 Tableau Server 上的用户组同步来更新这些用户。

例如，若要使 Active Directory 组成员身份保持最新，我们建议您查看以下内容：

- 站点管理员可在站点中按需对所选的组进行同步。有关详细信息，请参见[在站点上同步 Active Directory 组](https://help.tableau.com/current/server-linux/zh-cn/groups_create_adsync.htm)。
- 服务器管理员可按计划或按需在服务器上对所有 Active Directory 组进行同步。有关详细信息，请参见[在服务器上同步所有 Active Directory 组](https://help.tableau.com/current/server-linux/zh-cn/groups_globalsync.htm)。

**注意：**

- 在用户和组同步的情况下，使用 LDAP 标识存储配置的 Tableau Server 与 Active Directory 等效。Tableau Server 中的 Active Directory 同步功能可以无缝地与正确配置的 LDAP 目录解决方案配合使用。配置身份池后，您无法将组添加到身份池。
- 不支持将组添加到[身份池](https://help.tableau.com/current/server-linux/zh-cn/identity_pools.htm)。只能将单独的用户添加到身份池。

如果您使用[本地身份存储](https://help.tableau.com/current/server-linux/zh-cn/plan_identity_store.htm#local)管理用户，请使用下面描述的过程将用户添加到组。

若要向组中添加用户，该组必须已存在。

## 向组中添加用户（“用户”页面）

1. 在站点中，单击**“用户”**。
2. 选择要添加到组中的用户，然后单击**“动作”**\>“组成员身份”。
    
    ![带有显示名称的用户列表，其中两个被选为组操作的一部分。](/tableau/current/zh-cn/server-linux/zh-cn/Img/users7.png)
3. 在“组成员资格”对话框中，选择组，然后单击**“保存”**。

## 向组中添加用户（“组”页面）

1. 在站点中，单击**“组”**，然后单击组的名称。
    
    ![带有可供选择的复选框的组列表。](/tableau/current/zh-cn/server-linux/zh-cn/Img/groups_addusers_group.png)
2. 在组的页面中，单击**“添加用户”**。
    
    ![显示“添加用户”按钮的组页面。](/tableau/current/zh-cn/server-linux/zh-cn/Img/groups_addusers.png)
3. 在“添加用户”对话框中，选择要添加的用户，然后单击**“添加用户”**。