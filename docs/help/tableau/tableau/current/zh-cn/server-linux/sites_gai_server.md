---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bdd9cf64b4052aa389145e2febd0e44c9f534c4349bc778db8d7673aa081d97a
title: 为您的站点启用 Tableau 中的 AI
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/sites_gai_server.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/sites_gai_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea49612654f1442d7a09deed8c56b7e87a559ee3154c230a9e5b87f2630790ec
description: Turn on AI in Tableau for your Tableau Server site.
products:
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 在您的 Tableau Server 站点中启用 AI

_Tableau Server 版本 2025.3 及更高版本中支持。_

**注意**：在 Tableau Server 中使用 Tableau Agent 时，不需要为基于内核的环境提供额外的容量。

有关如何为 Tableau Cloud 设置为 Tableau Agent 的信息，请参见[在您的 Tableau Cloud 站点中启用 AI](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm)。

作为 Tableau Server 管理员，您可以为站点配置生成式 AI 功能。启用 Tableau 中的 AI 后，用户可以跨 Web 制作、Tableau Prep 和仪表板（版本 2026.3 及更高版本）与 Tableau Agent 交互，以简化数据分析、构建计算，并了解他们的仪表板、获得见解并提出有关数据的问题。

从版本 2025.3 开始，Tableau Server 支持直接连接到 AI 模型；从版本 2026.3 开始，您还可以通过自定义网关（测试版）路由请求。

有关使用 Tableau Agent 的详细信息，请参见以下资源：

