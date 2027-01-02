---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a00b691de1f5f8535d931a51cea117d45c49f1d306f1b58cbee621cc6ce318b8
title: 重塑仪表板的形象
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/formatting_rebrand.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/formatting_rebrand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ae8378f731272815d27fad98bf843938d80673416ddc0b8c10148b97e65c60d
description: Rebrand a dashboard by changing fonts, mark colors, tooltips, and adding a logo.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 重塑仪表板的形象

Tableau Desktop 在其默认格式设置中内置了可视化最佳做法，使您的可视化内容从一开始就看起来很出色。但您可能希望更改仪表板的格式设置 — 例如，与组织的品牌保持一致。

本文将指导您逐步完成名为 Citywide Bike Share 的虚拟组织的仪表板重塑形象过程。这家组织的品牌颜色包括蓝绿色、橙色和灰色，其字体包括 Century Gothic。整体外观淡雅整洁，当然，风格也与自行车相关！

<table style="width: 100%;"><tbody><tr><th style="text-align: left;">之前</th><th style="text-align: left;">之后</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/formatting_rebrand_before.png" alt="一张地图、条形图和折线图，展示了芝加哥共享自行车客户的行为。"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/formatting_rebrand_after.png" alt="用于编辑主刻度线和次刻度线的对话框。"></td></tr></tbody></table>

## 更改标题的字体和字体颜色

字体和颜色通常是组织品牌的重要部分。对仪表板中的标题进行快速、大规模更改的最快方式是在工作簿级别对标题进行更改。对于格式设置而言，工作簿是最大的容器。

1. 单击“设置格式”\>“工作簿”。
2. 在“设置工作簿格式”窗格中的“字体”下进行更改。
    
    这里我们已将字体更改为 Century Gothic，并将字体颜色更改为蓝绿色。我们选择了更改工作簿中的每个标题，但您也可以更改单独标题的外观。
    
    ![重新设置格式的地图、条形图和折线图，展示了芝加哥共享自行车客户的行为。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_rebrand1.png)
    
    如果要使用的字体默认情况下在 Tableau 中不存在，您可以添加该字体。有关详细信息，请参见[使用自定义字体](https://help.tableau.com/current/public/desktop/zh-cn/formatting_create_custom_fonts.htm)。

## 更改标记颜色

标记代表视图中的数据。在这个重塑形象方案中，标记显示公共自行车地点。更改标记颜色是向受众传达组织品牌的另一种方式。对于某些类型的标记，您还可以添加光环（即环绕标记的一个彩色环形）并设置其格式。

1. 转到仪表板上的一个视图，并从该视图的快捷菜单中单击“转到工作表”。
2. 在视图中，单击“标记”卡上的“颜色”。
3. 选择新的颜色。
    
    这里我们已将“Chicago Ride Share”（芝加哥公共自行车）地图中的标记更改为使用灰色，并带蓝绿色光环：
    
    ![重新设置格式的地图、条形图和折线图，展示了芝加哥共享自行车客户的行为。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_rebrand2.png)
4. 为仪表板中的每个视图重复上述步骤。

如果要使用的颜色不可用，您可以创建自己的自定义调色板。有关详细信息，请参见[创建自定义调色板](https://help.tableau.com/current/public/desktop/zh-cn/formatting_create_custom_colors.htm)。例如，这里我们通过创建自定义发散调色板更改了条形图中的颜色。

![重新设置格式的地图、条形图和折线图，展示了芝加哥共享自行车客户的行为，并显示了不同的颜色对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_rebrand3.png)

现在，只需对字体和标记颜色进行少许更改，仪表板品牌形象便已逐渐成形。

![重新设置格式的地图、条形图和折线图，展示了芝加哥共享自行车客户的行为。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_rebrand4.png)

## 自定义工具提示

当您将鼠标指针悬停在标记上时，将出现工具提示。默认情况下，大多数视图都会出现工具提示。通过工具提示可以非常方便地增强品牌形象，并讲述更精彩的故事。

下面是地图工具提示的默认外观：

![重新设置格式的地图和工具提示，并应用了不同的配色方案。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_rebrand6.png)

1. 转到视图的工作表，并单击“工作表”\>“工具提示”。
2. 确认工具提示具有您想要显示的详细信息。您可以更改字体、顺序、措辞、对齐方式和颜色。
    
    对于此重塑品牌形象方案，我们减少了显示在工具提示中的项数，使用户能够更轻松地快速看到他们最感兴趣的内容。我们还改变了一些项目的措辞，并添加了橙色作为适合品牌形象的对比色。
    
    ![两个格式不同的“编辑工具提示”对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_rebrand5.png)
    
    下面是地图工具提示现在的外观：
    
    ![重新设置格式的地图和工具提示，并应用了不同的配色方案。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_rebrand7.png)

## 添加图像或徽标

添加您自己的图像也能将组织的品牌带入工作簿。例如，您可以导入徽标，并在仪表板的顶部使用该徽标，而不是显示默认仪表板标题。

移除标题并添加图像：

1. 在“仪表板”窗格中，通过清除左下角的“显示仪表板标题”复选框来停止显示仪表板标题。
    
    ![未选中“显示仪表板标题”选项的对象窗格。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_rebrand10.png)
2. 将“图像”对象拖到想要显示徽标的区域。您可能还需要调整或移除其他仪表板对象。
    
    ![将图像拖到仪表板上。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_rebrand13.gif)  
    单击图像可重播。
    
    这是我们重塑了品牌形象的最终工作簿：
    
    ![重新设置格式的地图、条形图和折线图，展示了芝加哥共享自行车客户的行为。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_rebrand14.png)