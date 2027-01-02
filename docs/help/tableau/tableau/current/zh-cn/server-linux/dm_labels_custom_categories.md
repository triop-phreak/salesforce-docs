---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9234c0b66a4f03651a78c7ed519c04b6bcf7123499f4caf4faf0a7a96443873
title: 具有自定义类别的标签
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/dm_labels_custom_categories.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/dm_labels_custom_categories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d96e8a1b4edfe035d6e88501fd0b32aa2dab4e9819d6aa5cf4bf0df81bd43ff
description: Create custom categories for data labels.
products:
  - Data Cloud
  - Tableau Server
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# 具有自定义类别的标签

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名为 Data 360。在此过渡期间，您可能会在我们的应用程序和文档中看到对 Data Cloud 的引用。虽然名称是新的，但功能和内容保持不变。

Tableau 提供多种数据标签（认证、质量警告和敏感性标签），涵盖多种数据分类方法。尽管如此，有时用户可能需要与其他用例相匹配的其他标签和类别。从 Tableau Cloud 2023 年 10 月版和 Tableau Server 2023.3 开始，用户可以使用具有管理员定义的自定义类别的标签对资产进行分类。例如，管理员可以创建一个名为“部门”的类别，其中包含可供应用于资产的销售、服务和运营部门的标签。

具有自定义类别的标签需要启用了 Tableau Catalog 的 Data Management 许可证，并且可以附加到与其他数据标签相同类型的资产。但是，具有自定义类别的标签不会像数据质量警告和敏感度标签那样显示在下游资产上。

