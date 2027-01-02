---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e4d3565590e9acc4f2e9c6a4de6edcf535b181742b3b76020876a21abe05907
title: 设置视图的各个部分的格式
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/formatting_specific_titlecaption.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/formatting_specific_titlecaption.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 20816846289595391bb24827fb222bbb515939fa6e422557ea9e7aca5e851c50
description: Format individual view parts such as titles, captions, tooltips, and controls.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 设置视图的各个部分的格式

您可以设置视图的各个部分的格式，包括标题、说明和工具提示等文本元素。您还可以设置各个控件（包括图例、过滤器、荧光笔和参数控件）的格式。

## 文本元素

文本元素（例如标题、说明和工具提示）可以通过多种方式出现在视图中。您可以选择隐藏或显示工作表上的标题和说明。您还可以向“标记”添加工具提示。

### **显示标题和说明**

如果标题或说明未显示，请打开“工作表”菜单，并选择“显示标题”或“显示说明”。

对于仪表板和故事，其各自的菜单中有等效选项（例如“仪表板”>“显示标题”）。还有一个复选框，用于打开或关闭仪表板或故事标题，可在左侧窗格中找到。

![](/tableau/current/zh-cn/public/desktop/zh-cn/Img/dashboard_objects_left_pane.png)

### 编辑标题和说明

1. 在工作表中，将光标悬停在标题上以访问上下文菜单，选择右侧的下拉箭头，并选择“编辑标题”或“编辑说明”。或者： 
    1. 右键单击（在 Mac 上按住 Control 单击）要更改的轴，并选择“编辑轴”。
    2. 在 Tableau Cloud 中，双击工作表标题。
2. 在“编辑标题”对话框中，修改文本并设置字体、大小、样式、颜色和对齐方式。如果需要，使用“插入”菜单可添加动态文本，例如工作表属性和字段值。若要将标题或说明重置回默认值，请单击“重置”。

![标有“编辑标题”的对话框，其中带有可编辑的工作表名称文本字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/title3.png)

### 设置标题和说明的格式

