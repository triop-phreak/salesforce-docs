---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6a3ccfddd69b17cc764ecbe17e360b18b2add13fb1c2542eacab235a7b05e2b
title: 搜索 Tableau 站点
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/search.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/search.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14116a51356c4defe46a24af12991107a57c740b4bf783517ce357bc941c1f4c
description: Use quick and full search to find content on your Tableau site.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 搜索 Tableau 站点

Tableau Server 和 Tableau Cloud 提供搜索功能，可帮助您导航到并发现站点上的内容。搜索可以检索您站点和个人空间中可用的所有内容，但它只会显示您有权查看的内容。Tableau 提供两种主要的搜索体验：快速搜索和完整搜索。

## 快速搜索

![简要搜索结果](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/omnibox_new.jpg)

您可以通过单击 Tableau Server 或 Tableau Cloud 站点上任何页面右上角的搜索栏来访问搜索。在您键入时，快速搜索会动态呈现与您键入的字符相对应的内容建议。快速搜索将您的查询词与内容标题或所有者字段中的关键字相匹配，并通过质量、受欢迎程度和相关性信号的组合对结果进行排名，从而增加您要查找的内容显示在结果页面顶部的可能性。您可以单击这些结果直接导航到内容，或者您可以按 Enter 键，这将使您进入搜索结果页面。

当您点击进入搜索栏时，您还将看到您过去输入的查询，以及内容类型和内容所有者子集的快速链接按钮，对应于您最近查看的内容的所有者。当您单击快速链接按钮时，您将导航到具有您刚刚单击的按钮的应用范围的搜索结果页面。从那里，您可以键入具有该应用范围的搜索。

## 完整搜索

当您从快速搜索体验导航到搜索结果页面时，您处于完整搜索体验中。默认情况下，结果显示在“混合视图”中，它是网格和列表视图的组合，具体取决于内容类型。

![完整搜索结果页面](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/quick_search_overview.png)

若要更改结果的显示方式，请选择“显示为”\>“列表视图”。列表视图为每个结果提供更多字段元数据。

![筛选器按钮](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/search_filters_toggle.png)

您可以按内容类型（例如“全部”、“视图”、“工作簿”和“数据源”）筛选结果。您可以使用位于结果上方的其他筛选器进一步优化您的搜索结果。若要查看给定内容类型的更多结果，请单击“查看全部”或从内容类型菜单中选择特定内容类型。在单一内容类型视图中时，您还可以更改“排序方式”选项。默认情况下，结果按相关性排序，即按各种使用情况、质量和个性化属性对结果进行排名。一些内容类型也可以按受欢迎程度排序，它使用内容项查看的频率和新近度来对结果进行排序。对于“数据源”、“表和对象”以及“数据库和文件”，按受欢迎程度排序会根据连接的工作簿的数量对结果进行排序。  
![“清除”选项](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/nav_filter3.png)

Tableau Catalog 用户可能会在摄取到 Catalog 之前看到非嵌入式数据库和表的搜索结果。当这种情况发生时，如果您从快速搜索结果单击此条目，则会显示"显示部分结果…"警告消息。如果您查看搜索结果页面，则条目将变灰，直至摄取到 Catalog 完成。

若要查找有关充分利用 Tableau 搜索的提示，请参见[](https://www.tableau.com/zh-cn/blog/evolution-tableau-search-and-best-practices-finding-relevant-content)

[博客：Tableau 搜索的演变和查找相关内容的最佳做法。](https://www.tableau.com/zh-cn/blog/evolution-tableau-search-and-best-practices-finding-relevant-content)