---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7276be7fe3899bf6ba456e2c25d924278a3b827e2446d9beac1bdaecda556d9
title: 将筛选器应用于多个工作表
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/filtering_global.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/filtering_global.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28ef4dd99dbc82bdd6a40232fbf65734055e2915a8310c6748e9c17cc7f135ea
description: Apply filters to multiple worksheets that use the same or related data sources.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 将筛选器应用于多个工作表

在向工作表添加筛选器时，默认情况下，该筛选器将应用于当前工作表。但是，有时您可能要将筛选器应用于工作簿中的其他工作表。

您可以选择要应用筛选器的特定工作表，或对使用相同数据源或相关数据源的所有工作表全局应用筛选器。例如，您可能有一个仅包含特定地区或相关产品的筛选器。您只需创建筛选器一次，然后将其应用于多个工作表，而无需每次创建新工作表时都添加此筛选器。

有关全局筛选器的示例，请参见 [Ryan Sleeper 的](https://www.ryansleeper.com/tableau-tips/) 网站上的[“全局筛选器”选项卡](https://www.ryansleeper.com/dashboard-element-4-the-global-filters-tab/)，以及 [Interworks 博客](https://interworks.com/blog/)上的[仪表板设计：添加交互功能](https://interworks.com/blog/rcurtis/2017/05/22/tableau-deep-dive-dashboard-design-adding-interactivity/)。

## 将筛选器应用于使用相关主数据源的所有工作表

此选项将筛选器应用于使用相关数据源作为其主数据源的所有工作表。

**注意：** 若要在 Web 制作中将筛选器应用于使用相关主数据源的工作表，则必须在 Tableau Desktop 中设置数据源之间的关系，然后发布到 Web 。  
  
有关详细信息，请参见[跨多个数据源筛选数据](https://help.tableau.com/current/public/desktop/zh-cn/filter_across_datasources.htm)。

将筛选器应用于使用相关主数据源的所有工作表：

- 在“筛选器”功能区上，右键单击字段，并选择“应用于工作表”\>“使用相关数据源的所有项”。

使用此选项的筛选器将在整个工作簿中全局应用。

应用于所有相关数据源的筛选器由一个图标标记。将对任何现有工作表以及您所创建的使用相关数据源的任何新工作表自动创建该筛选器。

对该筛选器所做的任何更改都会影响所有这些工作表。

## 将筛选器应用于使用当前主数据源的所有工作表

此选项将筛选器应用于使用当前工作表的主数据源作为其主数据源的所有工作表。

将筛选器应用于使用当前主数据源的所有工作表：

- 在“筛选器”功能区上，右键单击字段，并选择“应用于工作表”\>“使用此数据源的所有项”。

使用此选项的筛选器将在整个工作簿中全局应用。

应用于所有工作表的筛选器将由一个数据源图标 ![数据源图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/shared_filters2.png) 来标记。将对您将字段拖动到视图后创建的所有新工作表自动创建该筛选器。

对该筛选器所做的任何更改都会影响所有这些工作表。

**注意**：如果在视图中混合使用多个数据源，则“使用此数据源的所有项”会将筛选器添加到使用当前工作表中的相同主数据源的所有工作表。  应用了筛选器的工作表不基于筛选器字段的数据源。

## 应用筛选器以选择工作表

此选项会打开一个对话框，您可在其中从使用相同数据源或相关数据源的工作表列表中进行选择。

应用筛选器以选择工作表：

- 在“筛选器”功能区上，右键单击字段，并选择“应用于工作表”\>“选定工作表”。
- 在“将筛选器应用于工作表”对话框中，选择要应用筛选器的工作表。如果任何工作表已包含针对相同字段的筛选器，则对话框将提供有关该筛选器的详细信息。
    
    如果您选择该工作表，则当前筛选器将覆盖任何现有的筛选器选择。
    
    ![将筛选器应用到工作表的过程。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/shared_filters4.png)

应用于所选工作表的筛选器将由工作表图标 ![共享筛选器图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/shared_filters3.png) 来标记。对该筛选器所做的任何更改都会影响所有选定工作表。

## 仅将筛选器应用于当前工作表

此选项仅应用于当前工作表。在创建新筛选器时，将会默认选中此选项。将会显示当前工作表本地的筛选器，但不显示任何附加图标。

仅将筛选器应用于当前工作表：

- 在“筛选器”功能区上，右键单击字段，并选择“应用于工作表”\>“仅此工作表”。

如果您将筛选器应用于所有工作表或选定工作表，然后更改设置以将该筛选器仅应用于当前工作表，则筛选器不会从所有其他工作表移除。筛选器将断开连接，且全部成为其相应工作表的本地筛选器。您可以转到每个工作表并移除筛选器或修改选择。

## 筛选仪表板上的所有工作表

此选项将筛选器应用于仪表板中使用相同数据源或相关数据源作为其主数据源的所有工作表。

筛选仪表板上的所有工作表：

- 在仪表板中，单击筛选器卡上的下拉菜单并选择“应用于工作表”\>“选定工作表”。
- 在“将筛选器应用于工作表”对话框中，单击“仪表板上的所有项”，然后单击“确定”。

**注意：** 在以前版本的 Tableau Desktop Public 中，“使用此数据源的所有工作表”选项名为“设为全局”，而“仅限此工作表”选项名为“设为本地”。