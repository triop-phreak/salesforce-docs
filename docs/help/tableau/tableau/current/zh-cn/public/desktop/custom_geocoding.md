---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8f005b7e46fd555012d08b9ea346fa272ace6a12dfdf52900e9a6fd096654c1
title: 无法识别地图位置
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/custom_geocoding.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/custom_geocoding.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d382700f6cd0f11fdf188978da593abdb56729b23a6ee29a52f3634a6dd62b6b
description: Geocode locations Tableau doesn't recognize by importing custom latitude and longitude data.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# Tableau 无法识别和在地图上绘制的地理编码位置

如果有 Tableau 无法映射的位置，例如街道地址，则可以对这些位置进行自定义地理编码。自定义地理编码意味着您为您的位置分配纬度和经度坐标，使 Tableau 能够准确绘制它们。它还允许创建在 Tableau 中创建地图视图时可以使用的自定义地理角色。

例如，如果您的数据包含国家/地区、州/省/市/自治区和街道地址数据，则 Tableau Desktop 会按国家/地区和省/市/自治区级别对数据进行地理编码，但它将无法识别街道地址数据。在这种情况下，您可以为街道地址数据创建一个自定义地理角色，以便可以在 Tableau 中的地图视图上绘制该数据。

按照以下步骤操作来了解如何自定义数据地理编码。

