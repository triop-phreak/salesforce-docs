---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d2d6fbfbfc3b91c0902813c73bbe9c6985dd48d6e18d5920904d5b13e74470c
title: 在视图中创建别名以重命名成员
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/datafields_fieldproperties_aliases_ex1editing.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/datafields_fieldproperties_aliases_ex1editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 543e9bc1efac2124dfa6db484e77e0231806c323768f6a33b9d1e5e119c9a453
description: Create aliases to rename dimension members so they display differently in the view.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 在视图中创建别名以重命名成员

您可以为维度中的成员创建别名（备用名称），以便其标签在视图中以不同方式显示。

只能为离散维度的成员创建别名。不能为连续维度、日期或度量创建别名。

## 创建别名

1. 在“数据”窗格中，右键单击一个维度，并选择“别名”。
    
    ![下拉菜单，提供添加到工作表、复制、重命名、隐藏、创建别名、转换为度量、更改数据类型和分配地理角色的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/datasource_edit_alias.png)
    
    **提示**：如果**“别名”**选项未出现在对话框中，请验证您是否未连接到已发布数据源，并且您尝试设置别名的字段是离散维度。
2. 在“编辑别名”对话框的“**值(别名)**”下，选择成员并输入新名称。
    
    ![“编辑别名”窗口，其中突出显示“值（别名）”列，并为三个值输入了别名。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/datasaource_edit_alias3.png)
    
    **提示：**若要将成员名称重置回其原始名称，请单击“清除别名”。
3. 保存所做的更改：
    
    - 在 Tableau Desktop 中，单击“**确定”**。
    - 在 Tableau Server 或 Tableau Cloud 上，单击对话框右上角的“**X**”图标。

向视图中添加字段时，别名将以标签形式出现在视图中。例如，

![按细分市场列出的销售额条形图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/datasource_edit_alias2.png)

## 当“别名”选项不可用时

### 无法为度量重新设置别名

Tableau 不允许为度量重新设置别名，因为这将涉及修改数据值本身。如果数据中有一个字段包含 _0_ 和 _1_ 等值，但实际编码了 _no_ 和 _yes_ 等信息，则 Tableau 将其解释为连续度量。您可以将其转换为离散维度，然后重新为值设置别名。有关离散与连续维度以及离散与连续度量的详细信息，请参见：

- [维度和度量（蓝色和绿色）](https://help.tableau.com/current/public/desktop/zh-cn/datafields_typesandroles.htm)
- [将度量转换为维度](https://help.tableau.com/current/public/desktop/zh-cn/datafields_typesandroles_convertdimtomeas.htm)
- [在离散和连续之间转换字段](https://help.tableau.com/current/public/desktop/zh-cn/datafields_typesandroles_convertdisctocont.htm)

### 已发布数据源

或者，由于您连接到已发布的数据源，因此离散维度可能会缺少“别名”选项。使用已发布数据源时，不能创建或编辑别名。您只能在工作簿中创建的字段中更改别名。除非在发布之前已设置别名，否则您可以编辑已发布数据源上的“度量名称”字段的别名。如果未发布数据源，则可以复制该字段（右键单击>“**复制**”），并不受限制地编辑重复字段的别名。