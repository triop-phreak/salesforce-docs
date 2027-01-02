---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 348d83bcad4b1c6523a1c3d10177dc75f941ddfe59289e80888e195665499521
title: 迁移计划：站点
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/cmt-plan_servers.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_servers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd828a8f128ff28e517c955290cfbcd6b2da6f9b9dcd993cffee701ae5ec02cb
description: Sign in to source and destination sites to start a Content Migration Tool migration plan.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 迁移计划：站点

在 Tableau Content Migration Tool 中创建迁移计划时的第一步是登录到源站点和目标站点。

在规划阶段的“Sites”部分，您将登录到源站点和目标站点。您使用的用户凭据的权限管理您在创建迁移计划时看到的站点和项目。您只能迁移用户有权访问的内容。

![用于在 Tableau 中选择源和目标连接的双面板界面。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-servers.png)

## 所需的权限和许可证

用于登录到源和目标站点的用户帐户必须具有 Explorer 角色或者更高级别角色，并对要迁移的内容具有以下权限：

- 查看
- 下载工作簿/保存副本
- 可选：管理员（选择工作簿、访问用户列表）

源站点和目标站点都必须具有 Advanced Management 容量。有关详细信息，请参见[关于 Tableau Server 上的 Tableau Advanced Management](https://help.tableau.com/current/server-linux/zh-cn/itm_intro.htm)。

## 步骤 1：源

这里是迁移的起点。登录到 Tableau Server ，然后选择要用作源的_站点_。站点是在 Tableau 中创建的工作簿、数据和用户列表的独立孤岛，用于为所选用户将相关文件内容在一起。您一次只能从一个站点迁移内容。

### 登录到源站点

使用以下步骤登录到 Tableau Cloud 或 Tableau Server。有关使用单点登录和带有 MFA 的 Tableau 登录 Tableau Cloud 的详细信息，请参见[登录到 Tableau Cloud](https://help.tableau.com/current/online/zh-cn/to_signin.htm)。

1. 单击“登录到 Tableau”。
2. 在“选择连接”对话框窗口中，选择一个已保存的连接并单击“继续”。
    
    ![Tableau Cloud 的连接选择界面，带有编辑连接的选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-select-server.png)
    
    如果没有可用的连接，请单击“添加或编辑已保存连接”以添加新连接。有关详细信息，请参见[保存的连接](#saved-connections)。
3. 输入您的用户名和密码，并单击“登录”。
    
    如果针对 SAML 或单点登录配置了您的服务器，您将重定向到身份提供程序登录页面以完成身份验证过程。
4. 选择要使用的站点。
    
    ![带有搜索字段和可用站点列表的站点选择界面。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-servers-source-sites.png)

若要更改源服务器或更新您的站点选择，请单击“选择其他源”。

## 步骤 2：目标

为目标站点（要将内容迁移到其中的站点）重复登录过程。

如果要在同一 Tableau 站点上的两个项目之间迁移工作簿，则源和目标站点的登录凭据将会相同（包括服务器 URL 和站点名称）。

## 保存的连接

使用保存的连接，您可以通过创建可重用的连接来快速登录到源站点和目标站点。添加保存的连接时，您必须为您的站点指定首选登录方法。

自 2021.2 起，Content Migration Tool 支持以下登录方法：

- **个人访问令牌：**允许用户创建长期存在的身份验证令牌，以提高迁移计划的安全性、审计和自动化。个人访问令牌让用户无需在 Content Migration Tool 中进行交互式登录即可登录。有关详细信息，请参见[个人访问令牌](https://help.tableau.com/current/server-linux/zh-cn/security_personal_access_tokens.htm)。
- **基于浏览器的登录：**用户输入其凭据并通过嵌入式 Web 浏览器完成身份验证。此选项可能类似于您通常对 Tableau 进行身份验证的方式。
- **用户名和密码登录：**用户通过 Content Migration Tool 而不是嵌入式浏览器窗口进行身份验证。此选项使用 Tableau REST API 将凭据传递给服务器。您可以使用用户名和密码登录对版本 2020.3 之前创建的迁移计划进行身份验证，以及排除阻止使用基于浏览器的登录的问题。

### 添加或编辑已保存的连接

指向“Add or edit saved connections”的链接将显示在 Content Migration Tool 底部，并在登录源站点和目标站点时显示。单击此链接将打开“Manage Tableau Connections”窗口。

![Tableau 连接管理窗口，其中包含个人访问令牌、基于浏览器的登录以及用户名和密码登录选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-connections.png)

使用以下步骤添加保存的连接：

1. 在“管理 Tableau 连接”窗口中，单击“新建连接”，或选择现有连接进行更改。
2. 输入“连接名称”（用于描述您的服务器的名称）和“服务器 URL”。
    
    如果您不包括服务器 URL 的前缀，则 Content Migration Tool 将使用 `http://`。
3. 选择适用于您的连接的登录方法。
    
    如果您使用个人访问令牌，请参见[添加包含个人访问令牌的已保存连接](#add-saved-connections-with-personal-access-tokens)。
4. 单击“保存”。

创建保存的连接后，下次登录源站点和目标站点时，它会列在“选择连接”窗口中。

### 添加包含个人访问令牌的已保存连接

添加包含个人访问令牌的已保存连接需要比其他登录方法更多的信息。您需要在源站点和目标站点上创建一个新的个人访问令牌才能开始。个人访问令牌不应在应用程序之间共享。有关详细信息，请参见[个人访问令牌](https://help.tableau.com/current/server-linux/zh-cn/security_personal_access_tokens.htm)。

创建个人访问令牌

1. 在 Web 浏览器中，登录到您的 Tableau 站点。
2. 在页面顶部，单击个人资料图片或姓名首字母缩写，然后选择“我的帐户设置”。
3. 在“个人访问令牌”下的“令牌名称”字段中输入令牌的描述性名称，然后单击“创建新令牌”。
4. 在出现的窗口中，单击“复制到剪贴板”，然后关闭窗口。
5. 将令牌密文粘贴到文件中。将该文件存储在一个安全位置。

添加个人访问令牌

1. 在 Content Migration Tool 中，单击“添加或编辑保存的连接”。
2. 在“管理 Tableau 连接”窗口中，输入“连接名称”和“服务器 URL”。
    
    如果要连接到 Tableau Cloud，则必须输入站点的完整 pod URL。例如，`https://10ay.online.tableau.com`。登录到 Tableau Cloud 后，您的 pod 将显示在站点 URL 的第一部分。
3. 输入上一节中创建个人访问令牌时获得的个人访问令牌名称和个人访问令牌密文。
4. 在“站点名称”字段中，输入出现在 URL 中的站点名称，不带空格。这与友好站点名称不同。例如，“站点 A”在浏览器 URL 中将是“sitea”。
5. 单击“保存”。

## 步骤 3：继续下一步

成功登录源站点和目标站点后，单击“Next”以继续执行规划阶段的[迁移计划：源项目](https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_source_projects.htm)部分。

## 谁可以执行此操作

具有 Explorer 角色或更高级别角色的 Tableau 站点用户。为了迁移内容，您必须在源站点上具有工作簿的**“查看”**和**“下载”/“保存副本”**能力，并在目标站点上具有目标项目的**“查看”**和**“发布”**能力。有关详细信息，请参见[权限](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm)。