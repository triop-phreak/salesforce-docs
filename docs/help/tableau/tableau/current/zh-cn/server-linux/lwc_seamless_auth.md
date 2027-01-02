---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 245bc81cd514aa3bbdacc0ecb73f426d1af8e4fb5af716efdcb31b4779e50047
title: 使用令牌身份验证配置 Tableau Lightning Web 组件和单点登录 (SSO)
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/lwc_seamless_auth.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/lwc_seamless_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 837046c03518e78da804eeafe5e2b11f5ff4ea146016b14351072a46309ae368
description: Configure Tableau Lightning web components and SSO with token authentication.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 使用令牌身份验证配置 Tableau Lightning Web 组件和单点登录 (SSO)

Tableau Lightning Web 组件 (LWC) 允许 Salesforce 客户将 Tableau 视图和 Tableau Pulse 指标拖放到 Salesforce Lightning 页面上。

- Tableau 视图组件允许您从 Tableau Cloud 或 Tableau Server 添加嵌入视图。
- Tableau Pulse 组件允许您添加来自 Tableau Cloud 的嵌入式 Tableau Pulse 指标。

Tableau LWC 无缝身份验证允许您使用已连接应用可信令牌查看 Tableau 内容，而无需登录。无缝身份验证对于 Tableau 视图 LWC 是可选的，对于 Tableau Pulse LWC 是必需的。

