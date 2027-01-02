---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1cb53e6a9269a00f2283f1a865235e182855b9c3abdaa9f9fc2ae183f6480d7a
title: 使用直接信任配置已连接应用
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/connected_apps_direct.md
canonical_url: https://help.tableau.com/current/online/zh-cn/connected_apps_direct.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 508b28a18c465f1d4a1dd6dba2adf3929bdbb1f2c5668ccfd3fbe7f647da6b38
description: Configure a connected app with direct trust using a secret and JWT for embedded content.
---
[跳转到主要内容](#main-content)

# 使用直接信任配置已连接应用

从 2022 年 1 月初开始， Tableau 已连接应用通过促进您的 Tableau Cloud 站点与外部应用程序之间建立明确的信任关系，实现无缝且安全的身份验证体验。

**注意：**为了使会话令牌有效，外部应用程序和托管外部应用程序的服务器的时钟必须设置为协调世界时 (UTC)。如果任何一个时钟使用不同的标准，连接的应用软件将不被信任。

## Tableau 已连接应用如何与直接信任协同工作

您的 Tableau Cloud 站点和外部应用程序之间的信任关系是通过 JSON 网络令牌 (JWT) 标准中的身份验证令牌建立和验证的，该令牌使用由 Tableau 已连接应用提供并由您的自定义应用程序签名的共享密文。

### 已连接应用的关键组件

已连接应用的以下组件与外部应用程序中的 JWT 一起工作，以验证用户身份并显示嵌入的内容。

- **密文：**密文是 Tableau 和您的外部应用程序共享的密钥。它们在形成 JWT 的签名中使用。使用已连接应用进行嵌入身份验证或 REST API 授权时需要密文。密文可以在已连接应用中创建，不会过期，并且在删除之前一直有效。
- **域允许列表（仅限嵌入工作流）：**您可以在每个已连接应用中指定允许的域的列表。通过已连接应用嵌入的 Tableau 内容仅允许在指定的域下使用。这有助于确保内容在您的企业保护和批准的域下公开。
- **访问级别（仅限嵌入工作流）：**您可以通过将已连接应用与一个项目或所有项目相关联来指定可通过已连接应用嵌入哪些内容。如果指定一个项目，则只能通过已连接应用嵌入所选项目中的内容。如果要指定多个项目，则必须使用 Tableau REST API。

### 已连接应用工作流程

#### 嵌入工作流

下图说明了外部应用程序（Web 服务器及网页）和 Tableau 已连接应用之间的身份验证工作方式。

![该图表说明了网页、外部应用程序和 Tableau 之间的数据流。](/tableau/current/zh-cn/online/zh-cn/Img/connectedapp_how.png)

1. **用户访问网页：**当用户访问网页上的嵌入内容时，网页会向您的外部应用程序发送 GET 请求以检索该网页上的 HTML。
2. **外部应用程序构建身份验证令牌：**外部应用程序构建 JWT，其中包含来自已连接应用的密文（有关其他 JWT 要求，请参见下面的“步骤 3”）以及用户对嵌入内容的访问范围。该密文由外部应用程序签名，用于后续步骤中的信任关系验证。
3. **外部应用程序使用身份验证令牌响应：**外部应用程序使用网页调用的嵌入内容 URL 中的 JWT 响应页面。
4. **网页从 Tableau 请求内容**：尝试加载嵌入内容时，网页调用嵌入内容的 URL，后者向 Tableau 发送 GET 请求。
5. **Tableau 验证令牌：** Tableau 接收 JWT 并通过识别 JWT 中使用的已连接应用和共享密文来验证与外部应用程序的信任关系。然后 Tableau 为用户创建一个会话。会话不仅遵守 JWT 中定义的嵌入范围，还遵守已连接应用中指定的限制，包括允许的域和允许的项目。
6. **Tableau 根据受限制的嵌入上下文返回内容：**嵌入的内容仅在页面位于允许的域下并且内容发布到允许的项目（如果适用）时加载。经过身份验证的用户只能通过 JWT 中定义的范围与嵌入的内容进行交互。

## 创建已连接应用

### 步骤 1：创建已连接应用

从 Tableau Cloud 的“设置”页面创建已连接应用。

1. 以站点管理员身份登录 Tableau Cloud。
2. 从左侧窗格中，选择“设置”\>“已连接应用”。
3. 选择“新建已连接应用”按钮下拉箭头，并选择“直接信任”。
4. 在“创建已连接应用”对话框中，执行以下操作_之一_：
    - 对于_REST API 授权工作流（包括使用 REST API 进行身份验证的元数据 API 工作流）_，在“已连接应用名称”文本框中，输入已连接应用的名称，然后选择“创建”按钮。
        
        **注意：**在为 REST API 和元数据 API 授权配置已连接应用时，您可以忽略“访问级别”和“域允许列表”。
    - 对于_嵌入工作流_，请执行以下操作：
        1. 在“已连接应用名称”文本框中，输入已连接应用的名称。
        2. 从“应用于”下拉菜单中，选择“所有项目”或“仅一个项目”来控制可以嵌入哪些视图或指标。如果您选择“仅一个项目”选项，请选择要确定范围的特定项目。有关这两个选项的详细信息，请参见[访问级别（仅限嵌入工作流）](#projects)。
            
            **注意：** 
            
            - 在 2023 年 10 月版 (Tableau 2023.3) 中，Tableau 停用了嵌入指标的功能。
            - 在 2024 年 2 月 (Tableau 2024.1) 中，您可以使用 Tableau REST API 指定多个项目。有关详细信息，请参见 REST API 帮助中的 [Create Connected App（创建已连接应用）](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_connected_app.htm#create_connectedapp)和 [Update Connected App（更新已连接应用）](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_connected_app.htm#update_connectedapp)方法。
        3. 在“域允许列表”中，使用下面的[域格式设置](#domain_formatting)中描述的规则指定域，以控制可以嵌入视图或指标的位置。
            
            **重要信息：**我们建议使用域允许列表作为安全最佳实践，以确保 Tableau 内容仅嵌入在您允许的位置。
        4. 完成后，选择“创建”按钮。
            
            ![用于创建已连接应用的表单，包括应用名称、访问级别和域允许列表字段。](/tableau/current/zh-cn/online/zh-cn/Img/connectedapp_create.png)
5. 在已连接应用的名称旁边，选择操作菜单并选择“启用”。出于安全考虑，已连接应用在创建时默认设置为禁用。
    
    ![启用、编辑或删除已连接应用对话框。](/tableau/current/zh-cn/online/zh-cn/Img/connectedapp_action_menu.png)
6. 记下已连接应用的 ID（也称为客户端 Id），以在下面的“步骤 3”中使用。
    
    ![您的客户 ID 和“复制”按钮。](/tableau/current/zh-cn/online/zh-cn/Img/connectedapp_clientid.png)

### 步骤 2：生成密文

您可以为每个已连接应用生成总共两个密文。第二个密文可用于密文轮换目的，以帮助防止密文泄露时出现问题。

1. 在您在“步骤 1”中创建的已连接应用的详细信息页面上，选择“生成新密文”按钮。
2. 记下要在下面的“步骤 3”中使用的密文 ID 和密文值。
    
    ![动作的生成日期、ID 和值。](/tableau/current/zh-cn/online/zh-cn/Img/connectedapp_secret.png)

### 步骤 3：配置 JWT

生成密文后，您希望使外部应用程序能够发送有效的 JWT。JWT 是用于在两方之间安全传输信息的标准。JWT 由您的外部应用程序签名，以安全地将信息发送到 Tableau Cloud。JWT 引用已连接应用、为其生成会话的用户以及用户应具有的访问级别。

有效的 JWT 包括以下信息：

- 来自“步骤 1”的已连接应用 ID（也称为客户端 ID）
- “步骤 2”中生成的密文 ID 和密文值
- 注册的声明和标题：<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">声明</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">名称</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">描述或必需值</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">“<code>kid</code>”</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">密文 ID</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">必需（在标题中）。已连接应用的密文密钥标识符。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">“<code>iss</code>”</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">颁发者</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">必需（在标题中）。标识受信任的已连接应用及其签名密钥的唯一颁发者 URI。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">“<code>alg</code>”</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">算法</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">必需（在标题中）。JWT 签名算法。仅支持 HS256。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">“<code>sub</code>”</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">使用者</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">经过身份验证的 <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> 用户的用户名（电子邮件地址）。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">“<code>aud</code>”</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">受众</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">值必须是：“<code>tableau</code>”。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">“<code>exp</code>”</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">到期时间</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">有效的 JWT 不得过期。JWT 的过期时间（UTC 时间）必须在最长有效期（即 10 分钟）内。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">“<code>jti</code>”</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT ID</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">要求采用声明形式。JWT ID 声明为 JWT 提供唯一标识符，并且区分大小写。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">“<code>scp</code>”<p><b style="font-style: normal;">重要：</b>不要使用“<code>scope</code>”。</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">范围</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">对于<i>嵌入工作流</i>，支持的值包括：<p>“<code>tableau:views:embed</code>”<br>“<code>tableau:views:embed_authoring</code>”<br>“<code>tableau:metrics:embed</code>”（于 2023 年 10 月已停用 (Tableau 2023.3)）<br>“<code>tableau:ask_data:embed</code>”（于 2024 年 3 月停用 (Tableau 2024.1) 中停用）</p><p><b>注意：</b></p><ul><li>值必须作为列表类型传递。</li><li>对于 <code>tableau:views:embed</code> 和 <code>tableau:views:embed_authoring</code>，范围遵循已在 <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> 中配置的用户权限，并允许用户与嵌入视图中的工具进行交互（如果在原始视图中可用）。</li><li>我们建议嵌入代码排除工具栏参数。有关详细信息，请参见下面的<a href="#known_issues" class="xref">已知问题（仅限嵌入工作流）</a>。</li></ul><p>对于 <i>REST API 授权工作流</i>，请参见<a href="https://help.tableau.com/current/online/zh-cn/connected_apps_scopes.htm#scopes" class="xref">支持 JWT 授权的 REST API 方法</a>。</p><p>对于<i>使用 REST API 进行身份验证的元数据 API 工作流</i>，唯一支持的范围是 <code>tableau:content:read</code>。</p><p>对于<i>使用 REST API 进行身份验证的 VizQL Data Service 工作流</i>，唯一支持的范围是 <code>tableau:viz_data_service:read</code>。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>https://tableau.com/oda</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">按需访问 - 声明（启用功能）</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">仅适用于<i>嵌入工作流</i>。<p>值必须是“<code>true</code>”，并且必须指定一个或多个 Tableau Cloud 组（请参见下一行）。有关详细信息，包括诸如“嵌入分析”或“基于容量的 Viewer（查看者）块”许可证之类的先决条件，请参见 Tableau Embedding API v3 帮助中的<a href="https://help.tableau.com/current/api/embedding_api/zh-cn/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">自定义和控制数据访问</a>页面。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2"><code>https://tableau.com/groups</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">按需访问 - 声明（指定组名称）</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">仅适用于<i>嵌入工作流</i>。<p>值必须与 Tableau Cloud 中的一个或多个组的名称匹配。有关详细信息，包括诸如“嵌入分析”或“基于容量的 Viewer（查看者）块”许可证之类的先决条件，请参见 Tableau Embedding API v3 帮助中的<a href="https://help.tableau.com/current/api/embedding_api/zh-cn/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">自定义和控制数据访问</a>页面。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">动态组成员身份</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">仅适用于<i>嵌入工作流</i>。<p>值必须与 Tableau Cloud 中的一个或多个组的名称匹配。有关详细信息，请参见<a href="https://help.tableau.com/current/online/zh-cn/to_add_users_groups.htm#assertions" class="xref">使用断言的动态组成员身份</a>。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">（用户属性）</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">（用户属性值）</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">仅适用于<i>嵌入工作流</i>。<p>您可以在 JWT 中包含用户属性。然后，当在嵌入内容中使用用户属性函数时，Tableau 会检查经过身份验证的用户的上下文并确定哪些数据可以在运行时显示。</p><p><b>注意：</b></p><ul><li><p>查看 <a href="https://help.tableau.com/current/api/embedding_api/zh-cn/docs/embedding_api_user_attributes.html#known-issues" target="_blank">Tableau Embedding API v3</a> 帮助以了解可能影响您的工作流程的<i>已知问题</i>和<i>限制</i>。</p></li><li><p>为了使用户属性起作用，1) 您必须启用<span class="uicontrol">“在身份验证工作流程中控制用户访问”</span>设置，并且 2) 内容作者必须创建一个<a href="https://help.tableau.com/current/pro/desktop/zh-cn/functions_functions_user.htm#user_attributes" target="_blank">用户属性函数</a>。</p></li><li>用户属性区分大小写。</li></ul></td></tr></tbody></table>

#### 示例 JWT

以下是 Java 和 Python 语言的示例 JWT。Java 和 Python 示例分别使用 nimbus-jose-jwt 库和 PyJWT 库。

**Java**

import com.nimbusds.jose.\*;
import com.nimbusds.jose.crypto.\*;
import com.nimbusds.jwt.\*;

import java.util.\*;

...

String secret = "secretvalue";
	String kid = "connectedAppSecretId";
	String clientId = "connectedAppClientId";
	List<String> scopes = new
ArrayList<>(Arrays.asList("tableau:views:embed"));
	String username = "user@domain.com";
	JWSSigner signer = new MACSigner(secret);
	JWSHeader header = new
JWSHeader.Builder(JWSAlgorithm.HS256).keyID(kid).customParam("iss", clientId).build();
	JWTClaimsSet claimsSet = new JWTClaimsSet.Builder()
		.issuer(clientId)
		.expirationTime(new Date(new Date().getTime() + 60 \* 1000)) //expires in 1 minute
		.jwtID(UUID.randomUUID().toString())
		.audience("tableau")
		.subject("username")
		.claim("scp", scopes)
		.claim("https://tableau.com/oda", "true")
		.claim("https://tableau.com/groups", "Contractors", "Team C", "Group1", "Group2")
		.claim("Region", "East")
		.build();
	SignedJWT signedJWT = new SignedJWT(header, claimsSet);
	signedJWT.sign(signer);
	model.addAttribute("token", signedJWT.serialize());

**Python**

import jwt

token = jwt.encode(
	{
		"iss": connectedAppClientId,
		"exp": datetime.datetime.utcnow() + datetime.timedelta(minutes=5),
		"jti": str(uuid.uuid4()),
		"aud": "tableau",
		"sub": user,
		"scp": \["tableau:views:embed", "tableau:metrics:embed"\],
		        "https://tableau.com/oda":"true",
		        "https://tableau.com/groups": \["Contractors", "Team C", "Group1", "Group2"\],
		        "Region": "East"
	},
		connectedAppSecretKey,
		algorithm = "HS256",
		headers = {
		'kid': connectedAppSecretId,
		'iss': connectedAppClientId
        }
  )

配置 JWT 后，当代码由您的外部应用程序运行时，它将生成一个令牌。

### 步骤 4：后续步骤

#### 对于嵌入工作流

配置 JWT 后，您必须向外部应用程序中添加嵌入代码。确保在外部应用程序调用的 Web 组件中包含您在上述“步骤 3”中配置的有效 JWT。

有关嵌入 Tableau 内容和嵌入工作流中支持的功能的详细信息，请参见以下主题：

- 使用 [Tableau Embedding API v3](https://help.tableau.com/current/api/embedding_api/zh-cn/index.html) 嵌入 Tableau 内容。
- 有关基于属性的访问控制 (ABAC)、按需访问和动态组成员身份的用户属性，请参见 Tableau Embedding API v3 中的[自定义和控制数据访问](https://help.tableau.com/current/api/embedding_api/zh-cn/docs/embedding_api_user_attributes.html)。
- 嵌入指标，请参见 Tableau 帮助中的[将指标嵌入网页](https://help.tableau.com/current/pro/desktop/zh-cn/embed_metrics.htm)主题。（在 2023 年 10 月版 (Tableau 2023.3) 中，Tableau 停用了嵌入指标的功能。）

**注意：**为了让用户在访问嵌入式内容时成功进行身份验证，浏览器必须配置为允许第三方 Cookie。

#### 对于 REST API 授权工作流

配置 JWT 后，您必须将有效的 JWT 添加到 REST API 登录请求以进行授权访问。有关详细信息，请参见[已连接应用的访问范围](https://help.tableau.com/current/online/zh-cn/connected_apps_scopes.htm)。

#### 对于元数据 API 工作流

配置 JWT 后，您必须将有效的 JWT 添加到 REST API 登录请求。有关详细信息，请参见[已连接应用的访问范围](https://help.tableau.com/current/online/zh-cn/connected_apps_scopes.htm)。

#### 对于 SCIM 工作流的外部令牌

配置 JWT 后，您必须配置 SAML 身份验证并启用 SCIM 功能。有关详细信息，请参见[使用直接信任配置已连接应用](#scim)。

## 管理已连接应用

您可以在“已连接应用”页面上管理站点的所有已连接应用。您可以执行诸如以下任务：创建、删除和禁用已连接应用；以及在现有密文已泄露的情况下撤销或生成新密文。

1. 以站点管理员身份登录 Tableau Cloud。
2. 从左侧窗格中，选择“设置”\>“已连接应用”。
3. 选中您要管理的已连接应用旁边的复选框，然后执行以下一项或多项操作：
    
    - 根据您组织的安全策略指定的轮换时间线**生成新密文**。若要生成额外的密文，请单击已连接应用的名称，然后单击“生成新密文”按钮。一个已连接应用最多可以有两个密文。这两个密文可以同时处于活动状态，不会过期，并且在被删除之前一直有效。
    - 通过选择已连接应用的名称查看已连接应用的创建时间、其 ID、项目和域范围及其密文，**查看已连接应用详细信息**。
    - **更改项目范围或域**，在“操作”菜单中，选择“编辑”。进行更改并选择“更新”。
        
        **注意：**如果您更改项目或域范围，并且新项目或新域中不存在嵌入的内容，则嵌入的视图或指标无法显示，用户在访问嵌入的内容时会看到错误。
    - 通过选择已连接应用的名称来**删除密文**。在已连接应用页面上，单击密文旁边的“操作”并选择“删除”。在确认对话框中，再次选择“删除”。
        
        **注意：**如果外部应用程序正在使用已连接应用的密文，则删除密文后无法显示嵌入的视图或指标。有关详细信息，请参见下面的[禁用或删除已连接应用或删除密文的影响](#effects)。
    - **禁用已连接应用**，在“操作”菜单中，选择“禁用”。如果外部应用程序正在使用已连接应用，则在禁用已连接应用后无法显示嵌入的视图或指标。有关详细信息，请参见下面的[禁用或删除已连接应用或删除密文的影响](#effects)。
    
    ![显示两个随机生成的客户代码的表单。](/tableau/current/zh-cn/online/zh-cn/Img/connectedapp_details.png)

### 禁用或删除已连接应用或删除密文的影响

若要通过已连接应用向您的用户显示嵌入式内容或启用 REST API 访问权限，必须启用已连接应用并生成其密文。如果已连接应用正在您的外部应用程序中使用并且被禁用或删除，或者其密文被删除或替换，则用户将收到 403 错误。

为了避免此问题，请确保启用已连接应用并且 JWT 使用正确的密文 ID 和值。

### 访问级别（仅限嵌入工作流）

在配置已连接应用的访问级别时，您可以选择以下两个项目类型之一：访问级别控制可以嵌入哪些内容。

- **所有项目：**此选项允许嵌入所有项目中的内容
- **仅一个项目：**此选项仅允许嵌入指定项目中的内容。如果指定的项目包含嵌套项目，则不会启用在这些嵌套项目中嵌入内容。

**关于多个项目**

从 2024 年 2 月 (Tableau 2024.1) 开始，您可以仅使用 Tableau REST API 为已连接应用启用多个项目中的内容。要指定哪些项目，请使用[创建已连接应用](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_connected_app.htm#create_connectedapp)或[更新已连接应用](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_connected_app.htm#update_connectedapp)方法中的“项目 ID”。

**注意：**当为已连接应用配置多个项目时，Tableau 会针对已连接应用的访问级别显示**“多个项目”**。如果您选择“仅一个项目”或“所有项目”并更新已连接应用，“多个项目”选项将不再可见。如果您需要再次为多个项目配置已连接应用，则必须使用 REST API。

### 域允许列表规则（仅限嵌入工作流）

已连接应用的域允许列表使您能够将对嵌入式 Tableau 内容的访问限制为所有域或某些域；或者排除某些域或阻止所有域。

**重要信息：**我们建议使用域允许列表作为安全最佳实践，以确保 Tableau 内容仅嵌入在您允许的位置。

#### 域选项

在配置已连接应用的域允许列表时，您可以选择以下两个选项之一：

- **所有域：**作为默认选项，此选项启用对嵌入内容的无限制访问。
- **仅特定域：**此选项使您能够缩小对嵌入内容的访问范围。如果使用此选项，请遵循下面的[域格式设置](#domain_formatting)部分指定的格式设置规则。

#### 域格式设置

在域允许列表文本框中，您可以使用下面的格式示例输入一个或多个域。

**注意：**在 Tableau REST API 中使用[已连接应用方法](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_connected_app.htm)时，域格式设置规则也适用。

以下是一些基于常见场景的格式设置示例：

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">若要指定...</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">示例</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">嵌入访问</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">域范围</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">*.myco.com</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可以从 myco.com 下的所有子域访问嵌入的内容。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">所有端口</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可以通过 myco.com 的所有端口访问嵌入式内容。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">特定端口</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:8080</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">只能通过 myco.com 的 8080 端口访问嵌入式内容。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">多个离散域</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com<br>events.myco.com<br>ops.myco.com<br></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>嵌入的内容可从所有三个域访问。</p><p><b>注意：</b>指定多个域时，请在新行中键入每个域，或使用空格将各个域分开。对于 REST API，域必须用空格分隔。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">仅安全流量</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">无论域如何，都可以安全地访问嵌入式内容。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">进入一系列域的所有端口的安全流量</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://*myco.com:*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可以通过 myco.com 下的所有子域上的所有端口访问嵌入式内容。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">没有域</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[没有域]</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">对嵌入内容的访问被阻止。</td></tr></tbody></table>

### 已知问题（仅限嵌入工作流）

使用已连接应用时存在一些已知问题，这些问题将在未来版本中解决。

- **工具栏功能：**当嵌入式内容定义了工具栏参数时，并非所有工具栏功能都可以使用。为了解决此问题，我们建议您像下面的示例一样隐藏工具栏参数。
    
    <tableau-viz id='tab-viz' src='https://online.tableau.com/t/<your\_site>/...'
    	toolbar='hidden'>
    </tableau-viz>

- **已发布数据源：**将不会显示设置为提示用户提供数据库凭据的已发布数据源。为了解决此问题，如果可能，我们建议数据源所有者改为嵌入他们的数据库凭据。

- **嵌入式仪表板中的“数据问答”(Ask Data) 功能对象：**不会加载嵌入式仪表板中的“数据问答”(Ask Data) 功能对象。（在 2024 年 2 月 (Tableau 2024.1) 中，Tableau 停用了“数据问答”(Ask Data) 功能。）
- **指标和域允许列表：**尽管在已连接应用的域允许列表中可能指定了访问限制，嵌入式指标视图仍将显示。**注意：** 从嵌入式视图的工具栏访问的指标数据将按预期工作。（在 2023 年 10 月版 (Tableau 2023.3) 中，Tableau 停用了嵌入指标的功能。）

## 疑难解答

您可以参考[已连接应用故障排除 - 直接信任](https://help.tableau.com/current/online/zh-cn/connected_apps_troubleshoot.htm)来了解可能与已连接应用相关的错误以及建议的故障排除步骤。