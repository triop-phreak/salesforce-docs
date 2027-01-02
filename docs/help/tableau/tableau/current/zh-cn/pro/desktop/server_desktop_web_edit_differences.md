---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1fc4de4bc9bca01c0edafe55ebcde8cdd6713e316462f0c00ac1841d95efce8
title: Web 制作和 Tableau Desktop 功能比较
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/server_desktop_web_edit_differences.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/server_desktop_web_edit_differences.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db785108d6519a86dfaac6f19f609b76b14a4b6ab1744002a3191dc152e01239
description: Compare web authoring and Tableau Desktop authoring features.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# Web 制作和 Tableau Desktop 功能比较

对于熟悉 Tableau Desktop 但不熟悉 Tableau Server 和 Tableau Cloud Web 制作环境的任何人，本主题将简要介绍以 Tableau Desktop 中的类似用法使用的 Web 功能。它还列出了两种环境之间的一些根本区别。

**注意：**本主题汇总了核心制作功能，不涉及桌面和 Web 环境之间的每个差异。  

## 按版本列出的功能

有关要在每个版本中添加的最新 Web 编辑功能的列表，请参见 [Tableau Desktop 和 Web 制作版本说明](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#whatsnew_desktop.htm)和 [Tableau Cloud 版本说明](https://help.tableau.com/current/online/zh-cn/whatsnew_online.htm)中的 Web 制作部分，或者查看 [Release Navigator](https://public.tableau.com/views/ReleaseNavigator-V21/FeaturesInVersionDash?:language=zh-CN&:display_count=n&:origin=viz_share_link) 可视化项按版本筛选和比较更改。

## Web 制作的一般差异

- 您的制作能力由您的许可级别确定。有关每个许可级别您可执行的操作的概述，请参见[我可以使用 Tableau 站点执行什么操作？](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#web_author_overview.htm)

- 您可以访问视图中字段的右键单击菜单操作，但无法访问工作区中的每一项。
- Web 制作和 Tableau Desktop 的键盘快捷方式不同。有关 Web 制作键盘快捷方式的列表，请参见 [Web 制作的键盘快捷方式](https://help.tableau.com/current/pro/desktop/zh-cn/shortcut.htm#Shortcuts_webauth)。

## Web 制作功能

在 Web 环境中，您可以连接到数据，并依据这些数据源或通过 Tableau Desktop 发布的数据创建工作簿。您可以编辑在 Web 上创建或通过 Tableau Desktop 发布的视图。

管理员可以在站点级别设置用户可以拥有的 Web 制作能力。Explorer 可以编辑工作簿，通过已发布数据源创建新工作簿，连接到已发布数据源，以及创建和编辑视图、仪表板和故事。Creator 具有相同的能力，但也可以创建新的工作簿，连接到 Web 上的数据，并使用“数据问答”(Ask Data) 功能和（Tableau Cloud 中的）仪表板起始模板快速进行深入分析。

### 数据管理

- **Creator**：连接到数据源、上载文件（文本、Excel 和 Tableau 工作簿），或者使用适用于特定数据源的预构建仪表板起始模板。有关详细信息，请参见 [Creator：在 Web 上连接到数据](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#creator_connect.htm)。
- **Creator**：在 Web 上的“数据源”页面中准备数据。有关详细信息，请参见 [Creator：在 Web 上准备数据](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#creator_data_prep.htm)。
    
    **注意**：在 Web 上制作数据时，可在“数据源”页面中查看的行数存在限制（由浏览器确定）：
    
    - Internet Explorer：10,000 行
    - 其他浏览器：100,000 行
    
    （与浏览器无关）在 Web 上可在“数据源”页面中查看的记录总数（行数乘列数）为 **300 万**条。

- 连接到某些数据源时运行初始 SQL
- 关联数据以合并来自多个表的数据
- 联接同一数据源的不同表中的数据，或联接使用多连接数据源的不同数据库中的数据
- 添加联接计算
- 合并数据
- 对数据进行透视
- 复制网格中的值（Ctrl+C，或在 Mac 上按 Command-C）
- [编辑数据源](https://help.tableau.com/current/pro/desktop/zh-cn/howto_connect.htm)
- 使用数据解释器清理数据
- 创建自定义 SQL 查询

- **Explorer**：连接到发布的数据源。

- 混合发布的数据源。
- 将数据源（嵌入在已发布的工作簿中）另存为单独的已发布数据源。
- 更改视图中的度量聚合。更改“数据”空格中的默认度量聚合。
- 在架构中搜索字段。
- 复制、隐藏或重命名字段。
- 更改字段的数据类型。
- 将度量转换为维度或反之。
- 将离散字段转换为连续字段或反之。此选项可用于度量和日期维度。
- 为字段分配地理角色。
- 为维度成员创建别名。
- 创建和编辑组。
- 创建和编辑集（不提供条件集）
- 创建、编辑和移除参数。设置数字和日期的格式，以及为 Web 上不支持的参数添加注释。

### 分析

- 在工作簿中创建、编辑、重命名、复制和清除工作表（视图、仪表板和故事）。
- 使用[“数据问答”（Ask Data）功能](https://help.tableau.com/current/pro/desktop/zh-cn/ask_data.htm)来自动创建视图。
- 使用[“数据解释”功能](https://help.tableau.com/current/pro/desktop/zh-cn/explain_data.htm)来自动创建视图。
- 使用架构搜索在“数据”窗格中搜索字段
- 将字段拖到视图、行、列和**“标记”**卡中的不同标记类型。
- 使用**“智能显示”**来创建视图。另外，从“数据”窗格中，选择感兴趣的字段并将其拖到视图区域，以自动创建“智能显示”视图。
- 查看基础数据（通过工具提示）。
- 工具提示内部可视化项可在 Web 视图中工作，但必须在 Tableau Desktop 中配置。[工具提示内部可视化项工作表可以隐藏](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#viz_in_tooltip.htm#Hide)，用相同的方式也可以隐藏故事或仪表板中使用的工作表。
- [动作](https://help.tableau.com/current/pro/desktop/zh-cn/actions.htm)可在 Web 视图中工作，但必须在 Tableau Desktop 中配置。
- 创建和编辑计算字段。
- 利用连续的度量创建数据桶，并编辑数据桶。
- 创建和编辑表计算，并使用快速表计算。
- 创建集和显示集控件。（请注意，您不能在 Web 制作中从多维数据集数据源创建集。）
- 使用**“分析”**窗格将参考线、趋势线和其他对象拖到视图中。编辑参考线、趋势线和区间。在连续轴上创建和配置参考分布。Web 不支持添加群集以及添加和修改预测。
- 通过以下方法来创建组：在视图中选择标记，然后在该选择的工具提示中单击“组成员”（回形针图标）。您也可以在“数据”窗格中编辑现有组。
- 通过将一个维度拖到“数据”窗格中的另一个维度上来创建分层结构。**注意：**当字段已在文件夹内分组时，您无法创建分层结构。
- 更改用于与地图交互的选项，包括启用或禁用平移和缩放，或显示地图搜索、视图工具栏或地图比例。用户还可以映射单位。
- 在视图中上钻查询和下钻查询连续的层次结构。在具有连续层次结构的视图中，将鼠标悬停在连续轴上的标题附近以显示 + 和 - 控件。单击以向下或向上钻取。
- 显示标签、总计和小计。
- 显示、隐藏标记标签以及设置标记标签的格式
- 显示和隐藏标题和说明。
- 显示和隐藏筛选器和突出显示工具卡。
- 在视图中显示、隐藏标题和调整标题大小。
- 交换 X 和 Y 轴。调整视图中轴的大小。
- 更改视图大小。
- 显示和隐藏任何视图或仪表板的视图工具栏。
- 将工作表复制为交叉表视图。

### 筛选和排序

- 使用数据突出显示。
- 添加、编辑和移除筛选器，并编辑筛选器控件布局。
    
    **注意**：在 Tableau Cloud 或 Tableau Server 上制作数据时可以筛选的结果数量有限制。只会返回前 100 个结果，以限制在服务器上加载大型域时对用户产生的性能影响。
- 跨发布的数据源进行筛选。
- 将筛选器应用于多个工作表
- 创建上下文筛选器（“筛选器”功能区中的“添加到上下文”选项）和相关筛选器（视图中显示的筛选器控件中的“仅相关值”选项）。
- 在视图中对总计应用表计算筛选器。
- 显示隐藏字段并从视图中排除或删除字段。
- 按照升序或降序顺序对视图中的字段排序。通过在“行”或“列”功能区中右键单击维度来访问“排序”对话框。在每个区的上下文内对维度值进行嵌入排序。
- 拖放标题可在视图内创建自定义排序顺序。

### 格式设置

- 调整行标题的宽度和列标题的高度。
- 编辑工作簿格式，包括设置行的格式。
- 编辑工作表和仪表板标题。
- 编辑轴（在视图中双击轴）。其他可用选项：**使双轴同步**、清除轴范围（**重置**）以及刻度线设置。在字段上下文菜单中启用或禁用“**双轴**”（在“行”或“列”功能区上双击度量字段）。对数刻度可以为正值或对称（包括 0 和负值）。
- 编辑数字格式（小数位数、百分比、千位分隔符、单位和货币）。
- 创建、编辑、移动点、标记和区域注释并调整其大小。
- 添加和编辑仪表板对象，其中包括：水平和垂直布局容器、文本、图像、导航按钮、网页链接以及仪表板扩展程序。
- 创建透明工作表背景（将背景颜色设置为“无”）。将透明工作表与透明筛选器、荧光笔和参数合并。
- 更改调色板。对于分类字段，可以为数据项分配特定颜色和自定义颜色（使用十六进制代码）。对于连续字段，可以（使用十六进制代码）为开始和结束颜色设置自定义颜色。
- 创建、重新排列和预览设备特定的仪表板布局
- 设置仪表板项的确切大小、位置和间距。
- 在仪表板中的项周围添加填充、边框和背景颜色。
- 在地图视图中选择背景地图。
- 按度量显示图例。如果您为视图中的度量创建单独的颜色图例，Tableau 将为每个新的颜色图例分配默认调色板。要更改每个度量的颜色图例，请单击颜色图例上的下拉箭头以打开“编辑颜色”对话框，然后选择要使用的调色板。有关更多详细信息，请参见[按度量显示图例](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#view_parts.htm#LegendsPerMeasure)。

## 相关主题

[我可以使用 Tableau 站点做些什么？](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#web_author_overview.htm)

[设置站点的 Web 制作访问权限](https://help.tableau.com/current/server/zh-cn/web_author_enable.htm)

[Web 制作入门指南](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#getstarted_web_authoring.htm)

[Creator：连接到 Web 上的数据](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#creator_connect.htm)

[Creator：在 Web 上准备数据](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#creator_data_prep.htm)

[在 Web 上构建视图](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#web_author_build_view.htm)

[授权 Web 编辑、保存和下载权限](https://help.tableau.com/current/server/zh-cn/web_author_who.htm)