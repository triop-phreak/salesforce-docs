---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b56e7fe39805f41eb3451382759efa7d4807d7bcfbcebee92ee8ce454661d5ac
title: 在视图中为多个度量添加轴
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/multiple_measures.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/multiple_measures.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 613a3814a1b12209b2dace54bd85f6f501fcb7a1e13b9112e79f5f03584ae427
description: Add individual, blended, or dual axes to compare multiple measures in a view.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 在视图中为多个度量添加轴

可通过多种不同方式在单个视图中比较多个度量。您可以：

- 为每个度量创建单独的轴。
- 混合两个度量以共享轴。
- 添加两个独立的轴位于同一窗格中的双轴。

在任何情况下，您都可以自定义每个轴的标记以使用多个标记类型，并添加不同详细级别。具有自定义标记的视图称为组合图。

**注意：**有关如何编辑轴的详细信息，请参见[编辑轴](https://help.tableau.com/current/public/desktop/zh-cn/formatting_editaxes.htm)。

## 为度量添加单独的轴

若要为每个度量添加单独的轴，请将度量拖到“行”和“列”功能区。

- 在“行”功能区上添加连续字段会向表的行中添加一个附加轴。
- 在“列”功能区上添加连续字段会向表的列中添加一个附加轴。

下面的示例显示每个季度的销售额和利润。“Sales”和“Profit”轴是表中的单个行，具有独立标度。

“列”功能区上的“Order Date”（订单日期）字段是离散日期维度。由于它是离散字段，因此它会创建标头，而不是轴。有关如何编辑轴的详细信息，请参见[编辑轴](https://help.tableau.com/current/public/desktop/zh-cn/formatting_editaxes.htm)。

![“行”功能区上有两个字段的可视化项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/multiple_measures1.png)

## 将多个度量的轴融合为一个轴

度量可以共享一个轴，这样，所有标记都将显示在一个区中。

若要混合多个度量，请将一个度量或轴拖放到现有轴上。

![将字段拖到可视化项上。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/addfield2.gif)

在您混合度量时，将会有一行或一列（而不是向视图中添加行或列），其中每个度量的所有值会沿一个连续轴显示。例如，下面的视图在一个共享轴上显示每个季度的销售额和利润。

![“度量值”卡上的两个度量。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/multiple_measures2.png)

**注意：** 如果将度量拖到画布上，并且只看到单标尺指示符，而不是下图所示的双标尺指示符，则 Tableau 创建了双轴，而不是混合轴。有关如何创建双轴的详细信息，请参见[使用双轴比较两个度量](#Dual)。

混合度量将使用“度量名称”和“度量值”字段，这些字段是生成的字段，其中包含数据源中的所有度量名称和所有度量值。共享轴是使用“度量值”字段创建的。“度量名称”字段将添加到“标记”卡上的“颜色”，以便为每个度量绘制一条线。最后，将对“度量名称”字段进行筛选，以便仅包括要混合的度量。

**注意：** 在比较具有相似标度和单位的度量时，混合轴最为适合。如果两个度量的标度显著不同，则趋势可能会变形。

## 使用双轴比较两个度量

可以使用双轴来比较多个度量，而双轴是两个相互层叠的独立轴。若要分析具有不同标度的两个度量，双轴十分有用。

若要添加度量以作为双轴，请将字段拖到视图右侧并在看到黑色虚线出现时放置。

您也可以在“列”或“行”功能上右键单击（在 Mac 上按住 Control 单击）度量，并选择“双轴”。

![将字段拖到可视化项上。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/addfield7.gif)

结果会是一个双轴视图，其中“Profit”（利润）轴对应于蓝色线，“Sales”（销售额）轴对应于橙色线。

最多可添加四个分层轴：两个轴位于“列”功能区上，另两个轴位于“行”功能区上。

## 同步轴以使用相同标度

为了使双轴图中的两个轴对齐以使用相同的刻度，请右键单击（在 Mac 上按住 Control 单击）辅助轴，并选择“同步轴”。这会将辅助轴的标度与主轴的标度对齐。

在此示例中，“Sales”（销售额）轴为辅助轴，“Profit”（利润）轴为主轴。

**注意：** 为了使轴同步，两个度量的数据类型必须相同。如果度量的数据类型不同，请参见以下部分。  
  
您现在可以同步不匹配的数值数据类型的双轴。例如，您可以同步一个使用整数数据类型的轴和一个使用小数数据类型的轴。

如果希望更改主轴和辅助轴，请选择“列”或“行”功能区上的辅助字段，并将其拖到功能区上主字段的前面，直至看到一个橙色三角形出现。

在此示例中，您可以在“行”功能区上选择“SUM(Sales)”字段，并将其拖到“SUM(Profit)”字段的前面。“Sales”（销售额）轴现在是主轴，“Profit”（利润）轴是辅助轴。

![正在添加到“行”功能区的字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/addfield11.png)

## 将轴与数据类型不同的度量同步

**“同步轴”**选项可确保您在双轴图中进行成比例的正确比较。但是，此选项有时可能不可用（变为灰色）。这是因为一个轴的数据类型与另一个轴不同。

**注意**：在包含双轴的图表中，从版本 2018.1 开始，您可以同步不匹配的数值数据类型的双轴。例如，您可以同步一个使用整数数据类型的轴和一个使用小数数据类型的轴。

若要解决此问题，您必须更改其中一个轴的数据类型。按照下面的示例进行操作来更改轴的数据类型。

1. 单击“新建工作表”![“新建工作表”图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/newworksheet_syncaxis.png) 图标以打开新工作表。
2. 将“Order Date”（订单日期）拖到“列”，然后单击功能区中字段上的下拉箭头，并从上下文菜单中选择“月份”。
3. 将“Sales”（销售额）拖到“行”，然后将“Quantity”（数量）拖到视图右侧，并在看到黑色虚线出现时放置以创建双轴。
    
    如果右键单击“Quantity”（数量）轴，您可以看到**“同步轴”**选项为灰色
4. 在“数据”窗格中，单击“Quantity”（数量）字段上的下拉箭头，然后在上下文菜单中选择“更改数据类型”\>“数字(小数)”。这会更改此字段的数据类型。

![下拉菜单中包含用于更改度量数据类型的选项，其中选择了数字（小数）。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/changedatatype_syncaxis.png)

6. 替换视图中的“Quantity”（数量）度量。
7. 右键单击第二个轴，然后选择**“同步轴”**。

## 自定义度量的标记

1. 选择要自定义的度量的“标记”卡。对于每个度量，“行”和“列”功能区上都有相应的“标记”卡。
    
    ![具有两个轴的两个度量的“标记”卡。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/multiple_measures5.png)
2. 为该度量选择新标记类型。
    
    ![更改多个标记卡上的标记类型。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/multiple_measures5a.gif)
    
    对标记类型、形状、大小、颜色、详细信息和其他标记属性进行的任何更改都将应用于所选度量。
    
    例如，在下面的视图中，“Sales”（销售额）标记卡处于活动状态。标记类型已更改为“条形图”，在将“Product Type”（产品类型）放在“Sales”（销售额）标记卡的“颜色”上时，编码和详细级别仅应用于“Sales”（销售额）标记。“预算销售额”标记不按“Product Type”（产品类型）进行细分。
    
    ![显示各种咖啡和茶产品的销售额和预算销售额的条形图和折线图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/multiple_measures7.png)

### 提示

- 在“标记”卡中选择字段以仅修改其属性。
- 选择“全部”标记卡可同时为所有度量修改属性。
- 若要更改视图中字段标记的顺序，请右键单击其轴，然后选择“**将标记前移**”。

## 创建组合图（为度量分配不同的标记类型）

在视图中使用多个度量时，可以为每个不同度量自定义标记类型。由于每个度量可具有自定义标记，因此您也可以为每个度量自定义详细级别、大小、形状和颜色编码。

![“行”功能区上的两个度量。一个是销售额总和，另一个是利润总和。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/multiple_measures4.png)

例如，您可以创建在双轴中使用两个度量的视图。一个度量使用折线标记显示“Profit”（利润），另一个度量使用条形标记显示“Sales”（销售额）。您也可以选择以单个轴或混合轴的方式显示度量。

创建像本例这样的组合图

1. 连接到示例 - 超市数据源。
2. 将“Order Date”（订单日期）度量拖到“列”功能区，然后单击“Order Date”（订单日期），将“年”更改为“月”。
    
    ![选择“Order Date”（订单日期）胶囊并展开菜单将年份更改为月份。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/combochart_1.gif)
3. 将“Sales”（销售额）度量拖到“行”功能区。
    
    ![将销售总额拖放到“行”功能区上。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/combochart_2.gif)
4. 将“Profit”利润度量拖到视图右侧，并在看到黑色虚线出现时放置。
    
    ![将“Profit”利润度量拖到视图右侧，并在看到黑色虚线出现时放置。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/combochart_3.gif)
5. 单击“Sales”（销售额）卡。将“Sales”（销售额）标记类型更改为“条形”。
    
    ![将“Sales”（销售额）标记类型更改为“条形”。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/combochart_4.gif)
    
    **可选**：若要调整用于“Sales”（销售额）和“Profit”（利润）标记的颜色，请执行以下操作：
    
    1. 单击**“全部”**卡，单击“颜色”，然后单击“编辑颜色”。
    2. 单击“Profit”（利润）数据项，然后在调色板中单击其他颜色。单击“Sales”（销售额）数据项，然后在调色板中单击其他颜色。
    3. 单击“应用”，然后单击“确定”。