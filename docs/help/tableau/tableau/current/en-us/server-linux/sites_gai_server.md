---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5d86bff1f450b2f3fa67c4926f7f904125e774291a4c9c4f90e2055ae406503
title: Turn on AI in Tableau for your Site
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/sites_gai_server.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/sites_gai_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac40421448e47f1130a19172eeea8da76fd1f96a3b34425322e83af979ceb50e
description: Turn on AI in Tableau for your Tableau Server site.
products:
  - Tableau Server
---
[Skip to main content](#main-content)

# Turn On AI in Your Tableau Server Site

_Supported in Tableau Server version 2025.3 and later._

**Note**: Additional capacity for core-based environments is not required when using Tableau Agent in Tableau Server.

For information about how to set up Tableau Agent for Tableau Cloud see [Turn On AI in Your Tableau Cloud Site](https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm).

As a Tableau Server administrator, you can configure generative AI capabilities for your site. Enabling AI in Tableau allows users to interact with Tableau Agent across Web Authoring, Tableau Prep, Dashboards (version 2026.3 and later), and Tableau Studio (version 2026.3 and later) to simplify data analysis, build calculations, and learn about their dashboard, get insights and ask questions about their data.

Starting in version 2025.3, Tableau Server supports connecting to AI models directly and starting in version 2026.3.3, you can also route requests through a Custom Gateway.

For more information about using Tableau Agent see the following resources:

- [Build Views and Explore Data with Tableau Agent](https://help.tableau.com/current/pro/desktop/en-us/desktop_einstein.htm)
- [Build Tableau Prep flows with Tableau Agent](https://help.tableau.com/current/prep/en-us/prep_einstein.htm)
- [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/desktop/en-us/dashboard_narratives_overview.htm)
- [Use Tableau Agent for Tableau Studio](https://help.tableau.com/current/pro/desktop/en-us/tableau-studio-agent.htm)

## Considerations

AI in Tableau in Tableau Server relies on connecting to and using your own LLM provider. When configuring AI in Tableau for Tableau Server, consider the following:

### PII and data security

Unlike Tableau Cloud, in Tableau Server AI in Tableau connects directly from your Tableau Server deployment to the selected LLM provider or via a custom gateway (version 2026.3 and later). Your requests don’t use the Einstein Trust Layer and its associated data governance features, including built-in PII masking. Tableau sends your user question and a small random sample of values per field to your LLM provider account. For more information, see [AI in Tableau and Trust](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust.htm).

### Billing

When connecting to Tableau Agent in Tableau Server, you’ll use your own LLM provider instance. Any AI tokens will be billed depending on your agreement with your LLM provider, not by Salesforce.

### Enterprise compliance

Instead of connecting directly to your LLM provider, starting in Tableau Server version 2026.3.3, you can configure a Custom Gateway. This enables you to route AI traffic to the model of your choice, and enforce policies such as custom logging, rate limiting, and zero-trust network policies.

#### API contract requirements

Your custom gateway must implement the standard [OpenAI API specification](https://github.com/openai/openai-openapi) for the following two operations:

- `POST /chat/completions`
- `POST /embeddings`

Tableau appends these operation paths directly to the custom gateway host URL you configure in site settings. `GET /models` is not called and is not required.

This subset of the OpenAI API specification (version 2.3.0, under the MIT license) is excerpted to enable a customer-hosted LLM gateway to work with Tableau Agent through the Tableau LLM gateway. For the exact subset of OpenAI schemas and fields that Tableau uses, see [https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector](https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector).

**Note**: For early 2026.3 adopters, the Beta Open Connector specification is superseded. Gateways built for that earlier contract, which expected a nested parameters envelope, always-present `temperature` or `max_tokens` fields, or message content always formatted as an array, must be updated to accept standard OpenAI-compatible requests.

#### Usage tracking and user identity headers

To support usage tracking and auditing without relying on Tableau Server logs, Tableau sends the requesting user's identity to your gateway as custom HTTP headers on every `/chat/completions` and `/embeddings` request

**Note**: User identity is carried in the HTTP request headers, not in the JSON request body. Configure your gateway to aggregate usage and active-user logs from these headers rather than the request payload.

Tableau includes the following user identity request headers:

<table style="width: 100%;" class="simple-table"><colgroup><col> <col></colgroup><tbody><tr><td><b>Request header</b></td><td><b>Description</b></td></tr><tr><td><code>Tableau-User</code></td><td>The user's display name (best effort lookup)</td></tr><tr><td><code>Tableau-UserEmail</code></td><td>The user's email (best effort lookup)</td></tr><tr><td>T<code>ableau-SiteName</code></td><td>The Tableau site name (best effort lookup)</td></tr><tr><td><code>Tableau-LLMModel</code></td><td>The model being invoked</td></tr></tbody></table>

**Best effort lookup**: Tracking requires a successful lookup. User and site headers (`Tableau-User`, `Tableau-UserEmail`, and `Tableau-SiteName)` rely on a run-time lookup. If an attribute isn't available or is omitted based on your Tableau Server configuration, Tableau omits that header and the LLM request still succeeds. Design your gateway's logging and analytics pipelines to handle missing user or site headers gracefully.

## Prerequisites for enabling AI in Tableau Server

To configure and turn on Tableau Agent for Tableau Server you will need the following:

- Tableau Server Administrator role. The AI in Tableau site setting is site specific and when turned on, enables all users with access to that site to use the AI feature.
- Active LLM provider account or custom gateway endpoint. Depending on our authentication method, an active deployment with API keys, endpoint URLs, or OAuth credentials
- Your API key. You'll need this to connect Tableau Server to your OpenAI, Azure OpenAI LLM provider, or your custom gateway when using API key authentication mode. We recommend following standard security best practices and rotating the API key on a regular basis.
- If you are using Azure OpenAI, a deployed `chat/completion` and `embeddings` model in Azure.
- The LLM models that you want Tableau Agent to use to complete tasks like understanding user requests and returning relevant output. Starting in version 2026.3, if using an OpenAI direct connection, you can accept the suggested defaults. You can also select your own models. If using Azure OpenAI or a custom gateway connection, you’ll need to select your models.
    
    Tableau recommends the following models for best results:
    
    - Understand user requests (small/quick task model): gpt-5.5 or later
    - Perform analytic tasks (complex reasoning or large model): gpt-5.5 or later or Claude Sonnet 4.6 or later
    - Process data context (embedding model): text-embedding-3-small or similar small embedding model supported by your LLM provider.
        
        **Note**: Tableau requires a vector dimension size of 1536. If you configure a custom model with a different output dimension, Tableau automatically pads or truncates dimensions to 1536. For models larger than 1536 dimensions, use a model trained with Matryoshka Representation Learning (MRL) to avoid quality loss from truncation.
- If you are using a forward proxy with Tableau Server, you need to configure it for communication with the LLM. For details, see [Configure a forward proxy](#configure_fwd_proxy) below.
- Starting in version 2026.3.3, if your custom gateway points to a local LLM inference server on the same machine as Tableau Server (for example, localhost or 127.0.0.1) and you see the error "The LLM host URL is not permitted", enable the contentexploration.llm.allowLoopbackHost setting. For more information, see [contentexploration.llm.allowLoopbackHost](https://help.tableau.com/current/server/en-us/cli_configuration-set_tsm.htm#contentexplorationllmallowLoopbackHost) in tsm configuration set Options.

## Supported connections

<table style="width: 100%;" class="simple-table"><colgroup><col> <col> <col></colgroup><tbody><tr><td><b>Connection type</b></td><td><b>Supported host/provider</b></td><td><b>Supported authentication modes</b></td></tr><tr><td><b>OpenAI</b></td><td>OpenAI API</td><td>API Key</td></tr><tr><td><b>Azure OpenAI</b> (Tableau Server version 2026.2 and later)</td><td>Microsoft Azure OpenAI Service</td><td>API Key</td></tr><tr><td><b>Custom Gateway</b> (Tableau Server version 2026.3.3 and later)</td><td>Any model</td><td>No Authentication, API Key, OAuth</td></tr></tbody></table>

## Available features

The following AI in Tableau features are available in Tableau Server:

- Tableau Agent in Tableau Desktop and Web Authoring: Builds visualizations or completes tasks for you using a conversational UI. Enables users to explore data, create visualizations and calculations, and uncover insights with the assistance of Tableau Agent in Tableau Server web authoring and in Tableau Desktop (version 2025.3 and later). If you activate Tableau Desktop with a product key that includes a Tableau Studio license, Tableau Desktop uses Tableau Studio. If your product key doesn't include a Tableau Studio license, Tableau Desktop uses Tableau Agent. For more information about Tableau Agent, see [Explore Your Data with Tableau Agent](https://help.tableau.com/current/online/en-us/web_author_einstein.htm).
- **Tableau Agent in Tableau Studio Authoring (Tableau Desktop only**): Builds visualizations, troubleshoots calculations, and runs analytics workflows through natural conversation. Requires Tableau Server+ (version 2026.3 and later) and Tableau Desktop version 2026.3.1 or later with a product key provisioned for Tableau Studio. Users also need Creator or higher site permissions. Enable users to create and refine visualizations, write and debug calculations, and complete specialized tasks with Skills in Tableau Studio. For more information, see [Use Tableau Agent for Tableau Studio](https://help.tableau.com/current/pro/desktop/en-us/tableau-studio-agent.htm).
    
    **Note**: If you license Tableau Desktop from a Server+ site, and you sign in to a site that has Tableau Studio turned on, Tableau Studio replaces Tableau Agent on worksheets and dashboards. If Tableau Studio is turned off for the site, Tableau Agent doesn't work in Tableau Desktop. If Tableau Desktop isn't licensed for Tableau Studio, Tableau Agent works as usual. Tableau Prep and web authoring aren't affected.
- Tableau Agent in Dashboards (Beta): Requires Tableau Server+. You must opt into the Beta to turn on this feature. Enable Dashboard consumers and authors to quickly get an overview about their dashboard or insights about the visualizations in their dashboard. They can also ask questions about their data using Dashboard Q&A. As a dashboard author you can turn each capability on or off at the dashboard level. You can also configure the dashboard insights to include or exclude certain worksheets, or focus on only certain types of insights. For more information, see [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/desktop/en-us/dashboard_narratives_overview.htm).
    
    **Note**: Tableau Agent in Dashboards requires users to have the AI Access and Full Data Query permission capabilities on all workbooks where they want to use Tableau Agent. The Full Data Query permission ensures Tableau Agent has access to the underlying data needed to function. As an administrator you can also configure an option to let users request access permissions directly in Tableau Agent. For more information, see [Let users request permissions to access Tableau Agent in Dashboards](#request_access) and [Permissions](https://help.tableau.com/current/online/en-us/permissions.htm#DashboardAgent).
- Tableau Agent in Tableau Prep: Suggests steps to clean and transform your data: Enable users to clean their data, create calculated fields, and build flows with the help of Tableau Agent. This feature is available in Tableau Prep web authoring in Tableau Server and in Tableau Prep Builder (version 2025.3 and later). For more information about Tableau Agent in Tableau Prep, see [Build Tableau Prep flows with Tableau Agent](https://help.tableau.com/current/prep/en-us/prep_einstein.htm).

## Configure AI in Tableau

The steps for configuring AI in Tableau and the information you need to enter differs, based on the LLM provider you select. Configuring a different LLM provider per site is supported.

### Step 1: Connect to your LLM provider or Custom Gateway

1. Sign in to Tableau Server as a Server administrator.
2. On the site where you want to turn on generative AI features, select Settings.
3. Under AI in Tableau, click Connect.
    
    ![The Tableau Server site setting to connect to an LLM provider.](/tableau/current/en-us/server-linux/en-us/Img/tab_gai_server_connect_264.png)
4. In the Connect to LLM dialog, select your provider from the LLM provider drop-down.
    
    ![The Connect to LLM dialog in Tableau Server showing the LLM model provider options.](/tableau/current/en-us/server-linux/en-us/Img/tab_gai_server_connect_dropdown_264.3.png)
5. Based on your selection, do the following:
    
    - OpenAI: Enter your API Key.
    - Azure OpenAI: Enter your API Key and Resource Name.
        
        **Note**: You can find your Resource name in your Azure OpenAI portal in your Azure OpenAI endpoint URL. For example if your URL is “https://acme-jsmith.openai.azure.com/” your Resource name is “acme-jsmith”. For troubleshooting help, see [Troubleshoot Azure OpenAI Integration](#Troubleshoot).
    - Custom Gateway:
        
        - Enter the Custom Gateway URL (for example: https://gateway.example.com/v1).
            
            **Note**: Tableau uses the URL exactly as entered and appends only `/chat/completions` or `/embeddings`. Include any version path segment your gateway expects (such as `/v1`) in the URL.
        - Select the Authentication mode:
            
            - No authentication: Select when the gateway is secured via internal network rules (e.g., IP whitelisting or VPC/VPN perimeter). Tableau omits the Authorization header from outgoing requests.
            - API Key: Enter the token/key required by your internal API gateway. Tableau sends this value in the `Authorization: Bearer <token>` header.
            - OAuth: Provide the required OAuth client details ((Tableau sends the user's OAuth access token in the `Authorization: Bearer <token>` header):
                
                - Client ID & Client Secret: Application credentials generated by your identity provider.
                - Redirect URL: The callback endpoint required by Tableau Server. Enter a valid URL ending with `/auth/add_oauth_token` (example: `https://<your-server-name>/auth/add_oauth_token`). If using HTTP instead of HTTPS, the domain name must be `localhost`.
                - OAuth Config File: Upload a custom XML configuration file configured for your IDP. For more information, see [XML elements](https://tableau.github.io/connector-plugin-sdk/docs/oauth#xml-elements) in the Tableau Connector SDK.
6. Click Connect.

### Step 2: Configure model settings

If using OpenAI, select the recommended models (selected by default), then click Apply. Tableau recommends these models for optimal performance. The models are automatically updated whenever Tableau changes the recommended model.

If you are using Azure OpenAI or a custom gateway, you’ll need to select your models. For Azure OpenAI, the models you select must first be deployed and named. Whatever name you use for the deployed model is the same name you’ll type in the model fields. Then you can enter that name in the field.

**Note**: Tableau Research is developing a model testing tool that you can try out to evaluate how well your selected models perform with AI in Tableau workflows. For more information, see this blog: [Is Your LLM Tableau Ready? A Practical Guide to AI Model Evaluation](https://www.tableau.com/blog/practical-guide-tableau-ai-model-evaluation-tool) on Tableau.com.

Manually selected models must be maintained by you, and the setting updated when models are no longer supported to avoid users losing access to Tableau Agent.

1. Click Edit Models.
2. In the Model Settings dialog, select or enter the specific Model IDs provided by your LLM host or gateway:
    
    - Understand user requests: Select or enter the small model identifier (for example, gpt-5.5 or later).
    - Create visualizations, calculated fields, and build flows: Select or enter the primary reasoning model identifier (for example, gpt-5.5 or claude Sonnet 4.6).
    - Process data context: Select or enter the embedding model identifier (for example, text-embedding-3-small).
        
        Tableau standardizes embedding vectors to a dimension size of 1536. When configuring a custom embedding model (for example, through Azure OpenAI or a Custom Gateway):
        
        - Choose an embedding model that natively outputs a dimension size of 1536 (such as text-embedding-3-small)
        - If your selected model outputs a different dimension size, Tableau automatically adjusts the vector to 1536, padding shorter vectors with zeros or truncating longer vectors after the 1536th value.
        - If you use an embedding model that outputs more than 1536 dimensions (such as a 3072 dimension model), use a model that was trained using Matryoshka Representation Learning (MRL).
        
        ![Model settings dialog for Tableau Server.](/tableau/current/en-us/server-linux/en-us/Img/tab_gai_server_models_264.3.png)
3. Click Apply.

### Step 3: Turn on AI features for users

**Note**: Tableau Agent in Dashboards requires Tableau Server version 2026.3 or later and Tableau Server+.

1. Under AI Settings by Feature, click Turn on for each capability you want to make available to users on this site (Tableau Agent in Web Authoring, Tableau Agent in Tableau Prep, Tableau Agent in Dashboards (Beta), and Tableau Agent in authoring with Tableau Studio.)
    
    **Note**: Tableau Agent in Tableau Studio requires Tableau Server+ and only affects Tableau Desktop. If you don’t have Tableau Server+, this option can’t be turned on.
2. Click Save at the top of the Settings page.
    
    ![A Tableau settings page displaying LLM provider connections, model settings, and AI feature statuses.](/tableau/current/en-us/server-linux/en-us/Img/Studio_Turnon_Server.png)

### Step 4: (optional) Turn on AI in Tableau for users in a group

_Supported in Tableau Server version 2026.3.3 and later. Not supported for Tableau Agent in Dashboards._

You can turn on AI in Tableau features for either a single group or for all users on your site. Currently this option is available for Tableau Agent in Pulse (selected features), Tableau Agent in Authoring, and Tableau Agent in Tableau Prep features. To learn how to create a group for users for these AI in Tableau features, see [Create a Group and Add Users to It](https://help.tableau.com/current/online/en-us/to_add_users_groups.htm).

1. Under AI in Tableau, select the Actions![Actions menu.](/tableau/current/en-us/server-linux/en-us/Img/tab_gai_site_setting_actions_menu.png)menu for the feature where you want to set group access.
2. If the feature isn't turned on, select Turn On.
3. Select the Actions![Actions menu.](/tableau/current/en-us/server-linux/en-us/Img/tab_gai_site_setting_actions_menu.png)menu again, then select Select User Group.
    
    ![AI in Tableau Select User Group menu.](/tableau/current/en-us/server-linux/en-us/Img/tab_gai_site_setting_actions_group_menu.png)
4. In the Select User Group dialog, select a single group, then click Apply. Only users in this group will be able to access Tableau Agent for the selected feature area. All other users might be able to click the Tableau Agent icon, but will get a permissions error.
    
    ![Select User Group dialog.](/tableau/current/en-us/server-linux/en-us/Img/tab_gai_site_setting_select_user_groups.png)
5. Click Save at the top of the page to save your Site Settings.

## Let users request permissions to access Tableau Agent in Dashboards

_Supported in Tableau Server version 2026.3.1 and later_

To use Tableau Agent in Dashboards, users must have both the AI Access and Full Data Query permissions granted on the workbook. You can allow users who open Tableau Agent without these permissions to request them directly from the dashboard view. When enabled, the user will see an option to Request Access when they open Tableau Agent in a dashboard. An access request email is sent to the content owner or project owner who can then grant them the necessary permissions.

**Note**: Tableau Agent in Dashboards requires Tableau Server+. If you don't have Tableau Server+ on your site, this site setting option will not be shown.

1. Sign in to your Tableau Server site as a Site or Server Administrator.
2. In the navigation pane, click Settings.
3. On the General tab, scroll to the Request Access for AI Features section.
4. Select the check box for Let users request AI Access & Full Data Query permissions.
    
    ![Site Setting dialog to enable the Request Access for AI Features option.](/tableau/current/en-us/server-linux/en-us/Img/tab_gai_dashboard_site_settings_request_access.png)
5. At the top or bottom of the Settings page, click Save.

## End-User authentication experience (OAuth gateways)

When a Custom Gateway is configured using OAuth, end users accessing Tableau Agent will be prompted to sign into the LLM gateway and allow access to Tableau Agent.

1. When opening Tableau Agent in a workbook or authoring session, after typing a question, the agent pane will show Sign in to LLM Gateway.
2. Clicking Sign in opens your organization's OAuth/Identity Provider login screen in a separate browser window.
3. Once authenticated, the user is redirected back to Tableau and can interact with Tableau Agent.

## Configure a forward proxy

If Tableau Server is configured to use a forward proxy to connect to the internet, then you can configure Tableau Server to use the proxy host and port settings to contact the LLM.

Use the command, [tsm configuration set](https://help.tableau.com/current/server/en-us/cli_configuration_tsm.htm#TSMSet), to make the changes.

- For HTTPS proxy hosts, use the following key-value pairs:
    
    `-k tomcat.https.proxyHost -v host.domain`
    
    `-k tomcat.https.proxyPort -v port_number`
    
    For example, if your proxy server is at https://proxy.example.lan:8443, then run the following commands:
    
    `tsm configuration set -k tomcat.https.proxyHost -v proxy.example.lan`
    
    `tsm configuration set -k tomcat.https.proxyPort -v 8443`
    
    `tsm pending-changes apply`
    
    This will restart Tableau Server. Be aware of this when you are configuring your production environment.
- For HTTP proxy hosts, use the following key-value pairs:
    
    `-k tomcat.http.proxyHost -v host.domain`
    
    `-k tomcat.http.proxyPort -v port_number`
    
    After you have set these keys, run
    
    `tsm pending-changes apply`
    
    This will restart Tableau Server. Be aware of this when you are configuring your production environment.

## Troubleshoot Azure OpenAI Integration

If you encounter errors when configuring or connecting to Azure OpenAI for Tableau Agent, use the following steps to test network access, verify deployment names, and resolve common API error codes.

### Verify network connectivity and API access

Run curl commands directly from a terminal or command prompt on the Tableau Server host machine to verify that network security policies, proxies, and certificates allow outbound communication to Azure.

#### Test model discovery

Use the following curl command to verify that Tableau Server can reach your Azure resource endpoint and list models:

**Note**: You can find your Resource name in your Azure OpenAI portal in your Azure OpenAI endpoint URL. For example if your URL is “https://acme-jsmith.openai.azure.com/” your Resource name is “acme-jsmith”.

**Windows**

Powershell command:

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"

curl.exe -sS -i "https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/models"\`
-H "api-key: $env:API\_KEY" 

**MacOS**

curl -sS -i
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/models" \\
	-H "api-key: <YOUR\_API\_KEY>"

#### Test chat completions (inference)

Use the following curl command to verify that your specific deployment can generate responses:

**Windows**

Powershell command:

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

### Confirm deployment name vs. base model name

A common configuration mistake is entering the base model name (for example, gpt-4o) into Tableau Site Settings instead of the custom Azure deployment name (for example, tableau-gpt-4o).

- **Base model name**: The underlying LLM model provided by OpenAI (e.g., gpt-4o, text-embedding-3-large).
- **Azure deployment name**: The custom alias assigned to the model when created in Azure OpenAI Studio or Azure AI Foundry.

> [!IMPORTANT]
> 
> Always enter the exact deployment name in Tableau Site Settings for both chat and embedding models. Ensure the model version assigned to the deployment is supported by Tableau Server.

### Common error codes and resolutions

Find solutions to common errors.

- **HTTP 5xx / UNKNOWN\_ERROR**: Failed to fetch models or **HTTP 502: SunCertPathBuilderException**:Unable to find valid certification path to requested target
    
    - **Probably cause**: Network access issue, misconfigured endpoint, or certificate block on host machine.
    - **Action**: Run the curl command described in the [Test model discovery](#Test_model_discovery) section from the Tableau Server host. Verify proxy/firewall settings and inspect tsm output and server backend logs. Also, verify that the SSL certificates used for the LLM gateway are installed on the Tableau Server host.
        
        **Additional Resources**:
        
        - [tsm security](https://help.tableau.com/current/server/en-us/cli_security_tsm.htm)
        - [Tableau Server Content Exploration Service](https://help.tableau.com/current/server/en-us/server_process_content-exploration.htm)
- **HTTP 404**: DeploymentNotFound
    
    - **Probably cause**: The deployment name provided in settings does not exist in your Azure resource.
    - **Action**: Verify that you are using the custom Azure deployment name (for example: tableau-gpt-4o) rather than the base model name (for example: gpt-4o).
- **HTTP 401 / 403**: Unauthorized / Forbidden
    
    - **Probably cause**: The API key isn’t valid or Azure RBAC role permissions are missing.
    - **Action**: Verify the API key in Tableau Server Site Settings. Ensure the key or managed identity has active permissions for the Azure OpenAI resource.