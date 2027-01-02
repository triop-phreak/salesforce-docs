---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab944b9b573056ef7445a95751f03ef1733410bd37fb4ce3a4513e7d390b465a
title: 了解 Tableau 中的计算
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/calculations_calculatedfields_understand.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/calculations_calculatedfields_understand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7f5a13bbf0e2d2f46b02140edadcc1922ed0afe4d34fcbfc0f737fb89b2350a
description: Understand why and when to use calculations to create new data in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 了解 Tableau 中的计算

本系列介绍了关于了解 Tableau 中的计算的基础知识。在本主题中，您将了解为什么以及何时使用计算。

## 为什么使用计算

通过计算，您可以根据数据源中已存在的数据创建新数据，并对数据执行计算。这样，您可以执行复杂的分析，并且可以动态地自行将字段添加到您的数据源中。

## 何时使用计算

在 Tableau 中学习计算的第一个障碍是认识到您何时实际需要使用它。由于很多原因，您可以使用计算。一些示例可能包括：

- 将数据分段
- 转换字段的数据类型，例如将字符串转换为日期。
- 聚合数据
- 筛选结果
- 计算比率

一些常见的情况可能包括：

- 您的数据源中缺少分析所需的数据。
    
    例如，如果数据源中有“Sales”（销售额）和“Profit”（利润）字段，但您要计算成本，则可以使用类似于以下内容的公式_创建_“Cost”（成本）字段。
    
    `[Sales] - [Profit]`
    
    ![使用公式创建“Cost”（成本）字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calcs_understand_when2.gif)
- 您想要在可视化项中转换值。
    
    例如，您可能要计算一年与另一年之间的利润差异。您可以使用快速表计算在可视化项中显示利润差异。
    
    ![创建快速表计算。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calcs_understand_when3.gif)
- 您想要快速对数据分类。
    
    例如，您可能想要快速将可视化项中的数据着色为有利可图或无利可图的数据。您可以使用类似于以下的计算来创建计算字段，然后将其添加到“标记”卡上的“颜色”。
    
    `IF SUM([Profit]) > 0   THEN "Profitable"   ELSE "Nonprofitable"   END`
    
    ![在 Tableau 中创建一个计算字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calcs_understand_when1.gif)

  

## 此部分中的其他文章