**开始之前**：自定义您的数据地理编码可能很棘手。我们建议您查阅[分配地理角色](https://help.tableau.com/current/public/desktop/zh-cn/maps_geographicroles.htm)主题，以在开始之前了解更多关于 Tableau 可识别的地理角色和数据类型的信息。

## 步骤 1：创建包含位置数据的 CSV 文件

自定义数据地理编码的第一步是创建要导入到 Tableau 中的 CSV 文件。根据您是要[扩展现有的地理分层结构](#ExtendRole)、[添加新地理角色](#AddRole)还是要向 Tableau [添加新的分层结构](#AddHierarchy)，此文件的内容会有所不同。

但是，以下两点适用于所有自定义地理编码文件：

- .csv 文件必须包含“Latitude”和“Longitude”列。
- Latitude 和 Longitude 值必须是实数。在指定这两个值时，确保包含至少一个小数位。

#### 扩展现有角色

Tableau 中的内置地理角色包含一些分层结构，您可以将它们扩展以包含与数据相关的位置。例如，“Country > State/Province”的现有分层结构可能不包含数据中的所有州/省/市/自治区。可以扩展此级别以包含缺少的省/市/自治区。

此地理编码类型的导入文件应包含在分层结构中位于您扩展的级别上面的每个级别。例如，如果要扩展（将数据添加至）“州/省/市/自治区”地理角色，则现有的“State/Province”分层结构会具有对应于 Country 和 State/Province 以及 Latitude 和 Longitude 的列。

![提供英格兰、苏格兰、威尔士和北爱尔兰的经纬度坐标的表格。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/extending_1.0.png)

在导入文件中，列的名称定义了地理角色。在扩展现有角色时，列名称必须与您扩展的分层结构中的现有地理角色匹配。这将确保新的位置添加到正确的角色和分层结构中。

有关如何在导入文件中组织分层结构的信息，请参见下表。

<table style="margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">内置的分层结构</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">要包含在 .csv 文件中的列（顺序为从左到右）</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Country (Name)</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name), State/Province</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Country (Name)</p><p>州/省/市/自治区</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name), State/Province, City</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Country (Name)</p><p>州/省/市/自治区</p><p>City</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name), State/Province, County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Country (Name)</p><p>州/省/市/自治区</p><p>County</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name), ZIP Code/Postcode</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Country (Name)</p><p>邮政编码</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name), Area Code</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Country (Name)</p><p>Area Code</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Country (Name), CBSA</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Country (Name)</p><p>CBSA</p><p>Latitude</p><p>Longitude</p></td></tr></tbody></table>

除了包含“Country (Name)”列之外，还可以根据需要包含以下列：“Country 2 char (ISO 3166-1)”、“Country 3 char (ISO 3166-1)”和“Country (FIPS 10)”。如果包含这些列，则它们应以任意顺序刚好位于“Country (Name)”列的右侧。

**注意：** 分层结构中的最高级别为“Country”，不能将其扩展以包含更高级别（如“Continent”等）。

#### 添加新角色

若要将新的地理角色添加到 Tableau 内的现有地理分层结构中，请设置导入文件的格式，以包含这些新角色及其父角色。

在将新角色添加到现有的分层结构中时，这些角色的导入文件必须包含对应于现有分层结构中的每个级别的列。有关要包含在每个地理分层结构中的列的详细信息，请参见“扩展现有角色”部分中的[内置的分层结构表](#BuiltIn)。

下表是包含北美陨石坑位置的导入文件的一个示例。导入以下文件会将地理角色“Crater Name”添加到现有的“Country (Name), State”分层结构中。请注意，对应于国家/地区的列名称与现有“Country (Name)”地理角色匹配。

![一张表格，列出了 10 个陨石坑的名称、它们所在的美国州或加拿大省份、经纬度坐标以及国家/地区。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/add_new_roles.png)

创建了导入文件之后，将此文件另存为逗号分隔 (.csv) 文件（如果在 Mac 计算机上则另存为 Windows 逗号分隔文件），并保存在计算机上的文件夹中。

## 步骤 2：将自定义地理编码文件导入 Tableau Desktop 中

在创建了含有自定义地理编码的 .csv 文件之后，可以将该文件导入 Tableau 中。

1. 打开 Tableau Desktop 并导航到新的或现有的工作表。
2. 选择“地图”\>“地理编码”\>“导入自定义地理编码”。
3. 在“导入自定义地理编码”对话框中，单击文本字段右侧的按钮，以浏览到保存了导入文件的文件夹。此文件夹中的所有文件均将导入 Tableau 中。

![“导入自定义地理编码”对话框，包含用于从计算机导入文件的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/maps_geocoding6.png)

5. 单击“导入”。

自定义地理编码数据将导入到工作簿中，并且新地理角色变为可用。

#### Tableau 在哪里存储我的自定义地理编码数据？

在导入自定义地理编码时，数据存储在 Tableau 存储库内的“本地数据”文件夹中。若要导入自定义地理编码，Tableau 存储库必须位于本地硬盘上。自定义地理编码之后可用于所有工作簿。

将自定义地理编码文件保存在本地计算机上的一个单独文件夹中。如果有多组不同的自定义地理编码文件，则将每组文件保存在各自的文件夹名称下。

可以通过单击“地图”\>“地理编码”\>“移除自定义地理编码”来移除 Tableau 存储库中存储的自定义地理编码。此操作不会从打包工作簿中移除地理编码，而是从我的 Tableau 存储库内的“本地数据”文件夹中移除它。

#### 保存工作簿时我的自定义地理编码数据会发生什么情况？

在将工作簿保存为打包工作簿时，自定义地理编码数据会随工作簿一起打包。在打开打包工作簿时，可以将该工作簿中的自定义地理编码导入您自己的 Tableau 存储库中。

**注意：** 导入新的自定义地理编码文件将会替换以前导入 Tableau 中的任何自定义地理角色。

## 步骤 3：为字段分配地理角色

将自定义地理编码导入您的工作簿后，自定义地理角色会变为可用。下一步是将这些地理角色分配给您的数据源中的字段。

例如，如果决定添加一个新的地理角色，以列出北美陨石坑的纬度和经度坐标，则可以将该地理角色分配给数据源中列出北美陨石坑名称的字段，因此在用该字段创建地图视图时，会在地图视图上的正确位置绘制陨石坑。

若要将自定义地理角色分配给字段，请在“数据”窗格中单击该字段旁边的数据类型图标，并选择**“地理角色”**。下一步，从列表中选择一个自定义的地理角色。

![带有两个上下文菜单的表格；第一个菜单标记为“Geographic Role”（地理角色），并选择了“None”（无）选项；第二个菜单标记为“Crater Name”（陨石坑名称），选项包括“None”（无）、“Airport”（机场）和“Area Code (U.S.)”（区号（美国））。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/add_new_roles2.png)

现在，您准备开始用自定义的地理角色构建地图视图。有关构建地图视图的详细信息，请参见[Tableau 中的地图概念](https://help.tableau.com/current/public/desktop/zh-cn/maps_build.htm)。

## 另请参见

[数据混合与自定义地理编码](https://help.tableau.com/current/public/desktop/zh-cn/maps_customgeocode_datablend.htm)

[混合地理数据](https://help.tableau.com/current/public/desktop/zh-cn/maps_customgeocode_ex_datablend.htm)