---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b354cd15cb19b0da7494722357dd2528ab58a7e7538bcc7a05a104bf86b5171a
title: 编辑已发布数据源
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/edit_datasources.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/edit_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3b486d9466aa6e745ca4ca9213fdfb3d2418ddbc6bd99961b765555890a23c9
description: Edit, test, and roll back changes to a published data source without disrupting workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 编辑已发布数据源

假设您发布了一个数据源，并且您的团队正在多个工作簿中使用该数据源。这是一个良好的开端，但您有一些可以使您的数据源变得更好的更改。在实施这些更改之前，您希望查看您提议的更改在 Tableau 中将如何呈现。最重要的是，您需要测试您的更改以确保它们不会对使用数据源的任何现有工作簿产生负面影响。

编辑已发布数据源允许您测试更改并改进数据源，同时将其作为单一数据源进行维护。

**注意**：只有具有 Creator 站点角色的用户才能在浏览器中编辑已发布数据源。

或者，您可以通过在新数据源中进行更改来_扩展_已发布数据源。扩展的已发布数据源会在不更改原始数据源的情况下您的覆盖层置于新的数据源中，并保持与该原始数据源的连接。有关详细信息，请参见[扩展已发布数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_extend_compose.htm)。

## 编辑和测试更改

无论您是创建新的已发布数据源还是编辑现有的已发布数据源，您都可以在不离开浏览器的情况下从“数据源”页面创建关系并修改数据模型。然后，在发布数据源之前使用 Scratchpad 测试您的更改、创建文件夹、组织层次结构以及重命名字段和别名。在编辑数据源时，您将拥有在 Tableau Cloud 中制作时的所有特性和功能。有关详细信息，请参见 [Web 制作和 Tableau Desktop 功能比较](https://help.tableau.com/current/pro/desktop/zh-cn/server_desktop_web_edit_differences.htm)。

编辑已发布数据源：

1. 从“开始”或“浏览”页面，导航到要编辑的数据源。
2. 单击“编辑数据源”。  
    ![“编辑数据源”按钮](/tableau/current/zh-cn/public/desktop/zh-cn/Img/edit_published_data_source.png)
3. 单击“数据源”页面以进行联接或编辑架构。
4. 单击“Scratchpad”工作表。
5. 从“数据”窗格中，创建文件夹、组织层次结构、重命名字段及其别名，或更新与已发布数据源一起保存的元数据。
6. 将字段拖放到 Scratchpad 上，以确保您的更改按预期工作。
7. 单击“发布”。

就像可对工作簿所做的那样，如果要建立数据源的副本，您也可以使用“发布为”。

**注意：**个人空间不支持已发布数据源。

## 回滚更改

恢复到已发布数据源的最新版本：

1. 导航到要恢复的数据源。
2. 单击“文件”。
3. 选择“恢复为已发布”。

![“文件”下拉菜单，“恢复为已发布”选项](/tableau/current/zh-cn/public/desktop/zh-cn/Img/revert_to_published.png)

这将恢复为该数据源的最新已发布版本。

## 了解支持的连接

编辑已发布数据源不支持在 Tableau Cloud 和 Tableau Server 中使用嵌入式密码的数据源。

此外，“数据源”页面不可用于不支持的已发布数据源连接类型，包括但不限于 .hyper 文件类型。若要查看支持哪些连接类型，请参见[Creator：连接到 Web 上的数据](https://help.tableau.com/current/public/desktop/zh-cn/creator_connect.htm)。

## 了解权限

若要编辑已发布数据源，您需要一个 Creator 许可证，该许可证对相应文件夹中的数据源具有“保存”或“另存为”权限。有关详细信息，请参见[“权限”](https://help.tableau.com/current/online/zh-cn/permissions.htm)。

## 编辑流程发布的数据源

如果您对流程发布的数据源进行编辑，更改将在下一个计划的流程期间被覆盖。作为替代，请编辑流程中的数据源。有关详细信息，请参见[将流程发布到 Tableau Server 或 Tableau Cloud](https://help.tableau.com/current/prep/zh-cn/prep_conductor_publish_flow.htm)。