---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2046842a6862ed77359cdccb24e4a11f1cec3cc138570df31c7ef8b408c57361
title: 来宾用户
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/users_guest.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/users_guest.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2fea2ee174ac8d3921af43a0a2357acc38aff6c3e8376c26c0dbce1ee68cf005
description: Enable or disable the Guest user for core-based Tableau Server licenses.
---
[跳转到主要内容](#main-content)

# 来宾用户

基于内核的 Tableau Server 许可证包括来宾用户选项，利用该选项，您可以让用户在没有服务器帐户的情况下访问 Tableau 视图。

使用基于核心的许可证安装 Tableau Server 时，默认情况下启用了来宾用户访问。它不可与基于用户的许可一起使用。如果您不打算使用来宾用户访问，您应该将其禁用。

来宾访问权限仅允许用户查看 Tableau 视图以及这些视图上的注释，并与之交互。来宾用户无法浏览 Tableau Server 界面或查看视图的服务器界面元素（例如用户名、帐户设置等）。有关许可证的详细信息，请参见[管理许可证](https://help.tableau.com/current/server-linux/zh-cn/license_manage.htm)。

**提示：**若要与来宾用户共享视图，请提供 URL 链接或将视图嵌入网页。有关详细信息，请参见 [Tableau 用户帮助](https://help.tableau.com/current/pro/desktop/zh-cn/shareworkbooks.htm)。

## 来宾用户权限

来宾用户可具有以下最大能力：

- **工作簿和视图**：查看、导出图像、汇总数据、查看注释、筛选、完整数据、Web 编辑、下载（以保存本地副本）
- **数据源**：查看和下载

如果将来宾用户添加到具有较高级别内容资源访问权限的组，来宾用户的访问权限不会超过上面列出的能力。但是，来宾用户帐户遵循更具限制性的权限设置。

来宾用户只能访问具有嵌入式凭据或不需要凭据的数据。来宾用户无法访问提示用户输入凭据的数据源。请参见[已发布 Tableau 数据源的数据访问权限](https://help.tableau.com/current/server/zh-cn/permissions.htm#data-access-for-published-tableau-data-sources)。

## 启用或禁用来宾访问

您必须是服务器管理员才能在服务器或站点级别更改来宾帐户设置。

**注意：**为站点启用来宾用户可以将同时存在的潜在 Viewer（查看者）数量增加到超过预期的用户列表范围。管理视图“状态”\>“到视图的流量”可帮助您对活动进行衡量。

1. 在站点菜单中，单击**“管理所有站点”**，然后单击“设置”\>“常规”。
2. 对于“来宾访问”，请选中或清除**“启用来宾访问”**。
3. 单击**“保存”**。

这将会在所有站点上启用来宾用户。您可以随后转到特定站点的相同设置。为站点拒绝来宾访问：

1. 在站点菜单中，选择一个站点。
2. 单击“设置”，并在“常规”选项卡上清除“为此站点启用来宾访问”复选框。

如果在部分或全部站点上启用了来宾帐户，而您在服务器级别关闭来宾访问，则也会为所有站点关闭来宾访问。

注意：您可以在服务器或站点级别关闭来宾用户访问；但您无法移除该用户。因此，尽管没有人能在不登录服务器的情况下访问数据或视图，但来宾用户仍会出现在站点用户列表和您已向其中添加了来宾用户的组的组列表中。

## 其他来宾帐户特征

来宾用户的独特性表现在以下其他几个方面：

- 作为单一用户帐户，来宾用户表示访问 Tableau 视图的所有未验证用户。
- 来宾帐户在启用之后是“所有用户”组的成员。
- 您可以添加该帐户作为站点上其他组的成员。
- 您不能编辑该帐户，或选择其作为内容资源的所有者。
- 不允许该帐户保存自定义视图。
- 不能在用户筛选器中使用来宾。
- 您无法删除该帐户；不过，您可以通过清除上面步骤中描述的复选框来关闭对该帐户的访问。