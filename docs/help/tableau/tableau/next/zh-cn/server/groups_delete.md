---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12beb581a39d045a339d4ab29af60822107aed53d68b2df4c892259b14fe5965
title: 删除组
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/server/zh-cn/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b99b2863680f8a96192bb9526f9db941c268aa17758c27c34963ce8cd727f0cb
description: Delete groups on a Tableau site and understand the effects on users.
---
[跳转到主要内容](#main-content)

# 删除组

您可以从服务器中删除任何组（除“所有用户”组之外）。删除组时，将移除该组中的用户，但不会从服务器删除这些用户。

1. 以管理员r身份登录到Tableau Server 站点。
2. 从左侧的导航窗格中，单击“组”。
3. 在“组”页面上，选择一个或多个要删除的组。
4. 选择“动作”\>“删除”。
    
    ![组页面，显示两个选定的组，并突出显示“删除组”操作。](/tableau/next/zh-cn/server/zh-cn/Img/groups6.png)

## 删除组的影响

### 组集中的组

从 Tableau Server 2024.2) 开始，可以将组添加到组集中。如果内容权限依赖于组集，当用户属于组集中的所有组时，会评估内容能力。如果删除属于组集的组，则当内容权限依赖于组集时，它可以更改用户对 Tableau 内容的访问权限。