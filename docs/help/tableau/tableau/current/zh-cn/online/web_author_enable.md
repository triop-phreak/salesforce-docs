---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 562ea499dcda61467688593f8f38b8b80e022cf654825bba7119be695079b73a
title: 设置站点的 Web 制作访问权限
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/web_author_enable.md
canonical_url: https://help.tableau.com/current/online/zh-cn/web_author_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d27c203a54ceea991035a20ac79308506c7e123d59d8ceda96aac71b983dfa8a
description: Set a site's web authoring access and functionality on Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 设置站点的 Web 制作访问权限和功能

Tableau Server 管理员可在站点级别指定是否允许用户在 Web 环境中编辑发布的视图，以及配置其他 Web 制作功能。

默认情况下，针对所有站点启用了 Web 制作功能。具有“Web 编辑”能力的用户可以直接在服务器上创建和编辑工作簿。如果希望用户能够查看发布的工作簿并与之交互，但不能对核心信息进行任何更改，请关闭 Web 制作。

以下步骤说明如何为整个站点设置 Web 制作及其他关联功能。为了更精确地控制哪些用户可以使用 Web 编辑功能，您可以使用项目、组和权限。请参见[设置内容的 Web 编辑、保存和下载访问权限](https://help.tableau.com/current/server/zh-cn/web_author_who.htm)。

有关如何在 Web 上为流程启用制作的信息，请参见[在 Web 上创建流程并与其进行交互](https://help.tableau.com/current/server/zh-cn/web_author_flows.htm)。

## 针对站点打开或关闭 Web 制作

**注意**：此设置仅适用于 Tableau Server。已为 Tableau Cloud 启用 Web 制作，并且无法关闭。

1. 在 Web 浏览器中，以管理员身份登录到服务器并转到要为其启用 Web 制作的站点。在该站点中，单击“设置”。
2. 在“**Web 制作**”部分，选择“工作簿”。允许用户在其浏览器中编辑工作簿以启用该功能。
    
    清除复选框可为该站点关闭 Web 制作。
    
    ![使站点上的视图不可编辑](/tableau/current/zh-cn/online/zh-cn/Img/web_author_disable4.png)
3. 如果您的站点已在生产中，并且您希望更改立即生效，请重新启动服务器。
    
    否则，更改将在服务器会话缓存过期后或在用户注销并于下次登录时生效。

### 说明

- 在启用 Web 制作时，请确保，在适当的工作簿或视图上，适用于某个用户或组的权限规则允许**“Web 编辑”**能力。
- 如果在生产站点上关闭 Web 制作，并且未完成最后一步来重新启动服务器，则用户可以继续具有制作访问权限，直至用户的会话缓存过期或用户注销为止。

## 查看哪些站点允许 Web 制作

若要确认哪些站点允许 Web 制作，请在顶部的站点选择菜单上选择“管理所有站点”，然后转到“站点”页面。

![“站点”页面，显示哪些站点允许进行 Web 制作。](/tableau/current/zh-cn/online/zh-cn/Img/web_author_disable3.png)

## 关于跨数据库联接

为了提高跨数据库联接的性能，Tableau 现在将默认决定是否应使用 Hyper 在 Tableau 内执行联接，或者将数据作为临时表移动到连接的实时数据库中并在那里执行联接。

每个站点的“设置”中用于配置跨数据库联接的选项仍然可见，但不能再更改默认值。

![跨数据库联接设置，选项包括始终在数据库中执行联接接或让 Tableau 决定在何处联接。](/tableau/current/zh-cn/online/zh-cn/Img/cross_database_join_web_setting.png)

有关详细信息，请参见[“提高跨数据库联接的性能”](https://help.tableau.com/current/pro/desktop/zh-cn/joining_tables.htm#cross_dbase_joins_perf)。