有关显示或隐藏标题的信息，请参见[标题](https://help.tableau.com/current/public/desktop/zh-cn/view_parts.htm#Titles)。

1. 在工作表上，右键单击（在 Mac 上按住 Control 单击）标题、说明或图例，并选择“编辑 <项目>” - 例如，“设置标题格式”。
2. 在**“设置格式”**窗格中，使用下拉列表来更改默认阴影或边框。

![一张以饼状图形式绘制的世界地图上各个国家/地区的地图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/title4.png)

### 编辑仪表板标题

有关显示或隐藏标题的信息，请参见[标题](https://help.tableau.com/current/public/desktop/zh-cn/view_parts.htm#Titles)。

1. 在仪表板上，双击标题。
2. 在出现的“编辑标题”对话框中，根据需要设置标题的格式。您可以输入新仪表板标题或说明，并更改字型、大小、强调、颜色和对齐方式。您也可以键入网站 URL，Tableau 将自动创建超链接。
    
    **注意：**如果编辑超链接，请确保删除整个超链接，然后重新输入新的超链接。如果不这样做，超链接的文本将更新，但 URL 路径将不更新。’
3. 完成后，单击“确定”。仪表板标题将更新以包含更改。

### 设置工具提示的格式

工具提示是将指针悬停在视图中的一个或多个标记上时出现的详细信息。工具提示还提供一些便利工具，用于快速筛选或移除所选内容、选择具有相同值的标记或查看基础数据。

- 有关工具提示的详细信息，请参见[工具提示](https://help.tableau.com/current/public/desktop/zh-cn/view_parts.htm#Tooltips)。
- 若要显示工具提示内部可视化项，请参见[在工具提示中创建视图（工具提示内部可视化项）](https://help.tableau.com/current/public/desktop/zh-cn/viz_in_tooltip.htm)。

可以编辑工具提示，使它同时包含静态和动态文本。还可以修改在自动工具提示中包含的字段。

1. 在“标记”卡上，选择“工具提示”。工具提示是针对每个工作表指定的，可使用“编辑工具提示”对话框顶部的格式设置工具来设置其格式。
2. 使用该对话框顶部的“插入”菜单可添加动态文本，如字段值、工作表属性等。
3. 使用“编辑工具提示”对话框顶部的格式设置工具。

也有几种可选的自定义项。

#### 更改工具提示背景颜色和不透明度

您可以自定义工作表上工具提示的背景底纹和透明度，以适合您的设计或使文本更易于阅读。若要调整背景不透明度和颜色设置，请使用“编辑工具提示”对话框或格式设置窗格。

##### Tableau Desktop 版本 26.3 及更高版本：

1. 选择“格式”\>“底纹”。
2. 在“设置底纹格式”窗格中，找到“工具提示”。
3. 选择“工具提示”下拉菜单以打开调色板。
4. 从调色板中选择一种颜色，或选择“更多颜色…”以获得更多选择。
5. 拖动“不透明度”滑块或输入百分比以调整透明度。  
      
    ![工具提示格式设置对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tooltips.png)

##### Tableau Cloud 和 Server：

1. 选择“格式”\>“工作表”。
2. 展开“底纹”窗格并找到“工具提示”。
3. 选择“工具提示”（或“填充”）下拉菜单以打开调色板。
4. 从调色板中选择一种颜色，或输入自定义十六进制代码。
5. 拖动“不透明度”滑块或输入百分比以调整透明度。

##### “编辑工具提示”对话框：

1. 在“标记”卡上，选择“工具提示”，或选择“工作表”\>“工具提示”。
2. 在“编辑工具提示”对话框中，选择格式设置工具栏上的背景底纹下拉菜单（油漆桶图标）。
3. 从调色板中选择色板，或选择“更多颜色...”以获取更多选项。
4. 拖动“不透明度”滑块或输入百分比以调整透明度。  
      
    ![“编辑工具提示”对话框中的工具提示格式设置选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tooltipformat.png)

#### 动态文本值

使用该对话框顶部的“插入”下拉列表可添加动态文本，例如字段值、工作表属性等。

使用“插入”菜单上的“所有字段”选项可以添加视图中使用的所有字段名称和值。插入“所有字段”参数会随视图的更改而更新工具提示。您也可以使用“所有字段”选项来排除字段。

#### 命令按钮

选择“包括命令按钮”选项以在工具提示中显示筛选和“查看数据”选项。

例如，包括命令按钮会将“只保留”、“排除”和“查看数据”按钮添加到工具提示。这些命令按钮将在 Tableau Desktop 中提供，以及在将视图发布到 Web 时或在移动设备上查看视图时提供。取消选中“包括命令按钮”也将隐藏聚合摘要（如果选择多个标记）。

#### 按类别选择

选中“允许按类别选择”复选框，以通过选择工具提示中的离散字段来选择视图中具有相同值的标记。有关详细信息，请参见[工具提示](https://help.tableau.com/current/public/desktop/zh-cn/view_parts.htm#Tooltips)。

## 控件

从 Tableau 版本 2024.2 开始，您可以单独或一起设置控件的格式，包括图例、快速筛选器、荧光笔和参数控件。在 Tableau 版本 2024.1 及更低版本中，这些控件采用在工作表级别应用的任何格式设置。

### 显示控件

#### 图例

当您通过将标记拖到“颜色”、“形状”或“大小”卡上来对标记进行编码时，图例卡将自动显示在工作表中。

#### 筛选器

如果您没有看到筛选器控件，请将鼠标悬停在筛选器框中的字段上，展开上下文菜单，然后选择“显示筛选器”。

#### 荧光笔

打开后，荧光笔会自动显示在工作表上。

若要了解有关荧光笔的详细信息，请参见[在上下文中突出显示数据点](https://help.tableau.com/current/pro/desktop/zh-cn/actions_highlight_highlighter.htm)。

#### 参数

如果您没有看到参数控件，请将鼠标悬停在数据窗格中的参数上，展开上下文菜单，然后选择“显示参数”。

若要详细了解参数，请参见[创建参数](https://help.tableau.com/current/pro/desktop/zh-cn/parameters_create.htm)。

### 设置 Tableau Desktop 上的控件格式

1. 从控件中，通过单击框右上角的下拉箭头展开上下文菜单。  
      
    ![突出显示的控件上下文菜单路径。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/format_individualcontrol_context.png)
2. 选择“格式…”
3. 选择“此\[控件\]...”或“所有\[控件\]...”
    
      
    ![参数控件上下文菜单](/tableau/current/zh-cn/public/desktop/zh-cn/Img/format_individualcontrol_desktop.png)  
    
    如果选择“此\[控件\]...”，则所做的任何格式更新都将仅适用于所选控件。如果选择“所有\[控件\]...” ，则您更新的任何格式都将应用于所有该类型的控件，例如所有参数。
4. 在可视化项左侧的格式窗格中进行格式更改。您可以设置标题和正文文本的格式，包括字体、字体样式、文本和颜色。您还可以设置背景阴影和边框的格式。

注意：在 Tableau Desktop 上，对单个控件进行格式设置将覆盖在工作表级别应用的格式设置。如果您希望将后续的格式更改应用于所有元素，则必须首先清除在单个控件级别应用的格式。某些格式元素（例如边框）可能不会在工作表上呈现，但在添加到仪表板时会显示在可视化项上。

### 在 Tableau Cloud 和 Tableau Server 上设置控件格式

1. 从控件中，通过单击框右上角的向下箭头展开上下文菜单。
2. 选择“格式”。
    
    一个格式设置窗格将出现在可视化项的右侧。  
      
    ![在 Tableau Cloud 中设置单个控制面板的格式。选定的控件会突出显示。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/format_individualcontrol_cloud.png)
3. 默认情况下，更改仅适用于选定的控件。如果您想要设置此视图的所有类型的控件（例如所有筛选器）的格式，请选择“全部”。
4. 进行格式设置更改。您可以设置文本格式，包括字体、字体样式、文本和颜色，还可以设置背景阴影和边框的格式。您还可以选择从此窗格显示或隐藏控件的标题。

注意：在 Tableau Cloud 上，您可以访问工作表上的各个格式控件；而无法在仪表板上访问各个格式控件。

有关向工作表添加控件（包括图例、筛选器和参数控件）的详细信息，请参见[附加功能区、图例、卡和控件](https://help.tableau.com/current/pro/desktop/zh-cn/buildmanual_shelves.htm#additional-shelves-legends-cards-and-controls)。