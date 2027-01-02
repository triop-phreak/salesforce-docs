---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35d0347726f8ab1a7cc163dde842771053938721eb38e82447c27e746e5861a7
title: 在地图上创建领地
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/maps_custom_territories.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/maps_custom_territories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cff8c78f8b860d1f266396e959da8c4bbac9b699b6beae95ee503e9f1106ba1c
description: Create custom territories on a map by grouping locations or geographic fields.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 在地图上创建领地

在地图视图上分析数据时，您可能希望将_现有位置_分组在一起来创建您自己的领地或地区，例如组织的销售领地。

在 Tableau 中，可通过若干方式来创建领地：

- [选项 1：在地图上选择位置并对其进行分组](#OnMap)
- [选项 2：依据地理区域字段创建领地](#group)
- [选项 3：使用另一个地理字段对领地字段进行地理编码](#table)

## 选项 1：在地图上选择位置并对其进行分组

如果已创建了地图视图，您可以在地图上选择和分组位置（标记）来创建领地。

例如，以下地图视图按有销售额的公司在澳大利亚的邮政编码来显示总销售额。

![澳大利亚地图，显示了按邮政编码划分的某家在全国范围内有销售业务的公司的总销售额。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/maps_custom_territories1.png)

您想到的第一件事可能是：邮政编码太多了！事实上，此地图视图上有一个标记，表示澳大利亚的每一个 4 位数邮政编码，而其中的每个标记都有销售额的 SUM 聚合。如果在查找澳大利亚每个邮政编码的销售额信息，则此视图正适合于您！

但是，您有时可能不想分析地图视图中每个单独的位置。相反，您可能有自己要作为整体分析的区域、地区或领地。例如，可能贵组织将澳大利亚划分为五个不同的销售额领地，并且您想要分析其中每个领地的总销售额。

在这种情况下，因为您已经创建了地图视图，所以可以在地图上直接选择位置，并对其进行分组来创建自己的领地。执行下面的步骤以了解如何操作。

### 步骤 1：在地图上选择位置并按领地进行分组

在地图视图上，选择要分组为自己的领地的位置（标记）。有关如何选择标记的详细信息，请参见[选择标记](https://help.tableau.com/current/public/desktop/zh-cn/inspectdata_pan_zoom.htm#Select)。

### 步骤 2：创建第一个组（您的第一个领地）

在视图中选择标记或将光标悬停在所选项上时，将出现工具提示。在该工具提示上，单击组图标，然后选择想要作为位置分组依据的详细级别。

![澳大利亚地图，其中从工具提示中选择了“Post Code”（邮政编码）和“Country level of detail”（国家/地区详细程度）选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/maps_custom_territories3.png)

“数据”窗格中将添加一个新的组字段，旁边带有组图标。若要随时更改组中的位置，请在“数据”窗格中右键单击组字段，并选择“编辑组”。

![“数据”窗格的“维度”部分，其中包含“Post Code & Country”（邮政编码和国家/地区）组维度。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/maps_custom_territories4.png)

该新字段还会添加到“标记”卡上的“颜色”。

![带有“Post Code & Country”（邮政编码和国家/地区）维度的“标记”卡的“颜色”部分。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/maps_custom_territories5.png)

请注意，您选择的标记现在全部颜色相同。

### 步骤 3：继续分组数据以添加领地

重复步骤 1 和 2 以创建其他领地。将添加每个领地作为您在步骤 2 中创建的组字段内的一个组。您可以根据需要创建任意多个领地。

### 步骤 4：向视图中添加组字段

从“数据”窗格中，将新创建的组字段拖到“标记”卡上的“详细信息”。接着，若要将每个领地显示为单一标记，您还必须从视图中移除相关地理区域字段。

举例来说，如果您在**邮政编码、国家/地区**级别对邮政编码进行分组，则必须从视图中移除**“Post Code”（邮政编码）**和**“Country”（国家/地区）**字段。

在下图中，请注意**“Post Code”（邮政编码）**和**“Country”（国家/地区）**字段不再位于**“标记”**卡的**“详细信息”**上，因为**“Post Coded & Country (group)”（邮政编码和国家/地区 (组)）**字段已替换了这些字段。

此示例中的“Post Code & Country (group)”（邮政编码和国家/地区 (组)）字段内有五个组，因此地图上显示五个领地。将在领地级别计算聚合（例如 SUM (Sales)），而不会为领地内的每个位置单独计算。

您现在可以按颜色查看每个领地的“SUM (Sales)”。领地 5 的销售额最高。

![澳大利亚地图中六个地区内显示的组邮政编码和国家/地区字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/maps_custom_territories6.png)

## 选项 2：依据地理区域字段创建领地

您也可以通过在“数据”窗格中创建组来创建领地。

1. 在“数据”窗格中，右键单击地理区域字段（例如“City”（城市）或“State”（州/省/市/自治区）），并选择“创建”\>“组”。
2. 在“创建组”对话框中，选择要包括在您的第一个领地中的位置，并单击“组”。您创建的每个组表示一个领地。
3. 重复步骤 2，直至您创建了所有领地，然后单击“确定”。
    
    “数据”窗格中将添加新的组字段。
4. 从“数据”窗格中，将新创建的组字段拖到“标记”卡上的“详细信息”。
    
    您也可以将字段拖到“标记”卡上的“颜色”或“标签”来帮助区分每个领地。

### 更改领地组中的位置

如果要随时更改领地组中的位置，请在“数据”窗格中右键单击组字段，并选择“编辑组”。

## 选项 3：使用另一个地理字段对领地字段进行地理编码

如果您的数据源已包含自定义领地字段，您可以使用数据源中的现有地理区域字段快速对其进行地理编码，使其成为 Tableau 中的地图。

例如，以下数据源包含称为**“Zone geographique”**的地理区域的自定义领地字段。它包含**“North”（北部）**、**“Central”（中部）**和**“South”（南部）**三个值。

如果您使此字段单独进入 Tableau ，则 Tableau 无法将其识别为地理数据。

然而，此数据源也包含 Tableau _可_识别的三个地理区域字段：**国家/地区**、**区域**和**城市**。

此数据源中的每一行都包含国家/地区、区域、城市和地理区域的值。因此，每个位置都分配了一个自定义领地字段中的值。

![Tableau 中的表格，包含国家、地区、城市和自定义地理编码领地字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/maps_custom_territories10.png)

由于工作表包含 Tableau 可识别的位置的其他地理区域字段附带“Zone geographique”字段，所以您可以在其中一个字段的详细级别对其进行地理编码。

按照以下步骤进行操作，使用另一个地理区域字段对领地字段进行地理编码：

### 步骤 1：为领地字段分配地理角色

在数据源页面上，单击自定义领地字段的数据类型图标，并选择“地理角色”\>“创建自”，然后选择详细级别以聚合该字段。

![数据表上方突出显示的数据类型图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/maps_custom_territories9.png)

您看到的选项基于数据源中可用的地理字段。在视图中选择所需的聚合级别。如果不确定它们是否将影响您的视图，请尝试若干不同的详细级别。您始终可以撤消并重试。

将地理角色分配给领地字段后，会将其添加到位置分层结构中其各自位置。转到任何工作表时，您可以在“数据”窗格中看到它。

![数据窗格的位置部分，显示地理维度的位置分层结构。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/maps_custom_territories8.png)

**注意：**您也可以单击“数据”窗格中字段旁边的数据类型图标，以使用上述过程对领地字段进行地理编码。

### 步骤 2：向视图中添加领地字段

创建地图视图，并将新进行地理编码的领地字段添加到“标记”卡。您可以将其放在“详细信息”、“颜色”、“标签”或“工具提示”上。请注意，“详细信息”上的字段确定视图中的聚合级别。

自定义领地字段的作用类似于其他地理字段。

在以下示例中，自定义领地字段（“Zone geographique”）位于“标记”卡的“详细信息”和“颜色”上。将显示每个领地的平均利润（因为最低详细级别是领地字段）。

如果将另一个地理区域字段添加到“标记”卡上的“详细信息”，例如国家/地区字段 (Pays)，则聚合级别将更新以显示该详细级别的信息。

![添加了领地字段的视图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/maps_custom_territories7.png)

### 混合自定义领地数据

如果您的数据源不包含领地字段，则您可以将领地字段与数据源中的其他地理字段进行混合。有关详细信息，请参见[混合地理数据](https://help.tableau.com/current/public/desktop/zh-cn/maps_customgeocode_ex_datablend.htm)。将自定义领地字段与另一个字段混合后，请按照[步骤 1：为自定义领地字段分配地理角色](#step1)中的过程进行操作，对您的领地字段进行地理编码。