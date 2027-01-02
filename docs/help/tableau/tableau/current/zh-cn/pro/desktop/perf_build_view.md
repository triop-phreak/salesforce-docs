---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be048b29fc69b99d76b8570493bff3a89d90dba1329427a1dd0a5647c0f6cd16
title: 生成视图时针对性能进行设计
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/perf_build_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/perf_build_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88315799fd32be4fde6ac856271b0e7a1fe8d6ea22584bd292ef272e85ca8447
description: Design for performance while building a view in Tableau.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 生成视图时针对性能进行设计

您已连接到数据并且已生成了数据源。下一步是开始在 Tableau 中生成一个视图。生成您的工作簿时要牢记一些事项，以便生成工作簿时以及创建工作簿后性能更快。

## 使用“描述”字段来了解您的数据

请使用“描述字段”选项，而不是将维度向外拖到行功能区上以便您可以盯住数据 - 这要求 Tableau 将数据呈现为交叉表，交叉表是最慢的其中一种可视化项类型。右键单击“数据”窗格中的字段，以查看数据源报告的数据类型的说明，以及维度成员值的示例。

## 使工作簿保持合理大小

工作簿中的工作表和数据源越少，其性能就越快。如果您有一个大主题要探讨并且很想将一切都放进单一的整体式工作簿，那么请重新考虑。请注意，在添加新的视图和其他查询之后您的工作簿是否开始慢下来。如果在扩大工作簿范围时性能开始受到影响，请考虑将您的工作簿分成单独的文件。

## 禁用自动更新

当您将字段放在功能区上时，Tableau 会自动查询数据以生成视图。如果您要创建密集型数据视图，则查询可能需要很长时间，并且会明显降低系统性能。在这种情况下，生成视图时，您可以在 Tableau 中关闭查询。随后在准备好查看结果时，可以重新打开查询。有关详细信息，请参见[关闭自动更新以提升性能](https://help.tableau.com/current/pro/desktop/zh-cn/queries_autoupdates.htm)。

## 查找警告

在您尝试将大型维度（带有许多成员）置于任何功能区上时，Tableau 都会显示性能警告对话框。该对话框提供了四个选项，如下图所示。如果选择添加所有成员，则性能可能会显著降低。

![当添加到功能区的成员数量超过建议的最大值时，会出现一条警告消息，突出显示筛选然后添加的选项。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/wwd_warning.png)

当您尝试在表中创建太多窗格时，您也可能会看到警告。在这种情况下，Tableau 会警告您请求的表“包含的区超过建议的最大数量”。显示的项数最好不要超过推荐的窗格数目，部分原因在于您不会得到一个有用的视图。