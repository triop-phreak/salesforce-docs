---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd2ec19f77b156c08957eda6227e7049eea1bd608b2849cb98c53852691cd1f0
title: 将表添加到连接
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ipa_vconn_add_tables.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ipa_vconn_add_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79cf8bf64868fdfb470bf4898cdece3357a17826e9b020d7fc807e1dc1676e94
description: Quick help on adding tables to a virtual connection and setting table mode.
products:
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# 将表添加到连接

在“表”选项卡上：

将表添加到连接

**添加表**

选择一个选项：

- 在左侧的**“表”**下，双击表名称或选择并将它们拖到右侧的**“表”**窗格。如果您正在使用权利表，请包括该表。
- 选择 ![“新建自定义 SQL”按钮](/tableau/current/zh-cn/server-linux/zh-cn/Img/ipa_New_Custom_SQL_btn.png) 创建自定义表架构，或者选择现有表上的“转换为自定义 SQL”并将其用作自定义 SQL 的起点。

选择 ![虚拟连接编辑器工具栏中的刷新数据图标](/tableau/current/zh-cn/server-linux/zh-cn/Img/ipa_vconns_refresh_icon.png) 以从数据库中获取所有连接的最新数据。

**查看和编辑表详细信息**

1. 在“表”选项卡中选择一个表。
2. 在“表详细信息”部分，选择列值以进行编辑，比如隐藏或重命名列，或更改数据类型。

为表选择实时或数据提取模式

将单个表设置为实时或数据提取模式：

- 仅实时 - 直接从数据库查询。（“实时”为默认值。）
- 仅数据提取 - 提取并保存到 Tableau。

在“表”下，选择要更改模式的一个或多个表，然后依次选择“操作”和“更改为实时”或者“更改为数据提取”。

- 选择“创建待定数据提取”来创建数据提取，或者选择“刷新所有数据提取”以在创建后刷新它们。
- 选择表的“操作”菜单 (...)>“数据提取设置”配置数据提取以进行增量刷新。
- 发布连接后，在虚拟连接页面上计划数据提取刷新。  
    [阅读计划数据提取主题](https://help.tableau.com/current/server-linux/zh-cn/dm_vconn_extract.htm)

设置表可见性状态

使用“可见性”开头以向用户显示或隐藏表。

![选中标记表示显示](/tableau/current/zh-cn/server-linux/zh-cn/Img/ipa_vconn_check_mark_show.png) 用户可以查看表数据。创建一个策略来管理哪些数据用户可以看到。（“可见”为默认值。）

![X 表示隐藏](/tableau/current/zh-cn/server-linux/zh-cn/Img/ipa_vconn_x_hide.png) 户看不到表数据。您可以在数据策略中使用隐藏表并将其用作权利表。

查看表详细信息

选择“表”选项卡顶部的表可在下方查看其详细信息。

使用这些图标切换您看到的表信息：

![“标记”图标表示列数据类型。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ipa_Tag_16px_medium.png) 每列的数据类型。

![“表”图标代表列示例数据。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ipa_Table_16px_medium.png) 每列的示例数据。

![“配置文件”图标表示列值范围。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ipa_Panes_show_16px_medium.png) 直方图中所选的每一列的值范围。

**快速剪辑**：查看您的表详细信息。

Your browser does not support the video tag.

通过选择 ![表图标](/tableau/current/zh-cn/server-linux/zh-cn/Img/ipa_Table_16px_medium.png) 查看哪些列链接到其他表来查看“链接的键”。仅当数据库具有主键和外键信息时，链接键才会显示。

发布连接并设置权限

### 保存草稿或发布连接

在您工作时，您的连接会自动保存为草稿。通过单击 ![“保存”图标](/tableau/current/zh-cn/server-linux/zh-cn/Img/ipa_Save_16px_medium.png) 来手动保存草稿。

若要与其他用户共享新的虚拟连接，您需要发布它。

1. 单击编辑器右上角的 ![“发布”按钮](/tableau/current/zh-cn/server-linux/zh-cn/Img/ipa_vconn_publish_btn.png)。
2. 在“名称”字段中键入连接的名称。
3. 选择一个项目来保存连接。
4. 单击 ![“发布”按钮](/tableau/current/zh-cn/server-linux/zh-cn/Img/ipa_vconn_publish_btn.png)

当您编辑现有连接时，它在当前已发布状态下仍可供用户使用。

- 若要将更新保存到草稿，请单击 ![“保存”图标](/tableau/current/zh-cn/server-linux/zh-cn/Img/ipa_Save_16px_medium.png)。
- 若要使更新的连接对用户可用，请单击 ![“发布”按钮](/tableau/current/zh-cn/server-linux/zh-cn/Img/ipa_vconn_publish_btn.png)

### 设置权限以便其他人可以使用连接

您已发布连接，并准备好让其他人使用它。为此，请将“连接”功能设置为“允许”。

1. 导航到虚拟连接。
2. 打开“操作”菜单 (...)，并单击“权限”。
3. 选中“连接”图标下的框，以便所有用户都可以使用连接。
    
    ![“权限规则”下的“连接”功能复选框](/tableau/current/zh-cn/server-linux/zh-cn/Img/ipa_vconn_connect_capability.png)
4. 单击“保存”。

[阅读发布和权限主题](https://help.tableau.com/current/server-linux/zh-cn/dm_vconn_publish_save.htm)

[阅读虚拟连接主题](https://help.tableau.com/current/server-linux/zh-cn/dm_vconn_create_conn.htm)

## 相关任务

[关于虚拟连接编辑器](https://help.tableau.com/current/server-linux/zh-cn/ipa_vconn_about_editor.htm)

[关于数据策略](https://help.tableau.com/current/server-linux/zh-cn/ipa_vconn_about_data_policy.htm)

[创建和测试数据策略](https://help.tableau.com/current/server-linux/zh-cn/ipa_vconn_create_data_policy.htm)

未找到您需要的内容？

联机查看[所有 Tableau 帮助](https://www.tableau.com/zh-cn/support/help)