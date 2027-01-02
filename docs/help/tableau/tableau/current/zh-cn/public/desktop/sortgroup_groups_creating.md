---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c0c6fcf19d83690da96c264f1121ca7f2e0a8eec4e56e27e750a09b32bca03a
title: 对数据进行分组
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/sortgroup_groups_creating.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/sortgroup_groups_creating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aff017567808ba5f06aa0fa059ebbfc3bd76c050738bef482620097e14a595e5
description: Create groups to combine related members in a field.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 对数据进行分组

您可以创建组以在字段中合并相关成员。例如，如果您正在使用一个显示各科平均考试分数的视图，则您可能需要将某些科目分组在一起以创建科目类别。“English”和“History”可合并到“Liberal Arts Majors”组中，而“Biology”和“Physics”可分组为“Science Majors”。

组对于更正数据错误（例如，将 CA、Calif. 和 California 合并成一个数据点）以及回答“假设”类型的问题（例如，“如果将 East 和 West 地区合并在一起，会怎么样?”）十分有用。

## 创建组

有多种创建组的方式。您可以利用**“数据”**窗格中的字段来创建组，或者通过在视图中选择数据，然后单击组图标来创建组。

### 通过在视图中选择数据来创建组

1. 在视图中，选择一个或多个数据点，然后在出现的工具提示上单击组图标 ![一个回形针附件图标和一个上下文菜单图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/ad-hoc1.png)。
    
    **注意：** 您也可以在工作区顶部的工具栏上选择组图标。
    
    如果视图中有多个详细信息级别，则必须选择级别才能组合成员。您可以选择对所有维度进行组合，也可以选择只对一个维度进行组合。

### 利用“数据”窗格中的字段来创建组

1. 在**“数据”**窗格中，右键单击字段，然后选择**“创建”** >**“组”**。
    
    ![数据窗格中的字段，带有上下文菜单，显示在哪里分组字段或创建计算字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/ad-hoc4.png)
2. 在“创建组”对话框中，选择要分组的多个成员，然后单击“分组”。
    
    ![包含三个组的编辑组对话框：存储、供应和表。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/ad-hoc6.png)

所选的成员将合并为单个组。默认名称是使用合并的成员名称创建的。

要重命名组，请在列表中选择它，然后单击“重命名”。

**提示**：您可以使用对话框右下角的**“查找”**选项搜索成员。（仅限 Tableau Desktop）

![编辑组对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/ad-hoc7.png)

## 包括其他组

在 Tableau 中创建组时，您可以选择将所有剩余或未分组的成员归入到“其他”组中。

“包括其他”选项对于突出显示某些组或将特定组与其他所有组进行比较很有用。例如，如果有一个显示销售与利润产品类别的视图，则可能需要在视图中突出显示高低绩效类别，并将所有其他类别归入到“其他”组中。

<table><colgroup><col><col></colgroup><tbody><tr><th>包括其他</th><th>不包括其他</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/ad-hoc24.png" alt="散点图用于说明高、低和其他三类绩效者之间的利润和销售额之间的相关性。"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/ad-hoc25.png" alt="散点图说明了八个产品类别的利润和销售额之间的相关性。"></td></tr></tbody></table>

**要包括其他组，请执行以下操作：**

1. 在**“数据”**窗格中，右键单击组字段，并选择“编辑组”。
2. 在“编辑组”对话框中，选择“包括其他”。
    
    ![编辑组对话框，其中列出三个组：其他、高绩效者和低绩效者。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/ad-hoc23.png)

## 编辑组

在创建分组字段后，您可以在组中添加和删除成员、创建新组、更改默认组名称以及更改分组字段的名称。您可以直接在视图中进行某些更改，而其他更改则通过“编辑组”对话框进行。

**要将成员添加到现有组，请执行以下操作：**

- 在**“数据”**窗格中，右键单击组字段，然后单击“编辑组”。
    
    ![数据窗格中的字段，其中带有上下文菜单，显示从何处选择“编辑组”。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/ad-hoc8.png)
- 在“编辑组”对话框中，选择一个或多个成员并将其拖到您想要的组中。
- 单击“确定”。

**要从现有组中删除成员，请执行以下操作：**

- 在**“数据”**窗格中，右键单击组字段，然后单击“编辑组”。
- 在“编辑组”对话框中，选择一个或多个成员，然后单击“取消分组”。
    
    成员将从当前组中删除。如果您有“其他”组，则会向其添加成员。
- 单击**“确定”**。

要在组字段中创建新组，请执行以下操作：

- 在**“数据”**窗格中，右键单击组字段，然后单击“编辑组”。
- 在“编辑组”对话框中，选择一个或多个成员，然后单击“分组”。
- 单击“确定”。

**注意：** 要重命名组，请在“编辑组”对话框中选择组，然后单击**“重命名”**。

## 另请参见

[使用组为视图设置颜色](https://help.tableau.com/current/public/desktop/zh-cn/sortgroup_groups_editing.htm)

[通过将数据分组来纠正数据错误或合并维度成员](https://help.tableau.com/current/public/desktop/zh-cn/sortgroup_groups.htm)

## 此部分中的其他文章