注意：如果您是想要创建自定义类别和标签的管理员，请参见[管理数据标签](https://help.tableau.com/current/server-linux/zh-cn/dm_labels_manage.htm)。

## 将带有自定义类别的标签附加到资产

注意：从 Tableau Cloud 2024 年 2 月版和 Tableau Server 2024.2 开始，您可以使用合并的“数据标签”对话框添加和移除具有自定义类别的标签，而不是针对每种类型的标签使用单独的对话框。有关“数据标签”对话框的信息，请参见[“数据标签”对话框](https://help.tableau.com/current/server-linux/zh-cn/dm_labels.htm#data-labels-dialog)。

将带有自定义类别的标签附加到资产：

### 在 Tableau Cloud 和 Tableau Server 2024.2 及更高版本中

1. 搜索或导航到资产。导航步骤取决于您要添加标签的资产类型：
    - 数据源或虚拟连接 - 在“浏览”页面上，选择“所有数据源”或“所有虚拟连接”。
    - 虚拟连接表 - 在“浏览”页面上，选择“所有虚拟连接”，然后选择包含要认证的虚拟连接表的虚拟连接。然后选择虚拟连接表。
    - 数据库或表 - 在“浏览”页面上，导航到数据库或表。或在“外部资产”页面上选择“数据库和文件”或“表和对象”。
    - 列 - 在“浏览”页面上，导航到表。或在“外部资产”页面上选择“表和对象”并导航到表。然后在列表中找到该列。
2. 选择操作菜单 (...)，然后选择“数据标签”\>“所有数据标签”。
3. 选择对话框左侧与自定义标签类别对应的垂直选项卡。或者，如果您知道标签的名称，则可以在对话框顶部搜索它。
4. 选中要附加到资产的标签旁边的复选框。
5. 如果需要，输入要向用户显示的消息。您可以使用粗体、下划线和斜体来设置消息中文本的格式，并包含链接或图像。若要查看文本格式设置提示，请光标悬停在“保存”按钮上方的信息 (i) 图标上。
6. 为要添加的每个标签重复步骤 3 至 5。
7. 选择“保存”。  
    ![自定义类别选项卡上的“数据标签”对话框](/tableau/current/zh-cn/server-linux/zh-cn/Img/dm_label_data_labels_dialog_custom_category.png)

### 在 Tableau Server 2023.3 中

1. 选择资产旁边的操作菜单 (...)，然后选择“数据标签”\>“更多数据标签”。
2. 选择“标签”下拉列表。标签名称按标签类别排列，您可以滚动浏览它们。  
    ![在“更多数据标签”对话框中选择标签](/tableau/current/zh-cn/server-linux/zh-cn/Img/dm_label_custom_category_add_1_246.png)
3. 选择要附加的标签，然后选择“标签”下拉列表旁边的“添加” 。该标签出现在对话框右侧的“已应用标签”列表中。
4. 若要在此特定资产上添加可选标签消息，请选择“消息（可选）”列中的铅笔，然后选择“保存”。  
    ![在“更多数据标签”对话框中添加消息](/tableau/current/zh-cn/server-linux/zh-cn/Img/dm_label_custom_category_add_2_246.png)
5. 为要添加的每个标签重复步骤 2。
6. 添加完标签后，关闭对话框。（选择对话框右上角的 X 或选择对话框外部的某些内容以将其关闭。）

## 从资产中移除具有自定义类别的标签

注意：从 Tableau Cloud 2024 年 2 月版和 Tableau Server 2024.2 开始，您可以使用合并的“数据标签”对话框添加和移除具有自定义类别的标签，而不是针对每种类型的标签使用单独的对话框。有关“数据标签”对话框的信息，请参见[“数据标签”对话框](https://help.tableau.com/current/server-linux/zh-cn/dm_labels.htm#data-labels-dialog)。

从资产中移除具有自定义类别的标签：

### 在 Tableau Cloud 和 Tableau Server 2024.2 及更高版本中。

1. 搜索或导航到资产。导航步骤取决于您要添加标签的资产类型：
    - 数据源或虚拟连接 - 在“浏览”页面上，选择“所有数据源”或“所有虚拟连接”。
    - 虚拟连接表 - 在“浏览”页面上，选择“所有虚拟连接”，然后选择包含要认证的虚拟连接表的虚拟连接。然后选择虚拟连接表。
    - 数据库或表 - 在“浏览”页面上，导航到数据库或表。或在“外部资产”页面上选择“数据库和文件”或“表和对象”。
    - 列 - 在“浏览”页面上，导航到表。或在“外部资产”页面上选择“表和对象”并导航到表。然后在列表中找到该列。
2. 选择操作菜单 (...)，然后选择“数据标签”\>“所有数据标签”。
3. 选择对话框左侧与自定义标签类别对应的垂直选项卡。或者，使用“选定标签”垂直选项卡查看附加到资产的所有标签。或者，如果您知道标签的名称，则可以在对话框顶部搜索它。
4. 取消选中要从资产中移除的标签旁边的复选框。
5. 为要移除的每个标签重复步骤 3 和 4。
6. 选择“保存”。

### 在 Tableau Server 2023.3 中

1. 选择资产旁边的操作菜单 (...)，然后选择“数据标签”\>“更多数据标签”。
2. 在对话框的“已应用标签”部分，选择要移除的标签所在行中的垃圾桶图标。  
    ![移除“更多数据标签”对话框中的标签](/tableau/current/zh-cn/server-linux/zh-cn/Img/dm_label_custom_category_remove_246.png)
3. 为要移除的每个标签重复步骤 2。
4. 完成移除标签后，关闭对话框。（选择对话框右上角的 X 或选择对话框外部的某些内容以将其关闭。）

## 带有自定义类别的标签出现的位置

浏览 Tableau Cloud 和 Tableau Server 时，自定义标签会显示在资产上。

![表页面上显示的带有自定义类别的标签](/tableau/current/zh-cn/server-linux/zh-cn/Img/dm_label_custom_category_masthead.png)

在 Web 制作中，您可以选择数据源或列，然后选择“目录详细信息”以查看其所有标签。

与质量警告和敏感度标签不同，具有自定义类别的标签不会出现在其所附加的资产的下游。例如，假设您的组织有一个名为“部门”的自定义标签类别，一个名为“销售”的自定义标签属于该类别。如果将“销售”标签附加到名为“订单”的表，则该标签仅显示在“订单”表上，而不显示在其下游的工作簿上。

## 谁可以添加自定义类别标签

若要将具有自定义类别的标签添加到资产（或从资产中移除标签），您必须

- 是服务器或站点管理员，或者
- 对资产具有“覆盖”能力。

## 使用自定义类别自定义标签

有关管理员如何创建或编辑“更多数据标签”对话框中显示的自定义类别和标签的信息，请参见[管理数据标签](https://help.tableau.com/current/server-linux/zh-cn/dm_labels_manage.htm)。