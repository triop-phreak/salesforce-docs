---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86f4baaa29b0ba82469859a8d9c8c6667511b2dc1f21eb173622056ff6f688d6
title: 使用 OAuth 2.0 信任配置已连接应用
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/connected_apps_eas.md
canonical_url: https://help.tableau.com/current/online/zh-cn/connected_apps_eas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79070af3a2e65413f3d8b2af2898742f5250e345e179bbb00035d286fcbf0248
description: Configure connected apps with OAuth 2.0 trust by registering an external authorization server.
---
[跳转到主要内容](#main-content)

# 使用 OAuth 2.0 信任配置已连接应用

作为 Tableau Cloud 站点管理员，您可以使用 OAuth 2.0 标准协议注册一个或多个外部授权服务器 (EAS) 以在 Tableau Cloud 站点和 EAS 之间建立信任关系。

**重要信息：**

- 本主题中的某些过程需要使用第三方软件和服务进行配置。我们已尽最大努力验证用于在 Tableau Cloud 上启用 EAS 功能的过程。但是，第三方软件和服务可能会发生变化，或者您的组织可能会有所不同。如果遇到问题，请参考第三方文档以获得权威的配置详细信息和支持。
- 为了使会话令牌有效，外部应用程序和托管外部应用程序的服务器的时钟必须设置为协调世界时 (UTC)。如果任何一个时钟使用不同的标准，连接的应用软件将不被信任。

## Tableau 已连接应用如何与 OAuth 2.0 信任配合使用

Tableau Cloud 站点和外部应用程序之间的信任关系通过 JSON Web Token (JWT) 标准中的身份验证令牌建立和验证。

在外部应用程序中加载嵌入的 Tableau 内容时，将使用授权代码流程 OAuth 流程。用户成功登录到其 IdP 后，将会自动登录到 Tableau Cloud。按照下面描述的步骤将您的 EAS 注册到 Tableau Cloud 站点。

### 已连接应用的关键组件

已连接应用的以下组件与外部应用程序中的 JWT 一起工作，以验证用户身份并显示嵌入的内容。

- **外部授权服务器 (EAS)：**该服务器（通常是您的 IdP）充当用户和外部应用程序之间的接口。服务器对用户进行身份验证并授权其访问受保护的 Tableau 内容。
- **颁发者 URL：**唯一标识 EAS 实例的 URL。

### 已连接应用工作流程

#### 嵌入工作流

下图说明了外部授权服务器 (EAS)、外部应用程序（Web 服务器及网页）和 Tableau 已连接应用之间的身份验证工作方式。

![](/tableau/current/zh-cn/online/zh-cn/Img/connectedapp_how_EAS.png)

1. **用户访问网页：**当用户访问网页上的嵌入内容时，网页会向外部应用程序发送 GET 请求。
2. **外部应用程序将请求重定向到 EAS：**外部应用程序通过重定向到外部授权服务器 (EAS)的网页进行响应。
3. **用户使用 EAS 进行身份验证：**用户使用 EAS 进行身份验证和授权。
4. **EAS 使用授权代码响应网页：** EAS 使用授权码响应页面并重定向回网页。
5. **EAS 将授权代码转换为 JWT：**网页调用 EAS 将授权代码转换为 JWT，网页将 JWT 放入嵌入式内容的 URL 中。
6. **网页向 Tableau 请求内容：**网页加载 iFrame 并向 Tableau 发送 GET 请求。
7. **Tableau 验证令牌：**Tableau 使用签名验证 URL 中的 JWT，使用内容进行响应，并尊从 JWT 中定义的嵌入范围。

## 创建已连接应用

### 步骤 1：开始之前

若要将 EAS 注册到您的 Tableau Cloud 站点，您必须已配置 EAS。此外，EAS 必须发送包含下表中列出的已注册声明和标头的有效 JSON Web 令牌 (JWT)。

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">声明</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">名称</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">描述或必需值</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">“<code>kid</code>”</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">键 ID</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">必需（在标题中）。来自身份提供程序的唯一密钥标识符。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">“<code>iss</code>”</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">颁发者</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">必需（在标题中或作为声明）。标识受信任的已连接应用及其签名密钥的唯一颁发者 URI（在 HTTPS 中）。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">“<code>alg</code>”</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">算法</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">必需（在标题中）。JWT 签名算法。javadoc.io 文档的 <a href="https://www.javadoc.io/doc/com.nimbusds/nimbus-jose-jwt/2.21/com/nimbusds/jose/JWSAlgorithm.html" target="_blank">Class JWSAlgorithm</a> 页面中列出了支持算法名称。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">“<code>sub</code>”</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">使用者</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">经过身份验证的 <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> 用户的用户名（电子邮件地址）。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">“<code>aud</code>”</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">受众</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>值必须是：“<code>tableau</code><code>:&lt;site_luid&gt;</code>”</p><div><p>若要获得站点 LUID，您可以使用 Tableau REST API 的<a href="https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref.htm#sign_in">登录</a>方法或按照下面的步骤复制站点 ID。<b>注意：</b>在复制站点 ID 之前，您必须使用<a href="#step2">此处</a>描述的过程注册一个 EAS。<br></p><ol><li value="1">选择<span class="uicontrol">“设置”</span>&gt;<span class="uicontrol">“已连接应用”</span>，然后选择<span class="uicontrol">“外部授权服务器”</span>已连接应用。</li><li value="2"><p>单击<span class="uicontrol">“复制站点 ID”</span>按钮。</p><p><img src="https://help.tableau.com/current/online/zh-cn/Img/connectedapp_eas_button_luid.png" alt="外部授权服务器的详细信息，带有复制站点 ID 的按钮。"></p></li></ol></div></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">“<code>exp</code>”</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">到期时间</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>有效的 JWT 不得过期。JWT 的过期时间 (UTC) 必须在最长有效期（即 10 分钟）内。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">“<code>jti</code>”</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT ID</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">JWT ID 声明为 JWT 提供唯一标识符，并且区分大小写。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">“<code>scp</code>”</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">范围</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>对于<i>嵌入工作流</i>，支持的值包括：</p><p>“<code>tableau:views:embed</code>”<br>“<code>tableau:views:embed_authoring</code>”<br>“<code>tableau:metrics:embed</code>”（于 2023 年 10 月已停用 (Tableau 2023.3)）<br>“<code>tableau:ask_data:embed</code>”（于 2024 年 2 月已停用 (Tableau 2024.1)）</p><p><b>注意：</b></p><ul><li>值必须作为列表类型传递。</li><li>对于 <code>tableau:views:embed</code>，范围遵循已在 <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> 中配置的用户权限，并允许用户与嵌入视图中的工具进行交互（如果在原始视图中可用）。</li><li>我们建议嵌入代码排除工具栏参数。有关详细信息，请参见下面的<a href="#known_issues" class="xref">已知问题（仅限嵌入工作流）</a>。</li></ul><p>对于 <i>REST API 授权工作流</i>，请参见<a href="https://help.tableau.com/current/online/zh-cn/connected_apps_scopes.htm#scopes" class="xref">支持 JWT 授权的 REST API 方法</a>。</p><p>对于<i>使用 REST API 进行身份验证的元数据 API 工作流</i>，唯一支持的范围是 <code>tableau:content:read</code>。</p><p>对于<i>使用 REST API 进行身份验证的 VizQL Data Service 工作流</i>，唯一支持的范围是 <code>tableau:viz_data_service:read</code>。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>https://tableau.com/oda</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">按需访问 - 声明（启用功能）</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">仅适用于<i>嵌入工作流</i>。<p>值必须是“<code>true</code>”，并且必须指定一个或多个 Tableau Cloud 组（请参见下一行）。有关详细信息，包括诸如“嵌入分析”或“基于容量的 Viewer（查看者）块”许可证之类的先决条件，请参见 Tableau Embedding API v3 帮助中的<a href="https://help.tableau.com/current/api/embedding_api/zh-cn/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">自定义和控制数据访问</a>页面。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2"><code>https://tableau.com/groups</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">按需访问 - 声明（指定组名称）</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">仅适用于<i>嵌入工作流</i>。<p>值必须与 Tableau Cloud 中的一个或多个组的名称匹配。有关详细信息，包括诸如“嵌入分析”或“基于容量的 Viewer（查看者）块”许可证之类的先决条件，请参见 Tableau Embedding API v3 帮助中的<a href="https://help.tableau.com/current/api/embedding_api/zh-cn/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">自定义和控制数据访问</a>页面。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">动态组成员身份</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">仅适用于<i>嵌入工作流</i>。<p>值必须与 Tableau Cloud 中的一个或多个组的名称匹配。有关详细信息，请参见<a href="https://help.tableau.com/current/online/zh-cn/to_add_users_groups.htm#assertions" class="xref">使用断言的动态组成员身份</a>。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">（用户属性）</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">（用户属性值）</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>仅适用于<i>嵌入工作流</i>。</p><p> 您可以在 JWT 中包含用户属性。然后，当在嵌入内容中使用用户属性函数时，Tableau 会检查经过身份验证的用户的上下文并确定哪些数据可以在运行时显示。</p><p><b>注意：</b></p><ul><li><p>查看 <a href="https://help.tableau.com/current/api/embedding_api/zh-cn/docs/embedding_api_user_attributes.html#known-issues" target="_blank">Tableau Embedding API v3</a> 帮助以了解可能影响您的工作流程的<i>已知问题</i>和<i>限制</i>。</p></li><li>为了使用户属性起作用，1) 您必须启用<span class="uicontrol">“在身份验证工作流程中控制用户访问”</span>设置，并且 2) 内容作者必须创建一个<a href="https://help.tableau.com/current/pro/desktop/zh-cn/functions_functions_user.htm#user_attributes" target="_blank">用户属性函数</a>。</li><li>用户属性区分大小写。</li></ul></td></tr></tbody></table>

**注意：**上述 JWT 声明记录在 Internet 工程任务组 (IETF) 组织分发的文档中的[注册声明名称](https://datatracker.ietf.org/doc/html/rfc7519#section-4.1)部分。

### 步骤 2：向 Tableau Cloud 注册您的 EAS

通过向 Tableau Cloud 注册您的 EAS，您可以在 EAS 和 您的Tableau Cloud站点之间建立信任关系。这意味着当用户访问嵌入在您的外部应用程序中的 Tableau 内容时，他们将被重定向以使用 IdP 进行身份验证。EAS 生成身份验证令牌，该令牌会传递给 Tableau Cloud 进行验证。在验证信任关系后，授予用户对嵌入内容的访问权限。

**注意：**某些 EAS 支持显示同意对话框的选项，该对话框要求用户批准应用程序访问 Tableau 内容。为确保您的用户获得最佳体验，我们建议您将 EAS 配置为代表用户自动同意外部应用程序的请求。

1. 以站点管理员身份登录 Tableau Cloud。
2. 从左侧窗格中，选择“设置”\>“已连接应用”。
3. 单击“新建已连接应用”按钮下拉箭头，并选择“OAuth 2.0 信任”。
4. 在“创建已连接应用”对话框中，执行以下操作：  
    1. 在“名称”文本框中，输入已连接应用的名称。
    2. 在“颁发者 URL”文本框中，粘贴 EAS 的颁发者 URL。
    3. 选择“启用已连接应用”。出于安全考虑，已连接应用在创建时默认设置为禁用。
    4. 完成后，单击“创建”按钮。
    ![用于创建已连接应用的表单，其中包含名称、URL 和用于启用应用的复选框。](/tableau/current/zh-cn/online/zh-cn/Img/connectedapp_create_eas.png)
5. 创建已连接应用后，复制已连接应用的站点 ID。站点 ID 用于上面步骤 1 中描述的 JWT 的“aud”（受众）声明。
    
    ![外部授权服务器的详细信息，带有复制站点 ID 的按钮。](/tableau/current/zh-cn/online/zh-cn/Img/connectedapp_eas_button_luid.png)

### 步骤 3：后续步骤

#### 对于嵌入工作流

将您的Tableau Cloud站点配置为使用您的 EAS 后，您必须将嵌入代码添加到您的外部应用程序。确保在外部应用程序调用的 Web 组件中包含 EAS 生成的有效 JWT，如步骤 1 中所述。

有关嵌入 Tableau 内容的详细信息，请参见以下主题：

- 使用 [Tableau Embedding API v3](https://help.tableau.com/current/api/embedding_api/zh-cn/index.html) 嵌入 Tableau 内容。
- 有关基于属性的访问控制 (ABAC)、按需访问和动态组成员身份的用户属性，请参见 Tableau Embedding API v3 中的[自定义和控制数据访问](https://help.tableau.com/current/api/embedding_api/zh-cn/docs/embedding_api_user_attributes.html)。
- 嵌入指标，请参见 Tableau 帮助中的[将指标嵌入网页](https://help.tableau.com/current/pro/desktop/zh-cn/embed_metrics.htm)主题。（在 2023 年 10 月版 (Tableau 2023.3) 中，Tableau 停用了嵌入指标的功能。）

**注意：**为了让用户在访问嵌入式内容时成功进行身份验证，浏览器必须配置为允许第三方 Cookie。

##### 使用嵌入域白名单控制内容的嵌入位置

从 2023 年 6 月（Tableau 2023.2） 开始，您和您的用户可以使用 Tableau REST API 中的“更新站点嵌入设置”方法来控制是否可以不受限制地嵌入 Tableau 内容或限制为某些域。

默认情况下，`unrestrictedEmbedding` 站点嵌入设置设为 `true` 以允许不受限制的嵌入。或者，您和您的用户可以将廖设置设为 `false`，并使用 `allowList` 参数指定可以嵌入外部应用程序中的 Tableau 内容的域。

有关详细信息，请参阅以下一项或两项：

- Tableau REST API 帮助中的[更新站点的嵌入设置](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_site.htm#update_embedding_settings_for_site)
- Tableau 嵌入 API v3 帮助中 [Tableau 站点的嵌入设置](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_site.html#about-tableau-site-settings-for-embedding)。

#### 对于 REST API 授权工作流

配置 JWT 后，您必须将有效的 JWT 添加到 REST API 登录请求以进行授权访问。有关详细信息，请参见[已连接应用的访问范围](https://help.tableau.com/current/online/zh-cn/connected_apps_scopes.htm)。

#### 对于元数据 API 工作流

配置 JWT 后，您必须将有效的 JWT 添加到 REST API 登录请求。有关详细信息，请参见[已连接应用的访问范围](https://help.tableau.com/current/online/zh-cn/connected_apps_scopes.htm)。

#### 对于 SCIM 工作流的外部令牌

配置 JWT 后，您必须配置 SAML 身份验证并启用 SCIM 功能。有关详细信息，请参见[使用 OAuth 2.0 信任配置已连接应用](#scim)。

### 已知问题（仅限嵌入工作流）

使用已连接应用时存在一些已知问题，这些问题将在未来版本中解决。

- **工具栏功能：**当嵌入式内容定义了工具栏参数时，并非所有工具栏功能都可以使用。为了解决此问题，我们建议您像下面的示例一样隐藏工具栏参数。
    
    <tableau-viz id='tab-viz' src='https://online.tableau.com/t/<your\_site>/...'
    	toolbar='hidden'>
    </tableau-viz>

- **已发布数据源：**将不会显示设置为提示用户提供数据库凭据的已发布数据源。为了解决此问题，如果可能，我们建议数据源所有者改为嵌入他们的数据库凭据。

### 疑难解答

当嵌入内容无法在您的外部应用程序中显示或 Tableau REST API 授权失败时，您可以使用浏览器的开发人员工具来检查和识别可能与您的Tableau Cloud站点上启用的 EAS 功能相关联的错误代码。

请参阅下表以查看错误代码和潜在解决方案的描述。

<table style="width: 90%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">错误代码</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">摘要</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">描述</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">潜在的解决方案或解释</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SYSTEM_USER_NOT_FOUND</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">找不到 Tableau 用户</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">若要解决此问题，请验证 JWT 中的“<code>sub</code>”（使用者）声明值是否为经过身份验证的 Tableau Cloud 用户的用户名（电子邮件地址）。此值区分大小写。<br></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">LOGIN_FAILED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">登录失败</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">此错误通常是由 JWT 中的以下声明问题之一引起的：<ul><li>“<code>exp</code>”（过期时间）超过了默认的最长有效期。若要解决此问题，请查看有效 JWT 所需的<a href="https://help.tableau.com/current/online/zh-cn/connected_apps_eas.htm#jwt" target="_blank">已注册声明</a>并确保正确的值不超过 10 分钟。</li><li>“<code>sub</code>”（使用者）正在调用未知用户。若要解决此问题，请验证“<code>sub</code>”值是否为经过身份验证的 Tableau Cloud 用户的用户名（电子邮件地址）。</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">67</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FEATURE_NOT_ENABLED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">不支持按需访问</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">仅可通过获得许可的 Tableau Cloud 站点进行按需访问。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">142</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EXTERNAL_AUTHORIZATION_SERVER_NOT_FOUND</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">找不到 EAS</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">若要解决此问题，请验证是否调用了正确的颁发者。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">143</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EXTERNAL_AUTHORIZATION_SERVER_LIMIT_EXCEEDED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">超过 EAS 限制</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">该站点已达到注册外部授权服务器 (EAS) 的最大允许数量 (1)。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">144</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">INVALID_ISSUER_URL</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">无效的颁发者 URL</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">颁发者 URL 无效或 JWT 中缺少“<code>iss</code>”（颁发者）属性。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">149</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EAS_INVALID_JWKS_URI</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">缺少 JWKS URI</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">IdP 元数据中不存在 JWKS URI，或者 Tableau 中未配置 JWKS URI。为了解决此问题，请配置有效的 JWKS URI。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">150</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EAS_RETRIEVE_JWK_SOURCE_FAILED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">检索密钥源失败</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">若要解决此问题，请验证是否正确配置了 JWKS URI。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">151</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EAS_RETRIEVE_METADATA_FAILED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">从 issuerUrl 检索元数据失败</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">若要解决此问题，请验证是否正确配置了 JWKS URI。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10081</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">COULD_NOT_RETRIEVE_IDP_METADATA</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">缺少 EAS 元数据端点</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">若要解决此问题，请验证 EAS 是否配置正确并且调用了正确的颁发者。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10082</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AUTHORIZATION_SERVER_ISSUER_NOT_SPECIFIED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">缺少颁发者</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">若要解决此问题，请验证是否调用了正确的颁发者。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10083</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BAD_JWT</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT 标头包含问题</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">JWT 标头中缺少“<code>kid</code>”（密文 IDd）或“<code>clientId</code>”（颁发者）声明。若要解决此问题，请确保包含此信息。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10084</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_PARSE_ERROR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT 包含问题</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">若要解决此问题，请验证以下各项：<ul><li>JWT 中引用的“<code>aud</code>”（受众群体）值是否使用“tableau”值。此值区分大小写。</li><li>JWT 中包含“<code>aud</code>”（受众群体）和“<code>sub</code>”（使用者）。</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10085</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">COULD_NOT_FETCH_JWT_KEYS</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT 找不到密钥</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">找不到密文。<p>若要解决此问题，请验证是否调用了正确的颁发者。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10087</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BLOCKLISTED_JWS_ALGORITHM_USED_TO_SIGN</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT 签名算法存在问题</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">若要解决此问题，您可以移除签名算法。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10088</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RSA_KEY_SIZE_INVALID</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT 签名要求存在问题</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">若要解决此问题，请使用 EAS 或 IdP 验证 JWT 是否使用大小为 2048 的 RSA 密钥进行签名。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10091</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JTI_ALREADY_USED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">需要唯一的 JWT</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">JWT 已在身份验证过程中使用。若要解决此问题，EAS 或 IdP 必须生成新的 JWT。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10092</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">NOT_IN_DOMAIN_ALLOW_LIST</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">未指定嵌入内容的域</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">若要解决此问题，请确保 <code>unrestrictedEmbedding</code> 设置设为 <code>true</code> 或者 <code>domainAllowlist</code> 参数包括使用 Tableau REST API 中的<a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_site.htm#embedding_settings_for_site" target="_blank">更新站点嵌入设置</a>方法嵌入 Tableau 内容的域。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10094</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MISSING_REQUIRED_JTI</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">缺少 JWT ID</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">若要解决此问题，请验证 JWT 中包含“<code>jti</code>”（JWT ID）。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10095</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EXTERNAL_AUTHZ_SERVER_DISABLED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EAS 已禁用</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">注册到站点的 EAS 已连接应用已禁用。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10096</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_EXPIRATION_EXCEEDS_CONFIGURED_EXPIRATION_PERIOD</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">“<code>exp</code>”（过期时间）超过了默认的最长有效期。若要解决此问题，请查看有效 JWT 所需的<a href="https://help.tableau.com/current/online/zh-cn/connected_apps_eas.htm#jwt" target="_blank">已注册声明</a>并确保正确的值不超过 10 分钟。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10097</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SCOPES_MALFORMED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">范围声明的问题</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">当“<code>scp</code>”（范围）声明在 JWT 中缺失或未作为列表类型传递时，可能会发生此错误。若要解决此问题，请验证“<code>scp</code>”包含在 JWT 中并作为列表类型传递。有关 JWT 的故障排除帮助，请参见 auth0 站点上的<a href="https://jwt.io/" target="_blank">调试器</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10098</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_UNSIGNED_OR_ENCRYPTED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT 未签名或已加密</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tableau 不支持未签名或已加密的 JWT。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10099</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SCOPES_MISSING_IN_JWT</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">缺少范围声明</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">JWT 缺少所需的“<code>scp</code>”（范围）声明。若要解决此问题，请验证 JWT 中是否包含“<code>scp</code>”。有关 JWT 的故障排除帮助，请参见 auth0 站点上的<a href="https://jwt.io/" target="_blank">调试器</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10100</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JTI_PERSISTENCE_FAILED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">意外的 JWT ID 错误</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">存在意外的“<code>jti</code>”（JWT ID）错误。若要解决此问题，必须生成带有新的“<code>jti</code>”的新 JWT。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10101</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EPHEMERAL_USER_LOGIN_FAILED_SITE_NOT_UBP_ENABLED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">不支持按需访问</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">该站点未获得启用按需访问所需的基于嵌入式分析使用情况的模型。有关详细信息，请参见<a href="https://help.tableau.com/current/online/zh-cn/license_product_keys.htm#embedded-analytics" class="xref">了解许可证模式</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10102</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EPHEMERAL_USER_NOT_SUPPORTED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">启用 iframe-auth 属性时不支持按需访问</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">启用 iframe-auth 属性时可能会出现此错误。为了解决此问题，请验证是否正在使用 Tableau Embedding API 版本 3.6 或更高版本。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10103</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_MAX_SIZE_EXCEEDED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT 超出最大大小</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">当 JWT 大小超过 8000 字节时，可能会发生此错误。为了解决此问题，请确保仅将必要的声明传递给 <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10113</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">EPHEMERAL_USER_LOGIN_FAILED_SITE_NOT_ENTITLED_FOR_ODA_ACCESS</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">不支持按需访问</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">此站点未使用基于嵌入式分析使用情况的模型获得许可；或基于容量的 Viewer（查看者）块未随 Cloud+ 或 Tableau+ 版本启用，这是按需访问所必需的。有关详细信息，请参见<a href="https://help.tableau.com/current/online/zh-cn/license_product_keys.htm#UsageBased" class="xref">基于使用情况的许可证模式</a>或<a href="https://help.tableau.com/current/online/zh-cn/license_product_keys.htm#capacity" class="xref">基于容量的许可证模式</a>。</td></tr></tbody></table>