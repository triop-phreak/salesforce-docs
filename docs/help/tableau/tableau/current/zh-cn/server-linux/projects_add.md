---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e07168c0e7c44c6e3b983b4657f19276ae3291d9a96250830149fa0fe66d1b71
title: 添加项目并将内容移至其中
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/projects_add.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/projects_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33ef8156e55dff81e79ba6408c1252e41fb8cd02ae42004b9686e2fc0213c4c1
description: Add top-level and nested projects and move content between them.
---
[跳转到主要内容](#main-content)

# 添加项目并将内容移至其中

Tableau 内容（例如工作簿或数据源）必须在项目中。从 Tableau Server 2022.3 和 Tableau Cloud 2022 年 10 月版开始，如果 Data Management 获得许可并启用 Catalog，外部资产（例如数据库和表）也可以在项目中。服务器和站点管理员可在站点中添加或移除项目，并且可以将已发布的内容从一个项目移动到另一个项目。具有适当站点角色的项目主管可以添加或删除子项目，并且可以在项目主管可访问的项目之间移动内容。

本文包含创建和移动项目的步骤。我们建议还要熟悉以下相关内容：

- 要了解项目以及何时或为什么要使用它们，请参阅[使用项目管理内容访问权限](https://help.tableau.com/current/server-linux/zh-cn/projects.htm)。
- 在创建项目层次结构之前，请熟悉[权限](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm#projectpermissions)。
- 若要了解允许完全项目主管访问权限的特定站点角色，请参见[项目级管理](https://help.tableau.com/current/server-linux/zh-cn/projects.htm#project-admin)。

## 添加顶级或子级（嵌套）项目

1. 在以管理员或项目主管身份登录到 Tableau Server 时，选择“浏览”，然后执行以下操作之一：
    
    - 选择“新建”\>“项目”以创建新的顶层项目（只有管理员才能执行此操作）。
    - 导航到并打开要在其中创建子项目的项目，然后选择“新建”\>“项目”。如果您不确定在哪里可以找到子项目，请从“浏览”旁边的下拉菜单中选择“所有项目”，或者使用右上角的筛选器。
2. 输入项目的名称和说明，然后单击“创建”。
    
    ![新的项目对话框，其中包含项目名称和描述的字段。](/tableau/current/zh-cn/server-linux/zh-cn/Img/projects_new1.png)
    
    您可以在项目说明中包含设置格式和超链接。为语法选择**“显示格式设置提示”**。您还可以[添加项目图像](https://help.tableau.com/current/server-linux/zh-cn/custom_projectimage.htm)。
    
    输入项目描述时，请在大写字母和括号之间添加一个空格以显示其中的内容，例如“PROJECT (a)”。省略此空格将导致项目描述中出现显示问题。
    
    **注意：**若要稍后编辑项目说明，请选择该项目将其打开，选择其名称旁边的信息图标，然后单击“**编辑”**。

## 使用项目树导航项目

默认情况下，“浏览”窗格会显示一个项目树，以帮助您轻松导航项目。您可以使用项目树查找项目文件夹中的子项目。您还可以使用项目树来搜索项目。  

![Tableau Cloud 中浏览窗格上的项目树。](/tableau/current/zh-cn/server-linux/zh-cn/Img/Cloud_ProjectTree.png)  

您可以通过单击位于“浏览”窗格上的项目树图标来隐藏和取消隐藏项目树。  
  
![Tableau Cloud 中浏览窗格上的项目树图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/Cloud_ProjectTreeIcon.png)  

> [!TIP]
> 
> **注意：**为确保项目树可见，请在“浏览”页面上保持浏览器窗口宽度至少为 1441 像素。较窄的窗口（1440 像素或更小）或分辨率较低的显示将隐藏项目树。

## 将资产移到另一个项目

1. 在“浏览”部分，查找要移动的资产。您可以使用右上角的筛选器进行搜索，也可以在项目层次结构中导航。
2. 在工作簿的“操作”(...) 菜单上，选择“移动”。
3. 为工作簿选择新项目，然后单击“移动内容”。
    
    ![](/tableau/current/zh-cn/server-linux/zh-cn/Img/projects_move_project.png)
    
    移动项目会移动其中的所有内容，包括子项目及其资产。

### 移动项目对权限有何影响

当您移动项目时，项目主管权限会适应新的项目环境。

- 当目标项目层次结构处于**“锁定”**状态时，以前的项目主管权限会被删除，并且会根据目标层次结构顶层设置的内容授予新项目主管权限。
- 当目标项目层次结构为**“可自定义”**时，以前隐式授予的项目主管权限会被删除，显式设置的项目主管权限会被保留，并且会根据目标层次结构顶层设置的内容授予新项目主管权限。

移动项目和资产时，权限可能会受到影响。有关详细信息，请参见[权限](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm#moveproject)。

## 删除项目

删除项目时，该项目中的所有 Tableau 内容也将被删除。如果要删除项目但不删除其内容，请将内容移到另一个项目，然后删除该项目。

数据库和表等外部资产并没有被删除，而是被移动到“外部资产默认项目”中。（在 Tableau Server 2022.3 及更低版本中，可以在外部资产中找到这些资产。）

**重要信息**

- 您无法撤消删除项目。
- 删除项目会删除其中的所有内容，包括子项目及其内容，但不会删除外部资产。
- 您不能删除默认项目或外部资产默认项目。

要删除项目，请执行以下操作：

1. 在“浏览”部分，查找要移除的项目。如果您不确定在哪里可以找到项目，请从“浏览”旁边的下拉菜单中选择“所有项目”，或者使用右上角的筛选器。
2. 在项目的“操作”(...) 菜单上，选择“删除”。
3. 确认您想要删除项目。

## 移动资产的要求

移动资产实际上就像将其从一个项目中移除并将其发布到另一个项目。对于非管理员，源项目上所需的权限与目标项目上所需的权限不同。

### 所需站点角色

若要移动资产，用户必须具有以下站点角色之一：

- 服务器管理员（仅限 Tableau Server）
- 站点管理员 Creator 或站点管理员 Explorer
- Creator 或 Explorer（可发布）

具有服务器管理员或站点管理员站点角色的用户不需要任何其他能力。

### 对用户将内容移动_到_的项目所需的权限

非管理员必须对目标项目具有“发布”权限能力。

### 对用户_从中_移动内容的项目所需的权限

非管理员用户必须

- 是原始项目的项目所有者、项目主管或内容所有者
    
    或者
- 具有内容的“移动”权限能力（或者，对于数据源，必须是数据源所有者）。当移动数据库及其表时，用户必须具有数据库_以及_其表的“移动”能力。

有关移动资产的详细信息，请参见[移动内容](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm#MoveContent)。