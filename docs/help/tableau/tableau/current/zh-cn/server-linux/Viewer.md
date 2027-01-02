---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dfbb8f649ad44fd7666aca8ef0162d96620e1c90774d5a62a49d6e0e1d72ba7c
title: 与 Tableau Server 上的数据交互
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/Viewer.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/Viewer.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f93cb941dda17735833b6ccf46a7cafc93fe28baaaedd3dce5a6bf0ddd5e8e45
description: Learn the basics of viewing and interacting with data in Tableau.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 与 Tableau 上的数据交互

本教程将引导您了解一些在 Tableau Server 中查看数据可视化项或视图并与之交互的基础知识。

Tableau 是一种工具，可让您与已发布的可视化项进行交互，以探索见解、提出问题并掌握数据。下面是如何开始操作的方法。

## 开始吧。可以安全地四处点击

Tableau 是为交互而构建的。您对可视化项所做的更改将暂时更改其外观。

其他人仍将看到最初显示的可视化项。用于构建它的数据也保持不变。

## 1：什么是 Tableau 站点？

Tableau 站点是您的团队相互分享数据和数据可视化项的地方。您可以浏览他们发布并向您提供的内容。

登录到 Tableau 站点时，您将进入主页。

![Tableau Cloud 上的查看者登录页面。](/tableau/current/zh-cn/server-linux/zh-cn/Img/Viewer_sign_in.gif)

## 2：搜索可视化项

Tableau 将站点上的可视化项称为“视图”。使用搜索来查找视图或工作簿（单个文件中的一系列视图）。

搜索结果将显示与查询相关的所有不同内容类型。

![查看者可以在 Tableau Cloud 上搜索视图和工作簿。](/tableau/current/zh-cn/server-linux/zh-cn/Img/Viewer_search.gif)

如果快速搜索中的视图不是您想要的，则可以选择“全部查看”以查看所有搜索结果，或使用“浏览”页面进行浏览。在这里，您将看到 Tableau 站点可以托管的所有不同类型的内容。

## 3：与内容互动

已发布视图是供您与数据交互和理解数据的画布。请记住，您不会破坏或更改基础数据，也不会更改其他人看到的内容。

以下是工具箱中的一些工具，可用于查找数据见解。

### 查看详细信息和对数据进行排序

现在您知道可以单击数据了，让我们检查一下。

当您在视图上移动鼠标时，您可能会看到一些工具提示，其中显示有关每个数据点（或标记）的详细信息。您也可以选择多个标记。

![查看者将鼠标悬停在已发布可视化项上的标记上。](/tableau/current/zh-cn/server-linux/zh-cn/Img/Viewer_details.gif)

通过将鼠标悬停在列标题上并单击排序图标，可以按字母顺序或数字顺序对表进行排序。

![查看者可以对 Tableau Cloud 上的数据进行排序。](/tableau/current/zh-cn/server-linux/zh-cn/Img/viewer_sort.gif)

### 筛选数据

将可见数据修剪或限制为特定区域、日期或类别。

![查看者可以筛选 Tableau Cloud 上的数据。](/tableau/current/zh-cn/server-linux/zh-cn/Img/Viewer_filter.gif)

### 撤消/还原

也许您不是要排除所有区域，而是要排除一个区域。单击“撤消”以移除上一次更改，或使用“还原”来撤消所有选择。

![Tableau Cloud 上的撤消按钮。](/tableau/current/zh-cn/server-linux/zh-cn/Img/Viewer_undo.gif)

## 4：保持

此视图可以使用新数据自动更新，因此您无需去搜索新图表即可获取最新信息。单击星形图标将其添加到收藏夹，以使其方便使用。

![在 Tableau Cloud 上收藏视图。](/tableau/current/zh-cn/server-linux/zh-cn/Img/Viewer_favorites.gif)

所有收藏夹都将添加到导航面板的“收藏夹”页面。您浏览的任何最近的仪表板或视图也将显示在主页中，等待您下次使用。

![在 Tableau Cloud 的“主页”选项卡上访问收藏的工作簿。](/tableau/current/zh-cn/server-linux/zh-cn/Img/Viewer_favoriteshome.gif)

在 Tableau Server 中，您可以做很多事情，本文只是探索了一些基础知识。有关详细信息，请参见“我可以使用 Tableau Web 视图做些什么？”

祝您探索愉快！