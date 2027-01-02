---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 689e77d3890a8890b907fc8c4f953685d4fc1d896044a481392da1535818dfa6
title: 动作和仪表板
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/actions_dashboards.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/actions_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16b61ce0ebc4c188bfc3ce43b79152f79254c14c45075f390184d2fc73fd2edf
description: Configure dashboard actions to filter views, navigate sheets, and embed web pages from user interactions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 动作和仪表板

由于仪表板可能包含多个视图，因此单一筛选器或突出显示动作可能会产生广泛的影响。仪表板也可能包含网页对象，您可以通过交互式 URL 动作来设定这些对象的目标。

## 使用单一视图来筛选仪表板中的其他视图

假设您有一个仪表板，其中包含三个有关利润的视图：地图、条形图以及客户名称表格。您可以使用筛选动作让仪表板中的其他一个视图（例如地图）控制筛选动作。当用户选择地图上的一个区域时，将会对其他视图中的数据进行筛选，以便它只与该区域相关。

1. 在仪表板上，选择要用作筛选器的视图。
2. 在视图的快捷菜单上，选定标记“用作筛选器”。可通过单击“用作筛选器”图标 ![筛选器图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/action_dashboards3.png) 来执行相同的操作。

![Tableau 中的美国东北部地图，其中各州以蓝色和橙色进行颜色编码，带有用作筛选器的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/action_dashboards4.png)

如果数据来自于多个数据源，您也可以使用筛选动作来筛选仪表板上的数据。有关详细信息，请参见 Tableau 知识库中的[使用参数跨多个数据源进行筛选](http://kb.tableau.com/articles/howto/filter-multiple-data-sources-using-parameter?lang=zh-cn)。

有关筛选器操作的详细信息，请参见[筛选动作](https://help.tableau.com/current/public/desktop/zh-cn/actions_filter.htm)。

## 使用多个视图来筛选仪表板中的其他视图

与使用单一视图筛选仪表板中其他视图的方式类似，您也可以使用多个视图作为筛选器。技巧不仅仅是使用这些视图作为筛选器，而且要防止其自身被筛选掉。

1. 创建或打开至少具有三个视图的仪表板。
    
    ![美国地图显示了各州的总利润，而表格则列出了按利润排名的前 25 名客户。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/actions_dashboard_multifilter1.png)
2. 选择要用作筛选器的第一个视图（例如地图），并从其快捷菜单中选择“用作筛选器”。
    
    ![仪表板中地图层的选项列表，包括用作筛选器、显示页面控件和查看工具栏的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/actions_dashboard_multifilter2.png)
3. 再次打开同一视图的快捷菜单，并选择“忽略动作”。这可确保其他筛选动作（包括您接下来将创建的动作）将不会影响此视图。
    
    ![仪表板中地图的选项列表，包括用作筛选器、显示页面控件和查看工具栏的选项，其中突出显示了“忽略动作”。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/actions_dashboard_multifilter3.png)
4. 为要用作筛选器的任何其他视图重复步骤 2 和 3。

现在，如果在这些控制视图中选择标记，将会筛选一个或多个详细信息视图中的数据 — 不会对任何其他控制视图造成影响。

![仪表板上显示了美国地图，其中伊利诺伊州突出显示，并且标注框提供按该州筛选的客户信息。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/actions_dashboard_multifilter4.png)

## 从一个视图导航到另一个视图、仪表板或故事

“转到工作表”动作使用户可以通过选择标记或工具提示菜单项切换到相关工作表。

**注意：**若要从一个仪表板直接导航到另一个仪表板，而无需用户与数据交互，请考虑[导航对象](https://help.tableau.com/current/public/desktop/zh-cn/dashboards_create.htm#Add_objects)。

1. 从仪表板中，选择“仪表板”\>“动作”。
2. 在“动作”对话框中，单击“添加动作”，然后选择“转到工作表”。
    
    ![带有“转到工作表”选项的“动作”对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/go-to-sheet-action-1.png)
3. 为动作指定一个名称。（如果选择通过使用工具提示菜单运行动作，则您在此处指定的名称就是工具提示显示的名称。）
    
    ![“添加工作表导航选项”对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/go-to-sheet-action.png)
4. 选择将启动该操作的源工作表。
5. 指定查看仪表板的用户运行动作将采用的方式。“选择”或“菜单”是导航动作的最佳选择。
    
    如果选择“选择”，请考虑选择“仅限单一选择”\-，以便用户在多个标记时不会离开视图。
6. 对于“目标工作表”，选择当用户在源工作表中单击标记或工具提示菜单项时出现的导航目标。然后单击“确定”。

## 以交互方式在仪表板内显示网页（在 Tableau Desktop 中创建）

若要在仪表板内显示来自 Web 的交互式信息，您可以将 URL 动作与网页对象结合使用。例如，您有一个按国家/地区显示利润的仪表板。除了在仪表板中显示利润数据外，您还想要显示网站中有关各个国家/地区的补充信息。

**提示：**为了在仪表板中组织多个网页对象并设定其目标，请[重命名这些对象](https://help.tableau.com/current/public/desktop/zh-cn/dashboards_organize_floatingandtiled.htm#Rename)。

1. 将“网页”对象拖到仪表板上，然后输入 URL。
    
    ![仪表板对象菜单，其中“网页”突出显示。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/actions_dashboard_urlaction4.png)
2. 从仪表板中，选择“仪表板”\>“动作”。
3. 在“动作”对话框中，单击“添加动作”，然后选择“转到 URL”。
4. 为链接指定一个名称。如果选择通过使用菜单运行动作（例如工具提示上的菜单选项），则您在此处指定的名称就是显示的名称。
    
    ![仪表板添加 URL 动作，并带有用于命名动作的文本输入框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/actions_dashboard_urlaction1.png)
5. 在“源工作表”下，选择将发起动作的视图或数据源。举例来说，如果希望在用户单击地图工具提示上的链接时发起动作，请选择地图视图。
6. 指定查看仪表板的用户是通过悬停、选择还是菜单方式运行动作。有关详细信息，请参见[运行动作](https://help.tableau.com/current/public/desktop/zh-cn/actions_running.htm)。
7. 输入以 http:// 或 https:// 前缀开头的 URL，例如 `http://www.example.com`。
    
    您可以使用字段值作为 URL 中的参数。例如，如果“Country”（国家/地区）是仪表板中某个视图使用的字段，则可以在 URL 中使用 `<Country>` 作为参数。有关详细信息，请参见[URL 动作](https://help.tableau.com/current/public/desktop/zh-cn/actions_url.htm)。
    
    ![仪表板添加 URL 动作，并带有用于插入 URL 的文本输入框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/actions_dashboard_urlaction3.png)
8. 对于“URL 目标”，选择“网页对象”，然后选择在步骤 1 中创建的对象。
    
    当触发动作时，不需要打开单独的浏览器窗口，就能在仪表板内自动加载网页。
    
    ![仪表板上有一个网页链接，可直接跳转至维基百科中有关巴西的条目。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/dashboard2.png)