> [!IMPORTANT]
> 
> **重要信息**：  
> • [Salesforce 控制台](https://help.salesforce.com/s/articleView?id=sf.console2_about.htm&type=5)应用程序不支持使用 Tableau Lightning Web 组件。  
> • 案例记录页面不支持将 Tableau Lightning Web 组件与 Chatter 电子邮件一起使用。

## 添加可信 URL

您想要添加到 Lightning 页面的 Tableau 视图或 Pulse URL 必须以可信 URL 的形式添加。

1. 从您的 Salesforce 应用中，选择右上角的齿轮，然后选择“Setup”（设置）。
2. 在左侧导航窗格的“快速查找”搜索栏中输入“可信 URL”。
3. 选择“可信 URL”设置页面。
4. 选择“新的可信 URL”。
5. 按照设置页面上的说明输入“API 名称”和“URL”。**注意**：URL 必须以 https:// 开头
6. 对于“CSP 上下文”，选择“全部”。
7. 对于“CSP 指令”，请选中所有复选框。
8. 选择“保存”。

## 为 Tableau LWC 启用无缝身份验证

Tableau 视图和 Tableau Pulse LWC 可在 Lightning App Builder 中使用，无需任何配置。但是，Tableau Pulse LWC 需要令牌身份验证才能运行。

### 配置 Salesforce 设置

以下步骤只需由一名 Salesforce 管理员完成一次：

1. 从您的 Salesforce 应用程序中，选择右上角的齿轮，然后选择“设置”。
2. 在左侧导航窗格的“Quick Find”（快速查找）搜索栏中输入“Tableau”。
3. 选择“Tableau Embedding”设置页面。
4. 选中“打开基于令牌的单点登录身份验证”复选框。
    
    **注意**：必须选中此复选框才能配置 Tableau Pulse LWC。对于 Tableau View LWC，您可以选择不设置令牌身份验证，而是在组件加载时手动登录。  
      
    若要在 Mobile 上使用 Tableau View LWC，您必须打开基于令牌的身份验证并设置无缝身份验证。
5. 对于“选择 Tableau 用户身份”字段，设置组织级别用户字段以对 Tableau 中的用户进行身份验证。您必须选择与 Tableau 用户名对应的 Salesforce 用户字段。下拉列表显示当前用户的字段值，如果未定义值，则显示 null。如果没有任何用户字段与 Tableau 用户名匹配，请选择一个空字段（例如，联合 ID 或自定义字段）。然后，使用您的用户的 Tableau 用户名填充空字段。
    
    **注意**：Tableau 用户身份字段设置适用于所有用户，不需要单独设置。
6. 保存所做的更改。
7. 如果您是 Tableau 管理员，请在下一部分中配置 Tableau 设置时保持 Salesforce 设置“Tableau 嵌入”选项卡打开。如果您不是管理员，请与您的 Tableau 管理员共享问题 URL 和 JWKS URI。

> [!TIP]
> 
> **提示**：Tableau 用户身份字段设置适用于所有用户，不需要单独设置。

### 配置 Tableau 设置

在一个选项卡中，打开 Salesforce 组织中的 Tableau Embedding 设置页面。在另一个选项卡中，转到您的 Tableau 站点并按照这些说明设置已连接应用。

对于 Tableau Server，执行以下步骤：

1. 以 Tableau Server 管理员身份登录到 Tableau 服务管理器 (TSM) Web 界面。
2. 导航到“用户身份和访问”，然后选择“授权服务器”选项卡。
3. 选中“为嵌入内容启用 OAuth 访问权限”复选框。
4. 输入“问题 URL”和“JWKS URI”，您可以在 Salesforce 组织的 Tableau Embedding 设置页面上找到这两项。使用 Salesforce 组织设置页面上的“复制”按钮复制颁发者 URL 值，然后将其粘贴到 TSM Web 界面。对 JWKS URI 值重复此过程。

**注意**：JWKS URI 字段在 TSM Web 界面中标记为可选，但使用 Tableau LWC 无缝身份验证需要该值。Tableau Server 需要能够访问 JWKS URI 才能成功进行无缝身份验证。

6. 选择“保存未完成的更改”。
7. 在页面的右下角选择“未完成的更改”，然后选择“应用更改并重新启动”以停止并重新启动 Tableau Server。

有关详细信息，请参见[向 Tableau Server 注册您的 EAS](https://help.tableau.com/current/server/zh-cn/connected_apps_eas.htm#step-2-register-your-eas-with--tableau-server)。

对于 Tableau Cloud，执行以下步骤：

1. 打开 Tableau 的“设置”页面，然后选择“已连接应用”选项卡。
2. 从“新已连接应用”下拉列表中，选择“OAuth 2.0 Trust”。
3. 在“创建已连接应用”对话框中，输入“问题 URL”和“JWKS URI”，您可以在 Salesforce 组织的 Tableau View Embedding 设置页面上找到这两项。使用 Salesforce 组织设置页面上的“复制”按钮复制颁发者 URL 值，然后将其粘贴到 Tableau 设置页面。对 JWKS URI 值重复此过程。

> [!IMPORTANT]
> 
> **重要信息：** “创建已连接应用”对话框将 JWKS URI 字段标记为可选，但使用 Tableau LWC 无缝身份验证需要该值。

5. 选中“启用已连接应用”复选框。
6. 选择“创建”。

**注意：**“已连接应用程序”被命名为“外部授权服务器”。

有关详细信息，请参见[向 Tableau Cloud 注册您的 EAS](https://help.tableau.com/current/online/zh-cn/connected_apps_eas.htm?_gl=1*1rfpjn7*_ga*NDAxMzE5Mi4xNjg5ODczMzE5*_ga_8YLN0SNXVS*TmVlZHMgR1RNIENvbmZpZ3VyYXRpb24uMi4xLjE2ODk4ODkwMDAuMC4wLjA.#step-2-register-your-eas-with--tableau-cloud)。

如果要为此站点创建主机映射，请将“已连接应用”选项卡保持打开状态。您可以使用此页面的 URL 和“复制站点 ID”按钮来填充以下部分中的主机映射字段。

## 允许捕获用户属性（仅限 Tableau Cloud）

若要将[用户属性函数](https://help.tableau.com/current/online/zh-cn/lwc_uaf.htm)与 Tableau LWC 一起使用，您必须在身份验证工作流中启用访问。

1. 打开 Tableau 的“设置”页面，然后选择“身份验证”选项卡。
2. 导航至“在身份验证工作流程中控制用户访问”部分。
3. 选中“在身份验证工作流中启用用户属性捕获”复选框。

## 设置或编辑主机映射

在设置 Tableau LWC 时，了解主机映射和站点 ID 的工作方式以及身份验证选项如何影响配置非常重要。

主机映射是可选的，但对于初次使用的用户来说是一项有用的功能，因为它允许用户避免在组件面板中输入站点 ID。本质上，它将特定 Tableau 站点映射到其对应的站点 Id，因此当有人嵌入来自具有现有主机映射的站点的视图时，他们无需手动输入站点 ID。如果同时指定了主机映射和站点 ID，则主机映射优先。

对于身份验证：

- **Tableau 服务器范围身份验证**不应自动添加站点 ID。
- **Tableau 站点范围身份验证**应添加站点 ID 以确保正确访问。

按照以下步骤创建或编辑主机映射。

### 创建新的主机映射

1. 从您的 Salesforce 应用中，选择右上角的齿轮，然后选择“Setup”（设置）。
2. 在左侧导航窗格的“Quick Find”（快速查找）搜索栏中输入“Tableau”。
3. 选择“Tableau Embedding”设置页面。
4. 从“Tableau 主机映射”部分，选择“新建”。
5. 填写主机映射详细信息：
    
    1. **Tableau 站点 URL**：输入要映射的 Tableau 站点的 URL。URL 应包含站点名称，除非它是使用“默认”站点的本地安装。
        
        Tableau 站点 URL 应类似于以下各项之一：
        
        - `https://<CloudPOD>.online.tableau.com/#/site/SITENAME/`
        - `https://<CloudPOD>.online.tableau.com/#/site/SITENAME/Home`
        - `https://<CloudPOD>.online.tableau.com/#/site/SITESAML/connectedApplications`
    2. **Tableau 站点 ID**：输入要映射的 Tableau 站点的站点 ID。您可以使用“已连接应用”设置页面或“共享”对话框上的“复制站点 ID”按钮。
    3. **Tableau 站点主机类型**：选择“Tableau Cloud”、“Tableau Server（站点级 EAS）” 或 “Tableau Server（服务器范围的 EAS）”。
    
    **注意**：如果要为此站点创建主机映射，请将“已连接应用”选项卡保持打开状态。您可以使用此页面的 URL 和“复制站点 ID”按钮来填充以下部分中的主机映射字段。
6. 选择“保存”。或者，如果要返回 Tableau 嵌入设置页面而不保存，请选择“取消”。

### 编辑主机映射

**注意**：如果您保存了版本 254.10 之前中的主机映射，则必须更新 Tableau 主机类型。有关详细信息和补救说明，请参见[更新已保存的 Tableau 主机映射的主机类型](#Update)。

您可以更新现有映射的站点 ID 和主机类型。如果您需要更改站点 URL，请删除现有映射，然后使用正确的 URL 创建一个新映射。

1. 在 Salesforce 应用 Tableau 嵌入设置页面中，选择现有主机映射旁边的“编辑”。
2. 根据需要编辑“Tableau 站点 ID”或“Tableau 站点主机类型”字段。
3. 选择“保存”。或者，如果要返回 Tableau 嵌入设置页面而不保存，请选择“取消”。

## 创建用户属性声明定义

您可以将用户属性函数 (UAF) 与 Tableau 视图和 Pulse Lightning Web 组件 (LWC) 一起使用，根据查看可视化项的用户的属性显示特定数据。有关详细信息，请参见[将用户属性函数 (UAF) 与 Tableau Lightning Web 组件一起使用](https://help.tableau.com/current/online/zh-cn/lwc_uaf.htm)。

## 使用 Lightning 应用程序生成器将 Tableau LWC 添加到 Lightning 页面

Tableau LWC 仅在“应用”、“主页”和“记录”Lightning 页面上可用。有关 Lightning 页面类型和使用 Lightning 应用程序生成器的详细信息，请参阅 Salesforce 帮助中的“Lightning 应用程序生成器”。

**注意：**案例记录页面不支持将 Tableau Lightning Web 组件与 Chatter 电子邮件一起使用。

若要将 Tableau 视图或 Tableau Pulse LWC 添加到现有 Lightning 页面，请执行以下步骤：

1. 导航到要编辑的 Lightning 页面。
2. 选择右上角的齿轮图标。
3. 选择“编辑页面”。
4. 继续执行下面的**“将 Tableau LWC 添加到 Lightning 页面”**部分。

若要将 Tableau 视图或 Tableau Pulse LWC 添加到新的 Lightning 页面，请执行以下步骤：

1. 从您的 Salesforce 应用中，选择右上角的齿轮，然后选择“Setup”（设置）。
2. 在左侧导航窗格的“快速查找”搜索栏中输入“Lightning 应用程序生成器”。
3. 选择“Lightning 应用程序生成器”设置页面。
4. 选择“新建”。
5. 选择要创建的页面类型。Tableau LWC 在“应用”、“主页”和“记录”页面上可用。
6. 选择“下一步”。
7. 输入名称并选择新页面的布局，然后选择“完成” 。

### 将 Tableau LWC 添加到 Lightning 页面

1. 从页面左侧的“组件”列表中，将 Tableau 视图或 Tableau Pulse 组件拖放到页面上。
2. 配置 LWC：
    - [配置 Tableau 视图 Lightning Web 组件](https://help.tableau.com/current/online/zh-cn/lwc_tableau_view.htm)
    - [配置 Tableau Pulse Lightning Web 组件](https://help.tableau.com/current/online/zh-cn/lwc_tableau_pulse.htm)

### 保存并激活页面

1. 添加和配置 Tableau 视图或 Tableau Pulse LWC 后，选择“保存”。
2. 如果您创建了新页面，系统会提示您激活该页面，以便用户可以看到它。选择“激活”。
3. 在“激活”页面的“页面设置”选项卡上，输入名称，选择图标，然后选择您的可见性首选项。
4. （可选）在“激活”页面的“Lightning Experience”选项卡上，您可以将该页面添加到各种 Lightning Experience 应用。
5. （可选）：在“激活”页面的“移动导航”选项卡上，您可以将页面添加到移动导航菜单。
6. 选择“保存”。

## 可组合 Tableau Lightning Web 组件

Tableau Lightning Web 组件现在是可组合的，允许其嵌入到自定义 Lightning Web 组件和更灵活的页面布局中。

这使开发人员能够将 Tableau 可视化项作为 Salesforce 中更大的定制体验的一部分，而不是局限于在页面上的独立放置。该组件可以在其他 LWC 中使用，并根据应用程序逻辑动态渲染。

在可组合上下文中使用 Tableau LWC 时，请确保无缝身份验证所需的所有配置仍然到位，包括：

- 已连接应用配置
- 可信 URL
- JWT 身份验证设置
- 主机映射和用户属性函数 (UAF) 配置

可组合用法遵循与标准用法相同的身份验证和数据访问模式。

## 嵌入多个 Tableau 视图

您可以在 Salesforce Lightning 页面上嵌入多个 Tableau 视图，只要所有视图都来自同一站点。Tableau 仅支持单个会话，并且该会话特定于站点。最近授予的会话将清除前一个会话。

若要嵌入来自多个站点的 Tableau 视图，您必须创建一个特定于站点的单独 Lightning 页面。

## 适用于移动设备的 Tableau LWC 单点登录

**注意：**Tableau 视图和 Pulse LWC 在 iOS 17.2.1+ 上可用。

请考虑以下最佳实践来防止移动用户出现问题：

- Lightning 页面类型：移动用户可以访问应用程序页面和记录页面，但不能访问主页。  
    
    **注意：**记录页面必须与特定类型的记录相关联。
- 如果您为台式机和移动设备用户使用同一页面，请选择“激活”以验证 Lightning 页面是否已设置为台式机和手机外形规格的组织默认值。
- 考虑为台式机和移动设备创建单独的 Lightning 页面，以提供量身定制的视觉体验。Tableau 视图组件的高度是固定的，不会动态调整以适应不同的屏幕尺寸。
- 若要向视图中添加滚动条，请从 Tableau 视图组件属性窗格中选择“显示工具栏”。
- 对于“应用程序页面”类型，选择“激活”，然后选择“Lightning Experience”选项卡。将您的页面添加到 LightningBolt 列表，以便更轻松地在移动设备上找到该页面。
- 在移动设备上，iOS 默认情况下会阻止跨站点流量。打开您的移动设备设置，选择 Salesforce 设置，然后启用“允许跨网站跟踪”。有关详细信息，请参见[启用跨网站跟踪](https://help.salesforce.com/s/articleView?id=sf.branded_apps_cross_site_tracking.htm&type=5)。

## 使用令牌身份验证对 Tableau LWC SSO 进行故障排除

### 更新已保存的 Tableau 主机映射的主机类型

如果您保存了版本 254.10 之前中的主机映射，则必须更新 Tableau 主机类型。

1. 在“Tableau 嵌入”设置页面中，验证您保存的主机映射是否具有以下 Tableau 主机类型之一： “Tableau Cloud”、“Tableau Server（服务器范围的 EAS）”， 或者“Tableau Server（站点级 EAS）”。
2. 如果映射具有其他 Tableau 主机类型（例如 TABLEAU\_CLOUD 或 TABLEAU\_SERVER），请选择“编辑”以编辑主机映射。
3. 在“编辑 Tableau 主机映射”页面上，从 Tableau 站点主机类型下拉列表中选择适当的设置，然后选择“保存”。
4. 根据需要为所有已保存映射重复步骤 1-3。

### 验证 Salesforce 和 Tableau 配置

1. 验证 Salesforce 和 Tableau 设置中的颁发者 URL 和 JWKS URI值是否匹配，并且 JWKS URI 以 id/keys 结尾。
    
    - 对于 Tableau Cloud，在一个选项卡中打开“Salesforce 设置 Tableau Embedding”页面。在另一个选项卡中，打开“Tableau 设置已连接应用”选项卡。在“已连接应用”选项卡上，选择“外部授权服务器”，然后选择“编辑”。验证颁发者 URL 和 JWKS URI 值是否匹配，并且 JWKS URI 以 id/keys 结尾。
    - 对于 Tableau Server，在一个选项卡中打开“Salesforce 设置 Tableau Embedding”页面。然后，登录到 Tableau 服务管理器 (TSM) Web 界面，导航到“用户身份和访问”，然后打开“授权服务器”选项卡。
2. 验证主机映射：如果您已保存主机映射，请验证它是否具有正确的站点 ID 和主机类型。

### 验证 JWT 令牌

在 Tableau 视图 Lightning Web 组件属性编辑器中，选择“调试模式”以验证 JWT 令牌是否按预期工作。

1. 打开控制台日志并复制令牌。
2. 访问 [jwt.io](https://jwt.io/) 网站并将令牌粘贴到“Encoded”（编码）字段中。
3. 验证以下内容：

- 主体（“sub”）与 Tableau 用户名匹配。
- 对于 Tableau Cloud 和 Tableau Server（站点级 EAS），受众（“aud”）为“tableau: {site ID}”。  
    对于 Tableau Server（服务器范围的 EAS），受众 (“aud”) 为“tableau”。
- 范围（“scp”）包括“tableau:views:embed”和“tableau:insights:embed”。
- 颁发者（“iss”）EAS 服务器是准确的。

### 验证页面激活

有时，用户创建了 Lightning 页面，但尚未在任何地方激活或分配，因此用户无法找到它。选择“激活”以验证 Lightning 页面是否已设置为预期外形规格的组织默认值。

> [!TIP]
> 
> **提示：**调试时，将富文本组件拖放到页面上会很有帮助。添加页面类型的简短描述以及您尝试嵌入的视图 URL。这使您可以确保最终用户正在查看的页面是管理员正在编辑的页面。

### 确认 Tableau 视图 LWC 在没有无缝身份验证的情况下正常工作（仅限 Tableau 视图 LWC）

1. 在 Lightning 页面上的“Tableau 视图”窗格中，清除“启用单点登录”复选框，然后保存更改。
2. 对于 Tableau Server，请验证“站点 ID”字段是否为空。
3. 如果您在另一个选项卡中登录到 Tableau，请注销。确保导航到视图 URL 将您重定向到 Tableau 登录页面。不要登录。
4. 导航到 Lightning 页面。Tableau 视图 LWC 应显示“登录 Tableau”按钮。
5. 选择“登录 Tableau”，然后输入您的 Tableau 凭据以登录。  
    **注意：**如果视图没有加载，这表明对 Tableau 进行身份验证存在更广泛的问题。

### 错误：不再支持 LWC 组件版本（仅限 Tableau 视图 LWC）

若要解决此错误，请执行以下步骤：

1. 在“组件”列表中，搜索“Tableau”，然后将新的“Tableau 视图”组件拖放到页面上。
2. 将旧组件的 Tableau 视图窗格中的所有属性复制到新组件。
3. 选择旧组件上的删除图标。

### 错误：若要启用 Tableau Pulse LWC，请联系您的 Salesforce 管理员为 Tableau 配置无缝身份验证（仅限 Tableau Pulse LWC）

若要解决此错误，请按照此页面上的步骤**为 Tableau LWC 启用无缝身份验证**。

## 另请参见

[对已连接应用进行故障排除](https://help.tableau.com/current/online/zh-cn/connected_apps_troubleshoot.htm#)

[注册 EAS 以启用嵌入内容的 SSO](https://help.tableau.com/current/server/zh-cn/connected_apps_eas.htm)