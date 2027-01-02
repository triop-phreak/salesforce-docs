---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22580dde32e58bfc532aa0684623022321065c01e85399f01744e755bf63032e
title: 使用组集
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/group_sets.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/group_sets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56fe9ca683674b8541e4f177c6dda4db1475864ad3c0beb7dc56bb910f1ea0ad
description: Create and use group sets to apply granular, group-dependent content permissions.
---
[跳转到主要内容](#main-content)

# 使用组集

从 Tableau Server 2024.2 开始，您可以使用组集为您的组创建一个容器。组集可以包含一个或多个组，并可用于应用依赖于组集的内容权限的更细粒度的规则。根据组集启用功能时，属于该组集的组中的用户必须是所有组的成员，才能评估该功能。通过这种方式，组集强制执行“AND”逻辑。

**组集的好处：**

- 您可以在权限规则中将同步组与本地组混合搭配，以实现更加动态的访问控制场景。
- 在权限规则中对组使用 AND 逻辑，这可以在某些情况下简化访问控制。

**注意：**

- 组集权限规则在用户和组规则之后进行评估。有关这些规则的详细信息，请参见[评估权限规则](https://help.tableau.com/current/server-linux/zh-cn/permission_effective.htm#EvaluatePermRules)。
- 群组集只能由服务器管理员创建。
- 组集不能被用作多个组中的一个组。

## 启用组集

在使用组集进行权限管理之前，必须先启用组集设置。

1. 以服务器管理员身份登录到 Tableau Server。
2. 导航到“设置”页面。
3. 在“组集”部分下，选中“允许组集”复选框。
    
    ![](/tableau/current/zh-cn/server-linux/zh-cn/Img/abac_groupset_setting.png)

启用组集后，导航窗格中将显示专用的“组集”页面。

## 创建组集

若要创建组集，请导航至“组集”页面并像创建组一样创建组集。

1. 以服务器管理员身份登录到 Tableau Server。
2. 导航到“组集”页面并单击“新群组集”按钮。
3. 为组集输入一个名称，并单击“创建”。
    
    ![](/tableau/current/zh-cn/server-linux/zh-cn/Img/abac_groupset_create.png)
4. 在“组集”表中，单击刚刚创建的组集的名称，然后单击“添加组”按钮。
5. 从可用组列表中，选择要添加到组集的组，然后单击 “添加”按钮。
    
    ![](/tableau/current/zh-cn/server-linux/zh-cn/Img/abac_groupset_add_groups.png)

## 设置组集的权限

若要使用组集，请以站点管理员、项目负责人或内容所有者的身份添加或编辑内容的权限以使用组集。

例如，假设您是"Batters"工作簿的所有者。若要根据组集应用权限，请执行以下操作：

1. 转到工作簿并从操作菜单中选择“权限”。
2. 在“权限”对话框中，单击“添加组/用户规则”按钮，然后执行以下操作：
    1. 在文本框中输入组集名称，例如“所有承包商”。
    2. 在模板中选择所需的功能。
    3. 单击“保存”。
        
        ![](/tableau/current/zh-cn/server-linux/zh-cn/Img/abac_groupset_permissions.png)

使用组集模型应用权限时，您可以创建影响在组集中的_全部_组中具有成员资格的用户的权限。

例如，您可以根据用户的区域组隶属关系限制对不同工作簿视图的访问：假设您有承包商、承包商经理、全职员工和全职经理访问这些工作簿视图。

具有查看工作簿的默认权限的组：全部、北部、南部、东部、西部、全职和经理。

- 对于北部区域详细视图：
    
    - 权限基于组集：北部区域
    - 组集中的组：全职、北部
    
    结果：只有北部的全职员工和全职经理才能看到北部区域详细视图中的数据。
- 对于全部区域详细视图：
    
    - 组集名为“Managersn”（经理）
    - 组集中的组：全部、经理
    
    结果：只有承包商经理和全职经理才能看到所有区域详细视图中的数据。

有关权限的详细信息，请参见[为托管自助服务配置项目、组、组集和权限](https://help.tableau.com/current/server-linux/zh-cn/projects_data_gov.htm)。