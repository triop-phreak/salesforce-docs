---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 163af81b3352ab5896f7ddf8ed592536955d661418725337266d6525245af3f2
title: 针对辅助功能构建仪表板
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/accessibility_dashboards.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/accessibility_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3adc079c8d3760fe6dd66734c40a39678e4e75a2a1d72ea61c0a2cebe9e97c0c
description: Build WCAG 2.2 AA-compliant dashboards with keyboard navigation, focus order, and accessible formatting.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 构建易于访问的仪表板

您可以使用 Tableau 创建符合 Web 内容辅助功能准则 (WCAG 2.2 AA) 的仪表板。如果要使您的仪表板可供尽可能多的用户访问，或者您的工作须遵守 [US Section 508](https://www.section508.gov/) 要求或其他与辅助功能相关的法律和法规，这将非常有用。

若要建立易于访问的仪表板：

1. 在 Tableau Desktop 中或者 Tableau Server 或 Tableau Cloud 上的 Web 制作中创建仪表板
2. 发布仪表板并将其嵌入符合 Web 内容辅助功能准则 (WCAG 2.2 AA) 的网页。

本主题说明屏幕阅读器如何帮助用户在仪表板中导航、读取仪表板中的对象或视图的顺序、哪些项目易于访问，以及如何使现有仪表板更容易访问。

## 仪表板键盘导航和焦点顺序

Tableau 包含可帮助用户仅通过使用键盘导航的键盘快捷方式。有关详细信息， 请参见[Web 上适用于Tableau 的键盘辅助功能](https://help.tableau.com/current/pro/desktop/zh-cn/access_keyboard_navigation.htm)。

创建仪表板时，请注意，屏幕阅读器会按照视图或对象的添加顺序来读取仪表板中的视图或对象。举例来说，如果仪表板包含的文本对象内含可帮助解释仪表板的信息，请先将此对象添加到仪表板。

您也可以通过直接编辑 XML 来直接编辑仪表板分层结构。有关详细信息， 请参见 Tableau 社区文章[如何才能设置仪表板中视图和对象的焦点顺序？](https://community.tableau.com/s/question/0D54T00000C6USYSA3/how-can-i-set-the-focus-order-of-the-views-and-objects-in-a-dashboard)

## 创建易于访问的仪表板

Tableau 工作区中的许多项目和对象支持键盘导航，并且与诸如屏幕阅读软件之类的辅助技术兼容。您可以在希望易于访问的仪表板上使用以下各项：

- [添加仪表板对象并设置其选项](https://help.tableau.com/current/pro/desktop/zh-cn/dashboards_create.htm#Add_objects)
    
    - 文本对象
    - 网页对象
    - 按钮对象
    - 图像对象
- 工具栏
- 仪表板标题
- 视图，具体而言：
    - 标题
    - 工作簿标签
    - “查看数据”窗口
    - 说明（可见时）
    - 分类图例
    - 单值和多值筛选器
        
        ![可以应用可访问性原则的 Tableau 的不同元素，编号为 1-8。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/accessibility_callout1.png)

有关视图的详细信息，请参见[针对辅助功能构建数据视图](https://help.tableau.com/current/pro/desktop/zh-cn/accessibility_overview.htm)

**注意**：视图中的交互性（标记选择、工具提示等）不具备辅助功能。

## 演练：使现有仪表板更易于访问

在这里，我们从一个完成的工作簿着手，并逆向操作以使其更易于访问。

![时间序列条形图按产品类别和地区显示超市销售额，并带有可按类别和年份进行筛选的交互式复选框。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/access_dashboard1.png)

为了使此工作簿更易于访问，我们将：

1. [在仪表板和工作簿级别针对辅助功能设置格式](#Format)
2. [聚合和减少标记](#Aggregat)
3. [消除冗余信息](#Eliminat)
4. [使用颜色和形状来区分标记](#Use)
5. [使用筛选器减少视图中的标记数](#Use2)
6. [添加标题和图例](#Add)

此仪表板设计为显示每个销售区域和产品类型的销售总额。底部的折线图显示按产品类型列出的月度销售额。此仪表板的作者希望使用颜色，以 Superstore 公司的绿色和灰色使仪表板具有品牌特色。

遗憾的是，此仪表板有若干会为用户带来辅助功能问题的功能，其中包括公司配色方案。下面的步骤演示了使此仪表板更易于访问的几种方法。

### 在仪表板和工作簿级别针对辅助功能设置格式

灰色背景上的绿色文本没有足够高的对比度，不满足适合于具有对比敏感度缺失视力障碍的用户。为了使对比度尽可能高，我们会将背景设为白色，并将图表上的文本颜色更改为黑色。

若要更新仪表板阴影颜色，请将“**格式设置”>“仪表板”**菜单中的“仪表板阴影”更改为“**无**”。

![“设置仪表板格式”对话框提供了一系列选项来自定义仪表板的外观，包括阴影、字体、对齐方式等。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/access_dashboard2.png)

对于文本格式更改，我们可以手动更改每个工作表上的格式设置。但这将需要很长时间。此仪表板只有两个视图，但仪表板通常包含更多视图。

若要将仪表板上的文本更新为黑色，请选择“**格式设置”>“工作簿”**，并将“**字体”>“全部”**更改为“**黑色**”。

![一个对话框，显示 Tableau Light 调色板中的一系列字体颜色。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/access_dashboard3.png)

这会将工作簿的每个工作表中的字体颜色更改为黑色，该颜色随后将应用于仪表板中包含的视图。有关颜色对比度的外部信息，请参见[Color Contrast and Why You Should Rethink It（颜色对比度以及为何要重新考虑颜色对比度）](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/)。

<table style="width: 100%;"><colgroup><col style="width: 491px;"><col></colgroup><tbody><tr><td>不易于访问 - 低对比度</td><td>更易于访问 - 更高的对比度</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/zh-cn/Img/access_dashboard_color2.png" alt="时间序列条形图显示超市不同产品类别和地区的销售情况，并对每种产品进行颜色编码。"></td><td><img src="https://help.tableau.com/current/pro/desktop/zh-cn/Img/access_dashboard_color.png" alt="时间序列折线图显示四年期间十种产品的月销售量，而条形图则提供按产品类别和地区划分的销售情况的全面视图。"></td></tr></tbody></table>

有关在项目周围添加背景色的详细信息，请参见[在项目周围添加边距、边框和背景色](https://help.tableau.com/current/pro/desktop/zh-cn/dashboards_organize_floatingandtiled.htm#Add)。

### 聚合和减少标记

您可能有想要用仪表板或视图传达的许多信息。但是，包含许多标记（比如视图顶部的条形图）的高密度视图可能很难通过使用屏幕阅读器或键盘来理解。

仪表板中的顶部视图显示超过 5000 个标记，因为图表中的每个条形包含该类别中每个产品的名称。如果视图使用超过 1000 个标记，则视图将在服务器上（而不是浏览器中）渲染。WCAG 合规性不支持服务器渲染的视图。限制标记数量，只显示强调最重要数据点的那些标记。

为了使此视图更易于访问，请通过从**“详细信息”**中移除**“Product Name”**（产品名称），将堆叠条形图转换为普通条形图。此操作将视图中的标记数从超过 5000 个减少到 68 个。

<table><tbody><tr><th style="text-align: left;">不易于访问 - 标记太多</th><th style="text-align: left;">更易于访问 - 聚合视图</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/zh-cn/Img/access_dashboard4.png" alt="水平堆叠条形图按地区和产品类别显示销售数据，并使用颜色编码表示每种产品的销售情况。"><p>&nbsp;</p></td><td><img src="https://help.tableau.com/current/pro/desktop/zh-cn/Img/access_dashboard5.png" alt="水平堆叠条形图按地区和产品类别显示销售数据，并使用颜色编码表示每种产品的销售情况。"></td></tr></tbody></table>

用户也可以访问“查看数据”窗口（默认情况下已启用）来查看标记的基础数据。用户还可以将数据从该页面下载到无障碍应用程序，通过该方式查看数据。

为了减轻认知超载并进一步减少字段中的标记数，我们可以将相关成员分组在一个字段中。若要创建包含类似产品的组，请执行以下操作：

1. 右键单击字段，并选择**“创建”**\>**“组”**。  
    ![数据窗格中的字段，带有上下文菜单，显示在哪里分组字段或创建计算字段。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/ad-hoc4.png)
2. 在“创建组”对话框中，选择要分组的多个成员，然后单击**“分组”**。

有关分组的详细信息，请参见[对数据进行分组](https://help.tableau.com/current/pro/desktop/zh-cn/sortgroup_groups_creating.htm)。以下是视图外观在分组和聚合前后的对比：

<table><tbody><tr><th style="text-align: left;">不易于访问 - 标记太多</th><th style="text-align: left;">更易于访问 - 聚合和分组的视图</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/zh-cn/Img/access_dashboard4.png" alt="水平堆叠条形图按地区和产品类别显示销售数据，并使用颜色编码表示每种产品的销售情况。"></td><td><img src="https://help.tableau.com/current/pro/desktop/zh-cn/Img/access_dashboard6.png" alt="水平堆叠条形图按地区和产品类别显示销售数据，每个产品都有颜色编码细分。"></td></tr></tbody></table>

有关如何构建这种视图的信息和示例，请参见[针对辅助功能制作视图](https://help.tableau.com/current/pro/desktop/zh-cn/accessibility_create_view.htm)中的[保持简单](https://help.tableau.com/current/pro/desktop/zh-cn/accessibility_create_view.htm#SimpleAggregated)。

### 消除冗余信息

聚合和分组条形图减轻了用户的认识过载，但仍在不必使用颜色时使用颜色来传达意思。由于每个条形的大小代表销售额，因此销售额字段不需要也位于“标记”卡中的“颜色”上。移除颜色还会移除屏幕阅读器读取的颜色图例。

<table><tbody><tr><th style="text-align: left;">不易于访问 - 不必要的标记</th><th style="text-align: left;">更易于访问 - 移除了不必要的标记</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/zh-cn/Img/access_dashboard6.png" alt="水平堆叠条形图按地区和产品类别显示销售数据，每个产品都有颜色编码细分。"></td><td><img src="https://help.tableau.com/current/pro/desktop/zh-cn/Img/accessible_dashboard7.png" alt="水平条形图显示了四个地区按产品类别划分的销售情况。"></td></tr></tbody></table>

### 使用颜色和形状来区分标记

此仪表板中的折线图包含的标记只能通过颜色来区分，这就使得色盲用户难以区分。线条路径提供了有用的位置信息，但无法通过颜色清晰地区分各个线条标记。

![折线图用于显示各种产品类型的月销售额。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/access_dashboard7.png)

通过应用“**色盲**”调色板并添加形状来补充说明用颜色显示的内容，使此折线图更易于访问。

若要应用“色盲”调色板，请执行以下操作：

1. 在“**标记**”卡上选择“**颜色**”。
2. 从“**调色板**”菜单中选择“**色盲**”。
    
    ![编辑颜色对话框，其中选择了色盲调色板，允许您选择数据项和要应用于所选数据项的颜色。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/access_dashboard8.png)
3. 选择“**分配调色板**”和“**应用**”，将该调色板应用于视图。

除了颜色之外，若要向折线图添加形状，请创建组合图表或双轴图表：

1. 按住 Ctrl 并拖动（在 Mac 上按住 Command 并拖动）**“行”**功能区中的字段以复制该字段，并将其放在第一个字段的右边。这将在“标记”卡中创建两个选项卡，“行”功能区中的每个字段各有一个选项卡。
2. 在“标记”卡上，选择底部名为“**\[Field Name (2)\]**”（字段名 (2)）的选项卡。从“标记”卡上的下拉菜单中选择“**形状**”。  
    ![“标记”卡下拉菜单包含标记类型选项，包括形状、条形、线条、面积、正方形、圆形、文本、地图、饼形、甘特图、多边形和密度。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/access_dashboard10.png)
3. 选择字段名称右侧的“颜色”标记，然后选择“形状”。
4. ![“标记”卡编码选项，包括形状、颜色、大小、标签、详细信息和工具提示。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/access_dashboard11.png)

这将为字段中的每个标记创建单独的形状。此时有两个不同的图表；一个颜色折线图，另一个带有形状的散点图。

若要将这两个图表合并成双轴图表，请在“行”功能区中选择右侧的字段，并选择“**双轴**” 。 有关组合图的详细信息，请参见[生成组合图](https://help.tableau.com/current/pro/desktop/zh-cn/qs_combo_charts.htm)。

<table><tbody><tr><th style="text-align: left;">无法轻松访问</th><th style="text-align: left;">更易于访问 -“色盲”调色板和形状</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/zh-cn/Img/access_dashboard13.png" alt="显示按产品类别划分的月销售额的折线图。"></td><td><img src="https://help.tableau.com/current/pro/desktop/zh-cn/Img/access_dashboard14.png" alt="折线图显示按产品类型划分的月销售额，每个产品类别都有不同的线条。"></td></tr></tbody></table>

图表得到改进，但在应用了 10 个标记后，线条颜色和形状开始重复。这使得视图看起来很杂乱，难以理解，从而导致认知过载。让我们通过添加过滤器和图例来解决此问题。

### 使用筛选器减少视图中的标记数

使用筛选器有助于让视图中一定数量的标记重点显示您希望用户看到的内容。

您可以使用以下筛选器模式，以允许用户控制视图中的数据。对于 WCAG 合规性，Tableau 当前支持的筛选器模式包括：

- **单值(列表)**：具有单选按钮的筛选器。一次只能选择一项。为用户提供单值筛选器可以很好地减少视图中的标记数。
- **多值(列表)：**具有可同时选择的一系列项目（带复选框）的筛选器。多值筛选器将允许同时显示多个标记。
    
    ![两个下拉菜单；第一个是产品类别的单值列表，第二个是产品订单日期的多值列表。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/access_filters_list.png)
- **单值(下拉列表)**：包含项目下拉列表的筛选器。一次只能选择一项。为用户提供单值筛选器可以很好地减少视图中的标记数。
- **多值(下拉列表)：**具有可同时选择的项目下拉列表的筛选器。多值筛选器将允许同时显示多个标记。
    
    ![两个下拉菜单，一个是产品类别的单值下拉菜单，另一个是订单日期年份的多值下拉菜单。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/access_filters_dropdown.png)

若要显示筛选器，请右键单击要用作筛选器的字段，然后选择“显示筛选器”。

![“数据”窗格中字段的上下文菜单，其中选择了“添加到工作表”。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/access_showfilter_date.png)

若要选择筛选器模式，请在筛选器下拉菜单中选择“单值(列表)”、“单值(下拉列表)”、“多值(列表)”或“多值(下拉列表)”。

![包含一系列筛选器选项的筛选器上下文菜单，包括单个值、多个值、仅相关值、数据库中的所有值、包含值和排除值。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/access_selectfiltertype.png)

由于折线图是单值列表，因此可以从筛选器中移除“全部”选项 。 在筛选器下拉菜单中，选择“自定义”，然后清除“显示‘所有’值”选项。

![选择了“显示‘全部’值”选项的筛选器上下文菜单。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/access_hideshowall.png)

这减少了视图中的标记级别，可防止仪表板使用者认知过载。

<table><tbody><tr><th style="text-align: left;">不易于访问 - 标记太多</th><th style="text-align: left;">更易于访问 - 视图中的标记数较少</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/zh-cn/Img/access_dashboard14.png" alt="折线图显示按产品类型划分的月销售额，每个产品类别都有不同的线条。"></td><td><img src="https://help.tableau.com/current/pro/desktop/zh-cn/Img/access_dashboard15.png" alt="折线图显示按产品类别划分的月度销售趋势，“Accessories”（配件）、“Copiers”（复印机）、“Machines”（机器）、“Phones”（电话）和“Technology”（技术）等都有不同的线条。"></td></tr></tbody></table>

若要了解详细信息，请参见[使用筛选器减少视图中的标记数](https://help.tableau.com/current/pro/desktop/zh-cn/accessibility_create_view.htm#UseFiltersInViews)。

使可视化项更易于使用的另一种方法是

### 添加标题和图例

若要使用户更易于理解相关内容，我们可以添加一个**文本对象**，其中包含仪表板的描述，以及有关如何交互（包括如何使用筛选器和图例）的说明。若要添加文本对象，请执行以下操作：

1. 从“对象”菜单抓取文本并将其拖到仪表板上。  
    ![各种仪表板对象，包括文本、图像、网页、按钮和扩展程序。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/access_dashboard16.png)
2. 使用“**编辑文本**”窗口添加描述仪表板用途及使用方式的文本。

还可以向仪表板中添加图表标题。默认标题文本提供了视图的摘要，但您可以修改此文本以提供更好的上下文。为此，请单击仪表板中的图表，然后从**“更多选项”**下拉菜单中选择**“标题”**。

![可在仪表板中的工作表上执行的操作的综合列表，例如导航到工作表、复制工作表、调整其显示、添加标题、图例、筛选器或荧光笔、显示页面控件或视图工具栏、使用工作表作为筛选器、忽略操作、将其配置为浮动、选择布局容器或将其从仪表板中移除。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/access_dashboard18.png)

最后，我们可以更新图例的标题以引用其关联的图表，并减少屏幕阅读器使用的冗余文本数量。为此，请双击图例标题 ，或右键单击并选择“**编辑标题**”，以在“**编辑筛选器标题**”窗口中添加或编辑文本。

结果是一个仪表板，其中包括对仪表板和图表标题的说明，并为用户消除了冗余文本。

![条形图和折线图分别显示超市按产品类别和地区划分的销售额以及按产品类型划分的月销售额。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/access_dashboardafter.png)

## 发布和嵌入仪表板

创建视图之后，为了使视图符合 WCAG 标准，您必须：

- 将视图发布到 Tableau Server 或 Tableau Cloud，然后将视图嵌入符合 WCAG 标准的网页。有关如何发布视图的信息，请参见[用于发布工作簿的全面步骤](https://help.tableau.com/current/pro/desktop/zh-cn/publish_workbooks_howto.htm)。
- 符合 WCAG 标准的视图中不支持 Web 编辑，因此必须在发布的工作簿中关闭“Web 编辑”权限。
- 在嵌入视图中，隐藏工具栏中的“自定义视图”、“订阅”和“通知”按钮。
- 确保用户具有访问嵌入视图的权限，并能够在“查看数据”窗口中查看基础数据。

有关其中每个步骤的详细信息，请参见“针对辅助功能制作视图”中的[发布和嵌入视图](https://help.tableau.com/current/pro/desktop/zh-cn/accessibility_create_view.htm#Publish)。