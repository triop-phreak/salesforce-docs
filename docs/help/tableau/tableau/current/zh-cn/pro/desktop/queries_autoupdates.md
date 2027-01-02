---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba15a2d81869936e55cd6cac4fbd3f97fcc69aabb644f0dd3a8f93e87d48195e
title: 关闭自动更新以提升性能
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/queries_autoupdates.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/queries_autoupdates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 393c7c192dc17d82963afc9c5cd241d19b238bb4cff22a21d40a0eed5f3332ca
description: Turn off automatic updates to boost performance while building views.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 关闭自动更新以提升性能

将字段置于功能区上时，Tableau 会通过查询数据源来生成结果视图。在创建涉及很多字段的复杂数据视图时，这些查询可能很耗时。为了提高性能，您可以在制作视图时关闭自动更新，然后在完成后查询数据源。

## 工作表的自动更新

若要为工作表关闭更新，请单击工具栏上的“暂停自动更新”![选择了“自动查询”图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/autoqueries_selected.png) 按钮。也可以通过按键盘上的 F10（在 Mac 上按 Option-Command-0）来打开和关闭自动更新。

如果自动更新已关闭，您可以随时通过在工具栏上单击“运行更新”![“刷新”图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/runquery.png) 按钮，或按 F9（在 Mac 上按 Shift-Command-0）来更新视图。

### 在自动更新关闭时识别无效状态

禁用自动更新后，可能会进入无效状态。发生这种情况时，视图的颜色会变淡，并且会禁用无效命令。单击工具栏上的“运行更新”时，视图和命令会再次变为可用。

例如，下面的视图已禁用自动更新。当我们将“Profit”（利润）的聚合从总和更改为平均值时，视图变为褪色状态，指明当前视图无效。

![将自动更新已关闭的视图与将利润聚合从总和更改为平均值后的同一视图进行比较。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/manage_queries1.png)

## 筛选器的自动更新

在更改筛选器时，即使您关闭了工作表自动更新，Tableau 也会继续查询数据源来更新视图。在处理很大的数据集时，这种连续的查询操作可能会使性能降低，因此 Tableau 也会允许您选择暂停筛选器的自动更新。如果暂停筛选器的自动更新，您可以根据需要进行任意多次更改，而不必等待 Tableau 每次更新筛选器。

若要暂停筛选器的自动更新，请单击工具栏上“暂停自动更新”按钮的下拉箭头，并选择“自动更新筛选器”以清除复选标记。

若要继续进行筛选器自动更新，请单击工具栏上“暂停自动更新”按钮上的下拉箭头，并再次选择“自动更新筛选器”。您也可以单击工具栏上的“运行更新”![“刷新”图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/runquery.png) 按钮来随时手动更新视图。

## 自动更新如何影响仪表板和故事

可基于每个视图配置自动更新。这意味着您的仪表板中有些视图可以自动更新，而有些视图不自动更新。类似地，您的故事中有些故事点可以自动更新，而有些故事点不自动更新。但当仪表板或故事发布到 Tableau Server 时，自动更新要么不影响故事或仪表板中的任何参与视图，要么影响所有视图。