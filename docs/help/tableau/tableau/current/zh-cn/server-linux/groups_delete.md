---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be282d7ad191fdc4584b30ab255a9bb6f45b552c55e03f0cb0a2e134834f4cf9
title: 删除组
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/groups_delete.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0978de57085a39f183072a7f642b3e45121e51251afd64b3cfefcb2f3affa1ae
description: Delete groups on a Tableau site and understand the effects on users.
---
[跳转到主要内容](#main-content)

# 删除组

您可以从服务器中删除任何组（除“所有用户”组之外）。删除组时，将移除该组中的用户，但不会从服务器删除这些用户。

1. 以管理员r身份登录到Tableau Server 站点。
2. 从左侧的导航窗格中，单击“组”。
3. 在“组”页面上，选择一个或多个要删除的组。
4. 选择“动作”\>“删除”。
    
    ![组页面，显示两个选定的组，并突出显示“删除组”操作。](/tableau/current/zh-cn/server-linux/zh-cn/Img/groups6.png)

## 删除组的影响

### 组集中的组

从 Tableau Server 2024.2) 开始，可以将组添加到组集中。如果内容权限依赖于组集，当用户属于组集中的所有组时，会评估内容能力。如果删除属于组集的组，则当内容权限依赖于组集时，它可以更改用户对 Tableau 内容的访问权限。