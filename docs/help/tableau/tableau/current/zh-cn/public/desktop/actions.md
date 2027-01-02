---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50d48bf3dde25d874eb4a50f5e16bc11b737f01200cfece97fa1a8c3dafa04d9
title: 动作
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/actions.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/actions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 806350947e42dd76a26a3f7d0638847240a8638a0bec8cf3134ce25e98f05d55
description: Add interactivity with filter, highlight, URL, parameter, and set actions that respond to user selections.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 动作

通过使用动作向数据中添加上下文和交互性。用户通过选择标记、将鼠标指针悬停在标记上或选择工具提示菜单中的链接来与可视化项交互。您设置的操作能够通过导航和改变视图来作出反应。

例如，在显示周边地区房屋销售情况的仪表板中，动作可以显示所选周边地区的相关信息。在一个视图中选择一个周边地区可能会突出显示地图、筛选房屋列表，以及打开包含相关人口普查数据网页。有关相关信息和示例，请参见 Tableau Public 博客上的 [A Rough Guide to Dashboard Actions（仪表板动作粗略指南）](https://public.tableau.com/zh-cn/s/blog/2015/06/rough-guide-dashboard-actions)。

## 动作类型

有多种类型的动作，每种动作都有不同的目的：

- **筛选器。**使用一个视图中的数据来筛选另一个视图中的数据。
- **突出显示。**通过灰显其他所有标记，引起对感兴趣的标记的注意。
- **转到 URL**。创建指向外部资源（例如网页或文件）的超链接。
- **转到工作表**。简化导航到同一工作簿中其他工作表、仪表板或故事的操作。
- **更改参数。**使用户能够通过直接与可视化项上的标记交互来更改参数值。
- **更改集值。**使用户能够通过直接与可视化项上的标记交互来更改集中的值。

## 操作顺序

Tableau 按特定顺序执行动作：

1. 参数
2. 集
3. 筛选
4. 转到工作表
5. 突出显示
6. 转到 URL

在每种类型中，动作都按字母顺序执行。也就是说，如果有两个筛选动作，则_“A Filter Action”_在_“This is a Filter”_之前执行。

## 此部分中的其他文章