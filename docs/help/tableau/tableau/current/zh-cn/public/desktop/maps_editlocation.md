---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a631050d7ae2ad5e7432014692105df49f691dabadf8dc00921b101c34c64c1
title: 编辑未知或不明确的位置
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/maps_editlocation.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/maps_editlocation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 818d94f2cbc8b81bec50214b61d0cf455c8fb2ffa57e77f08a8f2d6763c53c87
description: Edit unknown or ambiguous locations that Tableau does not recognize on a map.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 编辑未知或不明确的位置

有时，Tableau 会无法识别数据中的一个或多个位置名称。发生这种情况时，这些值会在地图视图右下角标记为**未知**。如果存在 Tableau 无法识别的位置或缩写，或者位置不明确并可能存在于多个地方，则可能会发生这种情况。

发生这种情况时，您可以向视图添加其他信息来定义位置，或者编辑未知位置名称以映射到已知位置。

## 向视图中添加更多字段

如果数据集包含不明确的位置（例如“Aberdeen”，该位置可能出现在多个州或国家/地区），则向视图中添加另一个地理字段（如“省/市/自治区”或“国家/地区”）来为该数据定义正确的位置。如果数据窗格中存在分层结构，Tableau 将自动使用相应级别的分层结构来解决位置不明确性。

## 在“特殊值”菜单中编辑位置

有时，可能由于拼写错误或其他问题而出现未知位置提示。发生这种情况时，您可以使用“特殊值”菜单更正数据中的未知位置或不明确位置。为此，请执行以下操作： 

1. 在视图右下角，单击特殊值指示符，其中列出了地图中未知位置的数量。这将打开“特殊值”菜单。
2. 在“特殊值”对话框中，选择“编辑位置”。
    
    ![美国地图，蓝色圆圈表示数据点，显示有关三个未确定位置的消息。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/editlocation1.png)

**注意：**如果看不到特殊值指示符，您也可以选择“地图”\>“编辑位置”

通过“编辑位置”对话框，您可以将未识别和不明确的值阐明为 Tableau 中的位置。

### 编辑不明确的位置

未识别的位置和不明确的位置可能列在“编辑位置”对话框中。

通过为数据内特定字段中的每个城市指定“国家/地区”和/或“州/省/市/自治区”，可以修复某些不明确的位置，方法是：如果数据仅跨越一个州/省/市/自治区或国家/地区，则对值进行硬编码，或者告知 Tableau 为该信息引用哪些字段。此选项位于“编辑位置”对话框的“地理角色”部分。举例来说，如果有多个不明确的城市，您可以指定“州/省/市/自治区”来修复它们。

![“编辑位置”窗口，其中“州/省/市/自治区”下拉列表已展开，显示从“无”到“来自”字段（州/省/市/自治区）的变化。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/editlocation4.png)

如果“编辑位置”菜单中的“国家/地区”或“州/省/市/自治区”选项卡中存在不明确或未知的位置，则先修复这些问题可以解决较小地理角色（例如城市）中的一些不明确位置。

### 编辑未知位置

在“编辑位置”对话框中，单击其中一个未识别的单元格以将已知位置匹配到您的未知数据。单击未识别的单元格时，将出现一个搜索框。当您开始在搜索框中键入时，Tableau 将生成可能位置的列表。从列表中选择一个位置。

![“编辑位置”窗口，其中包含用于设置地理角色的选项以及在“匹配值与位置”部分展开的城市选项下拉列表。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/editlocation2_482x412.png)

或者，您可以输入纬度和经度以手动将值映射到地图上的点位置。为此，请首先在未识别的单元格中键入内容，然后从下拉菜单中选择“输入纬度和经度”。

![无法识别的地理数据的“输入纬度和经度”对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/maps_editlocation.png)

**注意：** 输入纬度和经度时，以十进制格式输入值。例如，Addis Ababa 的纬度为 9.033140，经度为 38.750080。

### 限制列表中的位置

默认情况下，下拉菜单中会列出所有可能的位置。若要限制列表以只显示尚未与您的数据匹配的位置，请在“编辑位置”对话框的左下角选择“仅在下拉列表中显示未匹配的位置”选项。

## 另请参见：

[分配地理角色](https://help.tableau.com/current/public/desktop/zh-cn/maps_geographicroles.htm)

[Tableau 支持用于构建地图视图的位置数据](https://help.tableau.com/current/public/desktop/zh-cn/maps_data.htm)