- [使用 Tableau Agent 构建视图并探索数据](https://help.tableau.com/current/pro/desktop/zh-cn/desktop_einstein.htm)
- [使用 Tableau Agent 构建 Tableau Prep 流程](https://help.tableau.com/current/prep/zh-cn/prep_einstein.htm)
- [仪表板中的 Tableau Agent（测试版）](https://help.tableau.com/current/pro/desktop/zh-cn/dashboard_narratives_overview.htm)

## 注意事项

Tableau Server 中的 Tableau 中的 AI 依赖于连接到并使用您自己的 LLM 提供商。为 Tableau Server 配置 Tableau 中的 AI 时，请考虑以下事项：

### PII 和数据安全

与 Tableau Cloud 不同，在 Tableau Server 中，Tableau 的 AI 直接从 Tableau Server 部署连接到选定的 LLM 提供商，或通过自定义网关（版本 2026.3 及更高版本）连接。您的请求没有使用 Einstein 信任层及其相关的数据治理功能，包括内置的 PII 屏蔽。Tableau 会将您的用户问题和每个字段的一小部分随机值样本发送到您的 LLM 提供商帐户。有关详细信息，请参见 [Tableau 中的 AI 和信任](https://help.tableau.com/current/tableau/zh-cn/tableau_gai_einstein_trust.htm)。

### 计费

在 Tableau Server 中连接到 Tableau Agent 时，您将使用自己的 LLM 提供商实例。由于您的数据通过此专用连接流动，因此您的请求不会经过 Einstein 信任层或产生任何相关计费。您的使用将根据您的特定 LLM 提供商协议直接计费。

### 企业合规性

从 Tableau Server 版本 2026.3 开始，您可以配置自定义网关（测试版），而不是直接连接到 LLM 提供商。这使您能够将 AI 流量路由到您选择的模型，并执行自定义日志记录、速率限制和零信任网络策略等策略。

为了支持使用情况跟踪与审计，Tableau 在每个 `/chat/completions` 和 `/embeddings` 请求请求中，将发起请求的用户身份通过自定义 HTTP 头发送到您的网关，以便您能直接从网关收到的信息中衡量使用情况和活跃用户数量，而无需依赖 Tableau Server 日志。

**注意**：身份信息承载于请求标头中，而非请求体中。在此测试版中，请求体使用自定义 API 规范，该规范没有用户字段。在标头（而不是有效负载）上聚合您的日志。

对于测试版，您将需要添加符合测试版 API 规范的中间网关，以便您的 LLM 网关可以使用来自 Tableau Agent 的请求。有关详细信息，请参见 [https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta](https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta)。

Tableau 包括以下用户身份请求标头：

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>请求标头</b></td><td><b>描述</b></td></tr><tr><td><code>Tableau-User</code></td><td>用户的显示名称</td></tr><tr><td><code>Tableau-UserEmail</code></td><td>用户的电子邮件</td></tr><tr><td>T<code>ableau-SiteName</code></td><td>Tableau 站点名称</td></tr><tr><td><code>Tableau-LLMModel</code></td><td>所调用的模型</td></tr></tbody></table>

**尽力查找**：跟踪需要成功查找。例如 `Tableau-UserEmail` 是尽力查找。如果此标头不存在并且根据您的服务器配置被省略，则查找将失败，但请求仍会成功。为了获得准确的跟踪，请使用始终存在的标头（例如 `Tableau-User`）构建使用情况/活动用户统计数据。

## 在 Tableau Server 中启用 AI 的先决条件

若要针对 Tableau Server 配置和启用 Tableau Agent，您将需要以下各项：

- Tableau Server 管理员角色。Tableau 中的 AI 站点设置是特定于站点的，启用后，所有有权访问该站点的用户都可以使用 AI 功能。
- 活动 LLM 提供商帐户或自定义网关端点。根据我们的身份验证方法，包含 API 密钥、端点 URL 或 OAuth 凭据的主动部署
- 您的 API 密钥。在使用 API 密钥身份验证模式时，您将需要此密钥以将 Tableau Server 连接到您的 OpenAI、Azure OpenAI LLM 提供商或自定义网关。我们建议遵循标准安全最佳实践并定期轮换 API 密钥。
- 如果你使用的是 Azure OpenAI，需要已在 Azure 中部署聊天/补全模型和嵌入模型。
- 您希望 Tableau Agent 用于完成任务（如理解用户请求并返回相关输出）的 LLM模 型。从版本 2026.3 开始，如果使用 OpenAI 直接连接，您可以接受建议的默认值。您也可以选择自己的模型。如果使用 Azure OpenAI 或自定义网关连接，您需要选择模型。
    
    Tableau 建议使用以下模型以获得最佳结果：
    
    - 理解用户请求（小型/快速任务模型）：gpt-4o-mini 或更高版本
    - 执行分析任务（复杂推理或大型模型）：gpt-4o 或更高版本，或者 Claude Sonnet 4.6 或更高版本
    - 处理数据上下文（嵌入模型）：text-embedding-3-small 或 LLM 提供商支持的类似小型嵌入模型。
- 如果您将转发代理与 Tableau Server 一起使用，则需要将其配置为与 LLM 通信。有关详细信息，请参见下面的[配置转发代理](#configure_fwd_proxy)。

## 支持的连接

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><b>连接类型</b></td><td><b>支持的主机/提供商</b></td><td><b>支持的身份验证模式</b></td></tr><tr><td><b>OpenAI</b></td><td>OpenAI API</td><td>API 密钥</td></tr><tr><td><b>Azure OpenAI</b>（Tableau Server 版本 2026.2 及更高版本）</td><td>Microsoft Azure OpenAI Service</td><td>API 密钥</td></tr><tr><td><b>自定义网关（测试版）</b>（Tableau Server 版本 2026.3 及更高版本）</td><td>任何模型</td><td>无身份验证、API 密钥、OAuth</td></tr></tbody></table>

## 可用功能

Tableau Server 中提供了以下 Tableau 中的 AI 功能：

- Tableau Web 制作：使用对话式 UI 为您构建可视化项或完成任务：使用户能够在 Tableau Server Web 制作和 Tableau Desktop（版本 2025.3 及更高版本）中的 Tableau Agent 的帮助下探索数据、创建可视化项和计算，以及发现见解。有关 Tableau Agent 的详细信息，请参见[使用 Tableau Agent 探索您的数据](https://help.tableau.com/current/online/zh-cn/web_author_einstein.htm)。
- 仪表板中的 Tableau Agent（测试版）：需要 Tableau Server+。如果将自定义网关与 OAuth 身份验证结合使用，则不可用。您必须选择加入测试版才能启用此功能。使仪表板使用者和作者能够快速概览其仪表板或深入了解其仪表板中的可视化项。他们还可以使用仪表板问答来询问有关其数据的问题。作为仪表板作者，您可以在仪表板级别打开或关闭每个功能。您还可以配置仪表板见解以包括或排除某些工作表，或仅关注某些类型的见解。有关详细信息，请参见[仪表板中的 Tableau Agent（测试版）](https://help.tableau.com/current/pro/desktop/zh-cn/dashboard_narratives_overview.htm)。
    
    **注意**：仪表板中的 Tableau Agent 要求用户对他们想要使用 Tableau Agent 的所有工作簿具有“AI 访问”和“完整数据查询”权限能力。“完整数据查询”权限可确保 Tableau Agent 能够访问运行所需的基础数据。有关详细信息，请参见[“权限”](https://help.tableau.com/current/online/zh-cn/permissions.htm#DashboardAgent)。
- Tableau Prep 中的 Tableau Agent：建议清理和转换数据的步骤：使用户能够在 Tableau Agent 的帮助下清理数据、创建计算字段和构建流程。Tableau Server 的 Tableau Prep Web 制作和 Tableau Prep Builder（版本 2025.3 及更高版本）中提供了此功能。有关 Tableau Prep 中的 Tableau Agent 的详细信息，请参见[使用 Tableau Agent 构建 Tableau Prep 流程](https://help.tableau.com/current/prep/zh-cn/prep_einstein.htm)。

## 配置 Tableau 中的 AI

根据您选择的 LLM 提供商，配置 Tableau 中的 AI 的步骤和您需要输入的信息会有所不同。支持为每个站点配置不同的 LLM 提供商。

### 步骤 1：连接到 LLM 提供商或自定义网关

1. 以服务器管理员身份登录到 Tableau Server。
2. 在要启用生成式 AI 功能的站点上，选择“设置”。
3. 在“Tableau 中的 AI”下，单击“连接”。
    
    ![用于连接到 LLM 提供商的 Tableau Server 站点设置。](/tableau/current/zh-cn/server-linux/zh-cn/Img/tab_gai_server_connect_264.png)
4. 在“连接到 LLM” 对话框中，从 LLM 提供商下拉列表中选择您的提供商。
    
    ![Tableau Server 中的“连接到 LLM”对话框，显示 LLM 模型提供商选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/tab_gai_server_connect_dropdown_264.png)
5. 根据您的选择，请执行以下操作：
    
    - OpenAI：输入您的 API 密钥。
    - Azure OpenAI：输入您的 API 密钥 和资源名称。
        
        **注意**：您可以在 Azure OpenAI 门户的 Azure OpenAI 端点 URL 中找到您的资源名称。例如，如果您的 URL 为“https://acme-jsmith.openai.azure.com/”，则您的资源名称为“acme-jsmith”。有关故障排除帮助，请参见[Azure OpenAI 集成故障排除](#Troubleshoot)。
    - 自定义网关（测试版）：接受免责声明以选择加入测试版。
        
        - 输入自定义网关 URL（例如：https://gateway.example.com/v1）。
            
            **注意**：请务必为您的自定义网关 URL 使用正确的版本。
        - 选择“身份验证模式”。
            
            - 无身份验证：选择何时通过内部网络规则（例如，IP 白名单或 VPC/VPN 边界）保护网关。
            - API 密钥：输入您的内部 API 网关所需的令牌/密钥。
            - Oauth：：提供所需的 OAuth 客户端详细信息：
                
                - 客户端 ID 和客户端密文：身份提供程序生成的应用程序凭据。
                - 重定向 URL：Tableau Server 所需的回调端点。输入以 `/auth/add_oauth_token` 结尾的有效 URL（例如：`https://<your-server-name>/auth/add_oauth_token`）。如果使用 HTTP 而不是 HTTPS，则域名必须为 `localhost`。
                - OAuth 配置文件：上载为 IDP 配置的自定义 XML 配置文件。有关详细信息，请参见 Tableau 连接器 SDK 中的[XML 元素](https://tableau.github.io/connector-plugin-sdk/docs/oauth#xml-elements)。
6. 单击“连接”。

### 步骤 2：配置模型设置

如果使用 OpenAI，请选择推荐的模型（默认情况下已选择），然后单击“应用”。Tableau 建议使用这些模型以获得最佳性能。每当 Tableau 更改推荐模型时，模型都会自动更新。

如果您使用的是 Azure OpenAI 或自定义网关，则需要选择模型。对于 Azure OpenAI，必须首先部署和命名您选择的模型。无论您为部署的模型使用什么名称，都与您在模型字段中键入的名称相同。然后，您可以在字段中输入该名称。

您还必须维护手动选择的模型，并在不再支持模型时更新设置，以避免用户失去对 Tableau Agent 的访问权限。

1. 单击“编辑模型”。
2. 在“模型设置”对话框中，选择或输入 LLM 主机或网关提供的特定模型 ID：
    
    - 了解用户请求：选择或输入小型模型标识符（例如，gpt-4o-mini 或更高版本）。
    - 创建可视化项、计算字段和构建流程：选择或输入主要推理模型标识符（例如，gpt-4o 或 claude Sonnet 4.6）。
    - 流程数据上下文：选择或输入嵌入模型标识符（例如，text-embedding-3-small）。
        
        ![Tableau Server 的模型设置对话框。](/tableau/current/zh-cn/server-linux/zh-cn/Img/tab_gai_server_models_264.png)
3. 单击“应用”。

### 步骤 3：为用户启用 AI 功能

**注意**：仪表板中的 Tableau Agent 需要 Tableau Server 版本 2026.3 或更高版本、Tableau Server+，如果使用带有 OAuth 身份验证的自定义网关，则不可用。

1. 在“按功能划分的 AI 设置”下，为您希望在此站点上向用户提供的每项功能（Web 制作中的 Tableau Agent、Tableau Prep 中的 Tableau Agent、仪表板中的 Tableau Agent（测试版））单击“启用”。
2. 单击“设置”页面顶部的“保存”。
    
    ![Tableau Server 的 Tableau 中的 AI 站点设置。](/tableau/current/zh-cn/server-linux/zh-cn/Img/tab_gai_server_AI_site_setting_264.png)

## 最终用户身份验证体验（OAuth 网关）

使用 OAuth 配置自定义网关时，将提示访问 Tableau Agent 的最终用户登录 LLM 网关并允许访问 Tableau Agent。

1. 在工作簿或制作会话中打开 Tableau Agent 时，键入问题后，智能体窗格将显示“登录到 LLM 网关”。
2. 单击“登录”在单独的浏览器窗口中打开组织的 OAuth/身份提供程序登录屏幕。
3. 通过身份验证后，用户将被重定向回 Tableau，并且可以与 Tableau Agent 交互。

## 配置转发代理

如果 Tableau 配置为使用转发代理连接到 Internet，则您可以将 Tableau Server 配置为使用代理主机和端口设置来联系 LLM。

使用命令 [tsm configuration set](https://help.tableau.com/current/server/zh-cn/cli_configuration_tsm.htm#TSMSet) 进行更改。

- 对于 HTTPS 代理主机，请使用以下键值对：
    
    `-k tomcat.https.proxyHost -v host.domain`
    
    `-k tomcat.https.proxyPort -v port_number`
    
    例如，如果您的代理服务器位于 https://proxy.example.lan:8443，则运行以下命令：
    
    `tsm configuration set -k tomcat.https.proxyHost -v proxy.example.lan`
    
    `tsm configuration set -k tomcat.https.proxyPort -v 8443`
    
    `tsm pending-changes apply`
    
    此命令将重新启动 Tableau Server。配置生产环境时请注意这一点。
- 对于 HTTP 代理主机，请使用以下键值对：
    
    `-k tomcat.http.proxyHost -v host.domain`
    
    `-k tomcat.http.proxyPort -v port_number`
    
    设置这些键后，运行
    
    `tsm pending-changes apply`
    
    此命令将重新启动 Tableau Server。配置生产环境时请注意这一点。

## Azure OpenAI 集成故障排除

如果您在为 Tableau Agent 配置或连接到 Azure OpenAI 时遇到错误，请使用以下步骤测试网络访问、验证部署名称并解决常见 API 错误代码。

### 验证网络连接和 API 访问

直接从 Tableau Server 主机计算机上的终端或命令提示符运行 curl 命令，以验证网络安全策略、代理和证书是否允许向 Azure 进行出站通信。

#### 测试模型发现

使用以下 curl 命令验证 Tableau Server 是否可以访问您的 Azure 资源端点并列出模型：

**注意**：您可以在 Azure OpenAI 门户的 Azure OpenAI 端点 URL 中找到您的资源名称。例如，如果您的 URL 为“https://acme-jsmith.openai.azure.com/”，则您的资源名称为“acme-jsmith”。

**Windows**

Powershell 命令：

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"

curl.exe -sS -i "https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/models"\`
-H "api-key: $env:API\_KEY" 

**MacOS**

curl -sS -i
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/models" \\
	-H "api-key: <YOUR\_API\_KEY>"

#### 测试聊天补全（推理）

使用以下 curl 命令验证您的特定部署是否可以生成响应：

**Windows**

Powershell 命令：

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"
$env:DEPLOYMENT\_NAME ="<DEPLOYMENT\_NAME>

curl.exe -sS -i -X POST
"https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/chat/completions" \`
-H "Content-Type: application/json" \`
-H "api-key: $env:API\_KEY"	\`		
--% -d "{\\"model\\": \\"%DEPLOYMENT\_NAME%\\", \\"messages\\": \[{\\"role\\": \\"user\\", \\"content\\": \\"Test connection\\"}\], \\"max\_completion\_tokens\\": 100}"

**MacOS**

curl -sS -i -X POST
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/chat/completions" \\
	-H "Content-Type: application/json" \\
	-H "api-key: <YOUR\_API\_KEY>" \\
	-d '{
		"model": "<DEPLOYMENT\_NAME>",
		"messages: \[
		  {"role": "user", "content": "Test connection"}
		\],
		"max\_completion\_tokens": 100
	  }'

### 确认部署名称与基本模型名称

常见的配置错误是在 Tableau 站点设置中输入基本模型名称（例如 gpt-4o），而不是自定义 Azure 部署名称（例如 tableau-gpt-4o）。

- **基本模型名称**：OpenAI 提供的底层 LLM 模型（例如 gpt-4o、text-embedding-3-large）。
- **Azure 部署名称**：在 Azure OpenAI Studio 或 Azure AI Foundry 中创建模型时分配给模型的自定义别名。

> [!IMPORTANT]
> 
> **重要信息**：请始终在 Tableau 站点设置中为聊天和嵌入模型输入确切的部署名称。确保 Tableau Server 支持分配给部署的模型版本。

### 常见错误代码和解决方法

查找常见错误的解决方案。

- **HTTP 500/UNKNOWN\_ERROR**：未能获取模型
    
    - **可能原因**：网络访问问题、端点配置错误或主机上的证书被阻止。
    - **操作**：从 Tableau Server 主机运行[测试模型发现](#Test_model_discovery)部分中所述的 curl 命令。验证代理/防火墙设置并检查 tsm 输出和服务器后端日志。
        
        **其他资源**：
        
        - [tsm security](https://help.tableau.com/current/server/zh-cn/cli_security_tsm.htm)
        - [Tableau Server 内容探索服务](https://help.tableau.com/current/server/zh-cn/server_process_content-exploration.htm)
- **HTTP 404**：DeploymentNotFound
    
    - **可能原因**：设置中提供的部署名称在您的 Azure 资源中不存在。
    - **操作**：验证您使用的是自定义 Azure 部署名称（例如：tableau-gpt-4o），而不是基本模型名称（例如：gpt-4o）。
- **HTTP 401/403**：未授权/禁止访问
    
    - **可能原因**：API 密钥无效或缺少 Azure RBAC 角色权限。
    - **操作**：在 Tableau Server 站点设置中验证 API 密钥。确保密钥或托管标识具有 Azure OpenAI 资源的有效权限。