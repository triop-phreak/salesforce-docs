---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d201dc72560e783f3578fd114f6476d023d0204e3ab3fd471b508d53b5a6b311
title: 管理凭据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/manage_stored_credentials.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/manage_stored_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bf28aeba2886b0734d54f11020c7c5f3af0e086e7fa30eb99c988103c80a089f
description: Manage saved credentials for data connections on your account settings page.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 为数据连接管理保存的凭据

利用保存的凭据，您可以连接到数据源，而不会提示您输入凭据。为连接保存的凭据可以是 Oauth 访问令牌或其他凭据，例如用户名和密码。您可以在帐户设置页面上管理保存的凭据。

在 Tableau Server 上，如果您的服务器管理员允许您保存凭据，您可以在“我的帐户设置”页面上的“保存的凭据”部分找到并管理这些凭据。如果您没有看到“保存的凭据”部分，请咨询您的管理员，了解有关允许保存凭据的信息。有关详细信息，请参见[允许已保存访问令牌](https://help.tableau.com/current/server/zh-cn/allow_saved_tokens.htm)。

**注意**：在 Web 上编辑 Tableau Prep 流程时，系统可能仍会提示您重新进行身份验证。

## 使用保存的凭据测试连接

如果连接器支持测试功能，您可以使用保存的凭据测试连接。

1. 登录到 Tableau Server 或 Tableau Cloud，显示您的“帐户设置”页面。
2. 在“保存的凭据”部分，选定要测试的已存储连接旁边的“测试”链接。

此测试确认 Tableau Cloud 或 Tableau Server 可以使用这个对应的已保存凭据访问您的帐户。如果测试成功，但您无法通过此托管连接访问数据，请确认您为此连接提供的凭据可以访问您的数据。

举例来说，如果您意外地使用您的个人 Gmail 帐户创建了连接，但使用其他帐户来访问 Google Analytics 数据库，则您需要删除保存的凭据，并使用相应的 Gmail 帐户登录到数据。

## 更新保存的凭据

在为您的站点配置自定义 OAuth 客户端后，为了帮助确保从现有 Tableau 内容中不间断地访问数据，我们建议您更新保存的凭据。若要更新保存的凭据，您可以删除特定连接器之前保存的凭据，然后重新添加。

当您再次添加保存的凭据时，新的和现有的 Tableau 内容都将使用您的服务器管理员配置的自定义 OAuth 客户端访问数据。有关自定义 OAuth 客户端的详细信息，请参见[为站点配置自定义 OAuth](https://help.tableau.com/current/server-linux/zh-cn/protected_auth.htm#custom_oauth_server)。

1. 登录到 Tableau Server，并导航到“我的帐户设置”页面。
2. 在“保存的数据源凭据”下，执行以下操作：
    
    1. 单击已保存连接器凭据旁边的“删除”。
    2. 在同一个连接器旁边，单击“添加”并按照提示进行操作，以 1) 连接到您的站点管理员通知您的自定义 OAuth 客户端，以及 2) 保存最新的凭据。

## 清除所有已保存凭据

如果选择“清除所有保存的凭据”，则会从您的用户帐户中移除以下各项：

- 您的帐户中存储的连接的所有已保存凭据。
    
    **警告：**如果这些保存的凭据中的任一个与已发布的工作簿或数据源一起存储，则删除它们也会删除对这些位置的数据源的访问权限。实际上，这就像是在任何使用受影响已保存凭据的地方“换锁”。
- 您用于访问连接到它们的已发布数据提取或工作簿的密码。

## 移除保存的凭据

若要移除 Tableau 的数据访问权限，请从帐户中删除关联的已保存数据凭据。删除凭据之后，下次访问数据时您将需要登录。这将创建一个新的已保存凭据。

您的管理员可能选择为所有用户使用相同的共享凭据来连接到数据源。如果是这种情况，保存的凭据将与所有用户的数据连接关联，并且不会显示在您的“帐户设置”页面上的“保存的凭据”下。

**注意：**如果您是 Tableau Server 用户并且无法删除保存的凭据，请询问您的管理员，确认他们是否可能在服务器设置中清除了“Allow users to save data source access tokens”（允许用户保存数据源访问令牌）选项。