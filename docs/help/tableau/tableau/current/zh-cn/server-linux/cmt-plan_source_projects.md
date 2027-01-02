---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0dc573658de6e44a4e74a3782181985fc7d72ccfc71d6896acc640473c5500d2
title: 迁移计划：源项目
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/cmt-plan_source_projects.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_source_projects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db2d265bd01448d3c3f86b5adabae66419db448c1a467c4f462bcfdbe0b5a474
description: Select source projects that determine which content is available to migrate in a plan.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 迁移计划：源项目

在 Tableau Content Migration Tool 中创建迁移计划的下一步是选择源项目。源项目是将从中迁移工作簿和已发布数据源的项目。您选择的项目确定在迁移计划的下一步中可以迁移哪些工作簿。

## 步骤 1：选择源项目

选择源项目时有两个选项：“ All Projects”和“Specific Projects”：

![用于选择所有要迁移的项目的界面，带有刷新选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-source-proj-select-all.png)

“All Projects”选项将从您在“服务器”步骤中指定的源站点中选择所有项目。“Specific Projects”选项允许您从源站点中选择特定项目。

**注意：**源项目必须包含工作簿或数据源。Content Migration Tool 不会迁移空项目。

![项目选择界面，其中包含选择要迁移的特定项目的选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-source-proj-select-specific.png)

您可以单独选择每个项目，或者使用“Select All”按钮，然后为不想包括的项目清除选择。如果在进行此步骤时对源站点进行了任何更改，您可以使用“Refresh ”按钮来更新项目列表。

![标有“刷新”的按钮。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-source-proj-refresh.png)

## 步骤 2：选择项目选项

选择源项目后，选择要应用到目标位置的项目选项。除了从源位置复制项目权限和所有权之外，还可以选择创建不存在的项目。若要根据用户映射分配新的内容所有权，请选择“应用用户映射”。

![迁移项目中的项目创建和用户映射应用程序的选项菜单。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-source-proj-options.png)

- 创建目标项目：自动创建目标位置中不存在的项目。如果源项目为空或未选择工作簿或数据源，Content Migration Tool 将不会创建目标项目。默认情况下，尝试迁移到不存在的项目将导致迁移失败。
- 复制项目权限：尽可能接近地复制源项目权限。
- 复制项目所有者：从源位置复制项目所有权设置以分配项目所有者。
- 应用用户映射：应用用户映射以在目标位置中分配项目的内容所有权。如果目标项目已存在，则不会应用内容所有权。有关详细信息，请参见[迁移计划：权限和所有权](https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_users.htm)。

## 步骤 3：继续下一步

选择源项目后，单击“Next”继续进行规划阶段的[迁移计划：工作簿](https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_workbooks.htm)部分。果您要在同一 Tableau 站点上的两个项目之间迁移工作簿，您将在下一部分中选择您的目标项目。

## 谁可以执行此操作

具有 Explorer 角色或更高级别角色的 Tableau 站点用户。为了迁移内容，您必须在源站点上具有工作簿的**“查看”**和**“下载”/“保存副本”**能力，并在目标站点上具有目标项目的**“查看”**和**“发布”**能力。有关详细信息，请参见[权限](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm)。