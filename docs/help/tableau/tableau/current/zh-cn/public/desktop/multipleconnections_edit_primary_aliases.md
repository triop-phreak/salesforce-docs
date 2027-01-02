---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06c82753acb48de034e9f7c007153d692f513fd542470158ed359d1543430cd2
title: 编辑主别名
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/multipleconnections_edit_primary_aliases.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/multipleconnections_edit_primary_aliases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d312f2215feaa7234f836e684a0792faf0fba36f476efd87a798fc89bd48d2b
description: Alias field values using data blending to rename dimension values.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 使用数据混合为字段值指定别名

数据混合是一种合并数据的方法。数据混合的工作方式是：使用辅助数据源中的数据补充主数据源中的数据。

别名是可分配给维度字段中的值的备用名称。您可以使用别名来重命名维度内的特定值。当您想要在视图中显示更相关或更具描述性的维度值（而不仅仅是原始数据提供的值）时，这可能非常有用。

您可以使用数据混合作为一种方法，通过使用另一个数据源中的字段值为数据源中的值重新指定别名。为此，辅助数据源中必须有一个字段，包含主数据源中字段的别名。

例如，假设您有一个包含水果相关信息的主数据源，其中包括水果名称以及水果与之关联的代码值。辅助数据源包含的字段具有更具描述性的代码值。

<table><colgroup></colgroup><tbody><tr><td><b>主数据源</b><table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Fruit</b></td><td><b>Fruit ID</b></td></tr><tr><td>Apple</td><td>A</td></tr><tr><td>Banana</td><td>B</td></tr></tbody></table></td><td><b>辅助数据源</b><table class="table--plain"><colgroup><col></colgroup><tbody><tr><td><b>Alternate ID</b></td></tr><tr><td>APP</td></tr><tr><td>BAN</td></tr></tbody></table></td></tr></tbody></table>

在为主数据源中的字段重新指定别名时，您可以创建一个视图，该视图将原始代码值替换为更具描述性的代码值。

**注意：** 使用辅助数据源为主数据源提供别名之后，您不再需要辅助数据源，可以将其关闭。

### 为字段值指定别名

1. 设置主数据源和辅助数据源，并在这些数据源之间建立关系。有关详细信息，请参见[混合您的数据](https://help.tableau.com/current/public/desktop/zh-cn/multiple_connections.htm#step4relationships)。此示例中使用的数据源为 Fruit Stand 和 Alternate ID。
    
    ![选择了“Fruit Stand”（水果摊）值的数据窗格。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/blending_editprimaryalias_ex_main.png)
2. 在“数据”窗格中选择主数据源，然后将要指定别名的字段拖到视图中。
    
    对于此示例，主数据源是 Fruit Stand。
3. 在“数据”窗格中选择辅助数据源，并将包含别名信息的字段拖到视图中。
    
    对于此示例，辅助数据源是 Alternate ID。**注意：** 您用于为主数据源中的字段值指定别名的字段不能是用于链接主数据源和辅助数据源的链接字段。
    
    在此示例中，辅助数据源中的“Alternate ID”（备用 ID）字段包含主数据源中的“Fruit Stand”（水果店）字段所需的别名信息。
    
    ![显示水果 ID 及其替代 ID 的表格。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/blending_editprimaryalias_ex_primarysecondary.png)
4. 右键单击（在 Mac 上按住 Control 单击）辅助数据源中的字段，并选择“编辑主要别名”。
    
    主数据源中的值在辅助数据源中必须有对应的别名值。“有别名”下方的星号确认数据源具有对应的别名值。
    
    ![用于编辑水果 ID 别名的对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/blending_editprimaryalias_ex_dialog.png)

**注意：** 如果“有别名”下未显示星号，则要么是辅助数据源没有对应的别名来匹配主数据源中的字段值，要么是主数据源中的多个字段值在辅助数据源中具有相同别名。在这种情况下，无法使用辅助数据源中的数据为主数据源中的字段值指定别名。

6. 单击“确定”。辅助数据源中的别名值将替换主数据源中的字段值。在此示例中，“Alternate ID”（备用 ID）字段中更具描述性的代码值将替换“Fruit ID”（水果 ID）字段中的值。
    
    ![带有水果 ID 和替代 ID 行的仪表板。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/blending_editprimaryalias_ex_aliased.png)
7. （可选）从“数据”菜单中选择辅助数据源，并选择“关闭”。