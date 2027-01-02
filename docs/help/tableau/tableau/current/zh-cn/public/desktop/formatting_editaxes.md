---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5e7bcc718a6fad1677d1c4a4e1581ff6d57231e62283eab673dab4d31420bd9
title: 编辑轴
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/formatting_editaxes.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/formatting_editaxes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a62247a88526a4871c041c3a03411c3221d42c29e8dc801da14c3984d9b0963
description: Edit axis range, scale, and appearance for continuous fields in a view.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 编辑轴

在向“列”或“行”功能区添加连续字段（背景为绿色的字段）时，该字段会向视图添加一个轴。轴可显示位于一个值范围内的数据点。对于每个轴，您可以指定范围、标度和刻度线属性。

双击轴以打开“**编辑轴**”对话框，并更改轴配置和格式设置。如果无法编辑轴，请参见[为何我无法编辑轴？](#Why)

![设置轴格式。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_editaxes_img_102.png)

_在本例中，“行”功能区上的“Profit”（利润）字段（一个连续度量）将创建垂直轴，“列”功能区上的“Order Date”（订单日期）字段（一个连续日期维度）将创建水平轴。_

**注意：**有关设置标题和字段标签的格式的详细信息，请参见[在工作表级别设置格式](https://help.tableau.com/current/public/desktop/zh-cn/formatting_worksheet.htm)和[设置字段和字段标签的格式](https://help.tableau.com/current/public/desktop/zh-cn/formatting_specific_fields.htm)。有关连续和离散字段的详细信息，请参见[维度和度量（蓝色和绿色）](https://help.tableau.com/current/public/desktop/zh-cn/datafields_typesandroles.htm)。

## 编辑轴范围

若要编辑轴范围，请双击要编辑的轴。

![折线图显示了一段时间内的利润，其中上下文菜单突出显示了“编辑轴”选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/axes5.png)

**注意**：在 Tableau Desktop 中，您也可以右键单击（在 Mac 上按住 Control 单击）轴，然后选择“编辑轴”。在 Web 制作过程中，您可以单击轴上的箭头按钮，然后选择“编辑轴”。

当您选择轴时，与轴关联的标记未被选定，因此您可以编辑轴和设置轴格式而不修改标记。

**若要选择与轴关联的标记**，请右键单击轴并选择“**选择标记**”。您也可以单独选择每个标记。有关详细信息，请参见[选择标记](https://help.tableau.com/current/public/desktop/zh-cn/inspectdata_pan_zoom.htm#Select)。

## 为何我无法编辑轴？

如果您无法编辑轴，则它很有可能是标题，而不是轴。

- “行”和“列”功能区上的连续字段（绿色背景）会在视图中创建轴。当您右键单击轴时，您将看到此菜单：
    
    ![折线图显示了三个关键细分市场（消费者、企业和家庭办公室）随时间变化的销售趋势。上下文菜单显示显示或隐藏标题的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/axes_headers_continuous.png)
- “行”和“列”功能区上的离散字段（蓝色背景）会创建标题，而不是轴。当您右键单击标题时，您将看到此菜单：
    
    ![折线图显示了三个关键细分市场（消费者、企业和家庭办公室）随时间变化的销售趋势。上下文菜单显示显示或隐藏标题的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/axes_headers_discrete.png)

可通过右键单击标题并选择“设置格式”来编辑标题的格式设置。

有关设置标题和字段标签的格式的更多详细信息，请参见[在工作表级别设置格式](https://help.tableau.com/current/public/desktop/zh-cn/formatting_worksheet.htm)和[设置字段和字段标签的格式](https://help.tableau.com/current/public/desktop/zh-cn/formatting_specific_fields.htm)。有关连续和离散字段的详细信息，请参见[维度和度量（蓝色和绿色）](https://help.tableau.com/current/public/desktop/zh-cn/datafields_typesandroles.htm)。

## 隐藏并重新显示轴和标题

如果在视图中隐藏了轴或标题，您可以通过其在视图中的相关字段再次显示它。

若要隐藏轴，请执行以下操作

在视图中右键单击（在 Mac 上按住 Control 单击）轴，然后清除“显示标题”选项旁边的复选标记。

**若要显示以前隐藏的轴，请执行以下操作**

在视图中右键单击（在 Mac 上按住 Control 单击）与要显示的轴关联的连续字段，单击其下拉菜单，然后单击“显示标题”。

![隐藏和显示标题。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/hide_reshow_axis.gif)

有关相关详细信息，请参见[视图的部件](https://help.tableau.com/current/public/desktop/zh-cn/view_parts.htm)中的[轴](https://help.tableau.com/current/public/desktop/zh-cn/view_parts.htm#Axes)。

**若要隐藏标题，请执行以下操作**

在视图中右键单击（在 Mac 上按住 Control 单击）标题，然后清除“显示标题”选项旁边的复选标记。

**若要显示以前隐藏的标题，请执行以下操作**

在视图中右键单击（在 Mac 上按住 Control 单击）与要显示的标题关联的离散字段，单击其下拉菜单，然后单击“显示标题”。

![隐藏和显示标题。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/hide_reshow_header.gif)

有关相关详细信息，请参见[视图的部件](https://help.tableau.com/current/public/desktop/zh-cn/view_parts.htm)中的[标题](https://help.tableau.com/current/public/desktop/zh-cn/view_parts.htm#Headers)。

有关连续和离散字段的详细信息，请参见[维度和度量（蓝色和绿色）](https://help.tableau.com/current/public/desktop/zh-cn/datafields_typesandroles.htm)。

## 更改轴范围

您可对轴范围进行限制，以便重点关注视图中的某些数据点。

例如，假设您的视图显示过去四年的销售额。自动轴可能会显示从 0 到 750,000 美元的范围。如果销售额从不低于 470,000 美元，您可以将轴范围调整为从 470,000 美元开始，并重点关注数据点实际所在的位置。

**更改轴范围：**

1. 双击要编辑的轴。您也可以右键单击（在 Mac 上按住 Control 单击）轴，然后选择“编辑轴”。
2. 在“编辑轴”对话框中，选择以下选项之一：
    
    - 自动。根据视图中使用的数据自动确定轴范围。
    - 所有行或列使用统一轴范围。针对视图中的所有窗格将轴范围统一设置为最大数据范围。
    - 每行或每列使用独立轴范围。独立设置轴范围。视图中每个窗格的轴范围均不相同，具体情况取决于每个窗格中的数据范围。
    - 固定。将轴的起点和/或终点设置为具体值。您可以同时固定轴的两端，或只固定一端。如果同时固定轴的两端，则轴范围由您指定的值确定。如果只固定轴的一端，则必须将轴的另一端设置为自动、统一或独立。
3. 您也可以指定是否包含零。如果清除了“包括零”复选框，则轴范围将进行调整，以便仅显示数据中的值范围。
4. 单击“确定”。
    
    ![带有范围选项的“编辑轴”对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_editaxes_img_201.png)

## 将轴标度更改为倒序或对数

轴标度选项包括“倒序”和“对数”。

如果选择“对数”，您可以随后指定“正值”或“对称”。“对数”显示在对数标度轴上包含正值、0 或负值的数据，最适合于在对数标度上呈现很大的负值以及很大的正值（或两值）。若要了解相关详细信息，请参见[关于对称对数轴转换](#Transform)。

**更改轴的标度：**

1. 双击要编辑的轴。您也可以右键单击（在 Mac 上按住 Control 单击）轴，然后选择“编辑轴”。
2. 在“编辑轴”对话框中的“常规”选项卡上，为轴标度选择“倒序”或“对数”。
    
    用于选择“对称”或“正值”的选项仅在轴范围超出闭区间 \[-10, 10\] 时才可用。
    
    **对数**：为对数标度选择“正值”或“对称”。“对称”选项显示在对数标度轴上包含正值、0 和负值的数据。默认情况下，将以 10 的幂次来绘制刻度线，但您可以指定大于 1 的任何底数。
    
    ![散点图说明了销售额和利润之间的相关性，并附有“编辑轴”对话框，其中突出显示了“比例”选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/editaxis_symlog.png)
3. 单击“刻度线”选项卡，并选择以下选项之一：
    
    - 自动 — 用 10 的幂次绘制主要刻度线。
    - 固定 — 用指定指数绘制主要刻度线。在“幂次”文本框中键入数字。
    - 无 — 不显示主要刻度线。
4. 完成后，单击“确定”。

还可以通过在“编辑轴”对话框的“常规”选项卡上的“标度”区域中选择“反向”将轴反向。

### 关于对称对数轴转换

对称对数轴会对轴应用面积双曲正弦转换：

`asinh(x) = ln(x + √(x^2 +1))`

对于大值 (|x| >> 1)，

`asinh(x)~ln(x), x > 0`

`asinh(x)~-ln(x), x < 0`

因为为所有实数值（特别是负数）定义了 _asinh_，所以此转换允许您在对数标度上呈现很大的负值以及正值（或两者）。

但是，尽管对数轴可用于呈现非常小值的标度，但对称对数轴不能用于呈现非常小值的标度。

对于小值 (|x| < 1)，

`asinh(x) ≈ x`

为小值使用对称对数轴标度的效果类似于使用线性标度（即正常的定量轴）。

## 更改轴的外观

每个轴都具有一个基于视图中的字段自动生成的标题。可以使用“编辑轴”对话框来指定自定义轴标题并添加副标题。您还可以指定轴的标度，例如，是否使用对数标度或者是否将轴反转。

**更改轴的外观：**

1. 右键单击（在 Mac 上按住 Control 单击）要编辑的轴，并选择“编辑轴”。
2. 在“编辑轴”对话框中，在“标题”文本框中键入一个新标题。
    
    ![“编辑轴”对话框，其中突出显示了用于编辑轴标题的设置。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/axis_appearance1.png)
3. 若要添加自定义副标题，请清除“自动”复选框。
4. 若要更改轴的标度，请选择以下选项之一：
    
    - 倒序 - 选择此选项可将轴上值的顺序反转。
    - 对数 - 选择此选项可在轴上使用对数标度。
        
        ![“编辑轴”对话框，其中突出显示了用于编辑轴刻度（反向和对数）的设置。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/axis_appearance3.png)
5. 单击“确定”。

## 为刻度线设置格式

您可以指定沿轴显示刻度线的频率。Tableau 允许您同时修改主要刻度线和次要刻度线。主要刻度线附带有单位标签，而次要刻度线仅表示主要刻度线之间的较小增量。您可以选择使用自动或固定刻度线或都不使用。

**为刻度线设置格式：**

1. 右键单击（在 Mac 上按住 Control 单击）要编辑的轴，并选择“编辑轴”。
2. 在“编辑轴”对话框中，选择“刻度线”选项卡。
3. 对于“主要刻度线”和“次要刻度线”，可选择以下选项之一：
    
    - 自动 — 选择此选项可基于视图中的数据自动显示刻度线。
    - 固定 — 选择此选项可指定显示刻度线的频率并指定开始值。
    - 无 — 选择此选项可完全隐藏刻度线。
4. 单击“确定”。
    
    ![带有范围选项的“编辑轴”对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_editaxes_img_301.png)

## 示例：使用不同轴范围（统一、独立、固定）

在此示例中，将使用相同数据构成三个视图。但是，每个视图将使用不同的轴范围格式。这些视图使用**“Sample - Superstore”**数据源显示四年中三个产品类别的聚合总销售额。

[使用统一轴范围构建视图](#UniformAxis)

[使用独立轴范围构建视图](#IndiependentAxis)

[使用固定轴范围构建视图](#FixedAxis)

### 使用统一轴范围构建视图

统一轴范围意味着向视图中的每行或每列应用同一范围。该范围是基于基础数据值自动生成的。

1. 将“Order Date”（订单日期）维度放在“列”功能区上，并将**“Category”（类别）**维度放在“行”功能区上。
2. 将“Sales”（销售额）度量放在“行”功能区上。
    
    此时会将该度量自动聚合为总和，并向视图中添加一个轴。默认情况下，视图使用统一轴范围。请注意，每个产品类别的轴范围相同，均为 0 至 250,000。
    
    ![描绘轴在统一范围内的视图的图形。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/format_range1.png)

### 使用独立轴范围构建视图

使用独立轴范围时，每行或每列将具有自己的基于基础数据值的轴范围。

1. 在视图中右键单击（在 Mac 上按住 Control 单击）“SUM(Sales)”轴，并选择“编辑轴”。
    
    ![“显示参数”选项处于选中状态的标题上下文菜单。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/format_range5.png)
2. 在“编辑轴”对话框中，选择“每行或每列使用独立轴范围”。
    
    ![编辑轴范围选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/format_range6.png)
3. 单击“X”关闭包含当前设置的对话框。
    
    现在，每个产品类别的轴范围均相互独立。“Technology”（技术） 和“Office Supplies”（办公用品）类别的范围仍为 0 到 250,000，但“Furniture”（家具）类别的范围为 0 至 200,000 多一点。
    
    ![描绘轴位于独立范围内的视图的图形。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/format_range2.png)

### 使用固定轴范围构建视图

您可以固定轴的一端或两端，以便自定义可在视图中看到的数据量。

第一个示例显示如何同时固定轴的两端。第二个示例显示如何只固定轴的一端，然后为视图中的所有窗格定义轴范围。

**固定轴的两端：**

1. 在视图中右键单击（在 Mac 上按住 Control 单击）“SUM(Sales)”轴，并选择“编辑轴”。
2. 在“编辑轴”对话框中，选择“固定”，然后通过在文本框中键入相应内容或彼此相对拖动滑块来定义“开始”和“结束”值。对于此示例，请为“开始”键入 **0**，并为“结束”键入 **200,000**。
    
    ![描绘度量的“设置字段格式”对话框的图形。“轴范围”选项卡处于选中状态，因此您可以定义固定（自定义）轴范围。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/format_range3.png)
3. 单击“X”关闭包含当前设置的对话框。
    
    类别现在将仅显示销售额中最高 $200,000 的值。这些轴标有图钉符号 ![轴锁定图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/axes_lock.png)，表示您已限制轴范围，有些数据可能无法显示。
    
    ![描绘轴在固定（自定义）轴范围内的视图的图形。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/format_range4.png)

**固定轴的一端**：

1. 在视图中右键单击（在 Mac 上按住 Control 单击）“SUM(Sales)”轴，并选择“编辑轴”。
2. 在“编辑轴”对话框中，选择“固定”，单击“固定结束日期”下拉菜单，然后选择“独立”。

![编辑轴范围选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/format_range7.png)

4. 单击“X”关闭包含当前设置的对话框。
    
    请注意，各个类别现在的轴范围略有不同。例如，“Office Supplies”（办公用品）的轴范围为 0 到 250,000 美元，而“Furniture”（家具）的轴范围仅为 0 到 200,000 美元。
    
    ![显示随时间推移按类别划分的销售额的折线图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/format_range8.png)
    
    有关自动、统一和独立轴范围的不同之处的详细信息，请参见[编辑轴](#AxisRange)。