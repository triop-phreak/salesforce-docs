---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a927a812071e43959cf653acb91ddba7f446574543fc9ce855daa7aaf1d8b53
title: 刷新数据或暂停自动更新
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/refresh.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28fa2c0b06516b4ccecb9e08e471eb77f24e8f112a09edaba6a49c669c0a857c
description: Refresh data or pause automatic updates while interacting with a view on the web.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 刷新数据或暂停自动更新

Tableau Server 和 Tableau Cloud 允许您控制视图与数据源的交互方式，以便可以使数据保持最新并提高性能。

## 刷新数据

如果更改数据源（例如，使用新字段、字段名称或数据值进行更改），则视图将在您下次加载页面时反映这些更改。若要在与视图交互时手动更新数据，例如一次执行多个操作而不在每个操作之间更新，请单击工具栏上的刷新图标。

![刷新数据提取图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/refreshdata1_92.png)

刷新数据时，Tableau Server 和 Tableau Cloud 会清除任何缓存并从数据源中检索最新信息。如果您正在使用复杂的视图或很大的数据源，则刷新数据可能需要很长时间。

## 暂停自动更新

当您与视图交互时，服务器有时必须查询数据源以更新视图。若要暂时停止更新，以便可以更快地与视图进行互动，请单击工具栏上的暂停图标。

![数据源刷新图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/pause1_92.png)

单击继续图标以根据需要再次自动查询数据源。

![数据源播放图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/pause2_92.png)

## 停止长时间运行的操作

当交互需要很长时间才能加载时，会出现一个对话框，允许您停止操作。如果您停止，该可视化项将进入暂停状态，类似于暂停自动更新。

停止操作后，您可以选择：

- 取消操作并恢复为之前的状态。为此，请使用工具栏中的**“撤消”**按钮。
- 允许操作完成。为此，请使用工具栏中的**“继续自动更新”**按钮。
- 继续工作但不更新可视化项。该行为与暂停自动更新相同。当您准备好更新可视化项时，请使用工具栏中的**“继续自动更新”**按钮。

当您继续自动更新时，请注意可能需要一段时间才能完成操作。