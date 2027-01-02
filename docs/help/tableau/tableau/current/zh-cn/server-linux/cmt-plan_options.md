---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af23b575d6ea1d5b46baa5959664c98876f19ca97b544f900e7d82de69b54112
title: 迁移计划：计划选项
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/cmt-plan_options.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b030a9128e688c45332a3e7fd85aa27d31ffc6a96874f746189c422fd372d783
description: Configure Content Migration Tool plan options like extract refresh and version control.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 迁移计划：计划选项

在 Tableau Content Migration Tool 中创建迁移计划的最后一步是配置计划选项。

## 步骤 1：配置选项

![计划选项的设置，包括刷新数据提取、错误处理和自动创建计划](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-options02.png)

“Plan Name”是计划将显示在 Content Migration Tool 中的名称。我们建议您为计划名称使用用户友好的名称。

以下是可用选项：

- Refresh Extracts After Migration：如果选中此选项，则任何数据提取将在迁移之后立即刷新（如果 Content Migration Tool 检测到它们在迁移期间已修改）。单击“Filter ”链接排除特定数据提取。有关详细信息，请参见下面的[排除数据提取刷新](#exclude-extract-refreshes)。
- Automatically create Extract Refresh Schedules that do not Exist：自动创建不存在的目标数据提取计划。如果未选中，则不会复制目标服务器上不存在的源计划。
- Continue Migration if Workbook or Data Source Fails：如果选中此选项，则迁移工作簿或数据源时的错误将不会导致迁移停止。将会记录错误，并且迁移将继续。版本控制期间的错误将始终会使迁移停止。
- 如果权限或所有权映射失败则继续迁移：如果选中，则复制权限或所有权时出错不会导致迁移停止。将会记录错误，并且迁移将继续。

### 排除数据提取刷新

通过单击“迁移后刷新数据提取”旁边的“筛选”，您可以选择不会自动刷新的工作簿或已发布数据源。使用箭头按钮选择要排除的项，然后单击“OK”。

![版本控制用于存档工作簿和已发布的数据源，以及将它们存档到哪里。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-options-exclude-extract-refresh.png)

## 步骤 2：版本控制

这些选项使您能够避免丢失目标站点中可能被迁移的工作簿替换的现有工作簿。

![版本控制用于存档工作簿和已发布的数据源，以及将它们存档到哪里。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-options-version-control.png)

选择“Enable ”保存以前版本的内容。您可以选择将工作簿和/或发布的数据源存档。启用版本控制后，您必须从“Archive To”菜单中选择一个选项，该菜单列出了目标站点中的所有项目。我们建议您创建一个单独的存档项目来存储您的版本控制内容。单击刷新按钮以显示站点上已添加或修改的任何项目。

## 步骤 3：保存计划

选择计划选项后，单击“Save Plan”保存您的计划以备将来使用。计划将保存到本地计算机上的 `Documents\Tableau Content Migration Tool Plans` 文件夹。

## 步骤 4：继续下一步

准备就绪时，单击“Verify & Run”结束“规划”阶段，并准备运行计划。

## 谁可以执行此操作

具有 Explorer 角色或更高级别角色的 Tableau 站点用户。为了迁移内容，您必须在源站点上具有工作簿的**“查看”**和**“下载”/“保存副本”**能力，并在目标站点上具有目标项目的**“查看”**和**“发布”**能力。有关详细信息，请参见[权限](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm)。