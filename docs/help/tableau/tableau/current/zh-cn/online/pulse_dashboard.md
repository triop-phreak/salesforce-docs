---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 810dba03893693328f78ddf17e89ad350c46524f45c68175c712921cad3b8ebf
title: 使用 Tableau Pulse 指标和仪表板
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/pulse_dashboard.md
canonical_url: https://help.tableau.com/current/online/zh-cn/pulse_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b9d01bfbffb94611668be1c44aec37db1ce981bd957331311396ad3a2ab7ee1
description: Add Tableau Pulse metrics to dashboards and see recommended metrics to create from a dashboard.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 使用 Tableau Pulse 指标和仪表板

使用 Pulse 仪表板对象将 Tableau Pulse 指标引入仪表板，并根据仪表板中使用的数据创建推荐的指标。

## 向仪表板中添加指标

若要在仪表板中显示指标以及其他内容，请添加 Pulse 指标对象。可添加到仪表板的指标是那些连接到工作簿使用的相同已发布数据源的指标。有关仪表板对象的详细信息，请参见[添加仪表板对象并设置其选项](https://help.tableau.com/current/pro/desktop/zh-cn/dashboards_create.htm#add-dashboard-objects-and-set-their-options)。

1. 在仪表板上，从“对象”部分，将“Pulse 指标”对象拖到仪表板。
2. 选择一个指标定义以查看基于该定义的指标列表。如果没有显示指标定义，请在 Tableau Pulse 中创建一个。
3. 选择一个指标。
4. 对于指标显示，选择是否显示完整卡片或紧凑卡片。
5. 若要将指标样式设置为与 Tableau Pulse 主页上的卡片相同，请打开“使用 Tableau Pulse 样式”。Tableau Pulse 风格添加了圆角和凸起的边框。如果没有此样式选项，仪表板上的指标将类似于其他无边框仪表板对象。
6. 为了在用户选择仪表板筛选器时对指标进行筛选，请打开“响应筛选器选择”。若要了解哪些筛选器适用于 Pulse 指标，请参见[仪表板筛选器如何影响 Pulse 指标](#filters)。
7. 若要将指标卡片链接到 Tableau Pulse 的见解探索页面，请打开“链接至 Tableau Pulse”。此链接将在新选项卡中打开。
8. 选择“添加到仪表板”。

添加 Pulse 指标对象后，您可以通过从对象的上下文菜单中选择“配置”来更改指标或调整设置。

![仪表板对象上下文菜单](/tableau/current/zh-cn/online/zh-cn/Img/pulse_dashboard_object_configure.png)

### 仪表板筛选器如何影响 Pulse 指标

为了使 Pulse 指标响应仪表板筛选器，筛选器必须满足特定条件。

- 筛选器来自指标定义连接到的同一数据源。
- 筛选器是指标定义上的可调整指标筛选器。
- 筛选器是一个维度。仪表板中的时间和度量筛选器不会筛选 Pulse 指标。
- 通过公开的筛选器（请参见[在视图中显示交互式筛选器](https://help.tableau.com/current/pro/desktop/zh-cn/filtering.htm#ShowFilter)），或者通过在标记或标题上选择“只保留”或“排除”（请参见[选择以在视图中保留或排除数据点](https://help.tableau.com/current/pro/desktop/zh-cn/filtering.htm#SelectData)）来应用筛选器。在工作表之间发送信息的筛选动作（请参见[筛选动作](https://help.tableau.com/current/pro/desktop/zh-cn/actions_filter.htm)）不会筛选 Pulse 指标。

如果仪表板上的同一维度有多个筛选器，Pulse 指标将根据这些规则响应筛选器的组合。

- 如果筛选器集既包含值又都排除值，则选定值的组合集将应用于指标。因此，如果筛选器 1 包含值 A 和 B，并且筛选器 2 包含值 B 和 C，则 A、B 和 C 的筛选器将应用于指标。
- 如果筛选器 1 包含一组值，而筛选器 2 排除了同一组值，则筛选器将抵消，并且不会将筛选器应用于指标。
- 如果筛选器 1 包含值，而筛选器 2 排除值，并且值不相同，则未抵消的值将应用于指标。因此，如果筛选器 1 包括 A、B 和 C，而筛选器 2 排除 A 和 B，则包含的唯一值是 C。
- 如果选择了筛选器 1 的所有值（包括或排除），则将其视为与无筛选器相同。因此，只有已进行选择的筛选器 2 应用于指标。

## 查看仪表板的推荐指标

为了在创建指标定义时抢占先机，您可以从为仪表板显示的推荐指标列表中创建一个指标定义。

1. 查看要从中创建指标定义的仪表板时，选择工具栏中的“数据指南”按钮。
2. 在仪表板上，选择包含要使用的数据的可视化项。
    
    数据指南显示了此可视化项的推荐指标。根据可视化项中的数据与指标要求的契合程度，您可能看不到推荐的指标。如果数据指南无法推荐完整的指标，它会显示推荐的度量或维度，或者用于连接到的主要数据源。  
      
    ![显示推荐指标的“数据指南”窗格](/tableau/current/zh-cn/online/zh-cn/Img/pulse_data_guide_bootstrapping.png)
3. 选择一个建议以在 Tableau Pulse 中配置它。
4. 该推荐指标已预先填充在 Tableau Pulse 定义编辑器中。若要完成定义的设置，请参见[配置核心定义](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#create)。