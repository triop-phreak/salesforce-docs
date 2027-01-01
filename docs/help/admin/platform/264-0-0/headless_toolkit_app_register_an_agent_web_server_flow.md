---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c910698fa152fcca0449a3c945185f79ae4a4766867741a7a7b4cedd41aba5a4
title: Register an Agent with OAuth 2.0 Web Server Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_register_an_agent_web_server_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_an_agent_web_server_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e54f4b1a3b07b5225bba55914b1e1024b859ddd5a7c7e3933b4e77021fe4845
description: Register a third-party agent that users authorize by logging in to Salesforce, and then connect the agent to Claude or another agent provider.
products:
  - Salesforce Platform
release: "264"
---
# Register an Agent with OAuth 2.0 Web Server Flow

Register a third-party agent that users authorize by logging in to Salesforce, and then connect the agent to Claude or another agent provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d1214e90">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1214e90 ">To register an agent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1214e90 "><code>ManageAgenticIdentity</code></td>

          </tr>
        </tbody>
      </table>

- [Prepare your org](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&release=264.0.0&type=5 "Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents.") for the Headless Toolkit App.
- [Activate a Salesforce MCP server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/activate-mcp-servers.html) that the agent uses, and copy the Server URL from the server's detail page.
- Find the OAuth redirect URL, sometimes called a callback URL, for your agent provider. Providers define their redirect URLs, and they can change.
    
    - Claude: https://claude.ai/api/mcp/auth\_callback
    - Gemini: https://vertexaisearch.cloud.google.com/oauth-redirect
    - Grok Build: https://www.cursor.com/agents/mcp/oauth/callback
    - Microsoft Copilot: https://teams.microsoft.com/api/platform/v1.0/oAuthRedirect
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)
    
    Note You can assign only one redirect URL to an agent identity. Some agent providers, like Grok, use multiple redirect URLs for different situations.
- To limit which users can work with the agent, [create a permission set](https://help.salesforce.com/s/articleView?id=ind.task_create_a_sf_perm_set.htm&language=en_US) that you assign to it. When you register the agent, the list shows existing permission sets.
- To limit what the agent can do, [create a scope](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_create_a_scope.htm&release=264.0.0&type=5 "A scope sets a base level of access for every object and field, and then applies exceptions to specific objects and fields. A scope can only reduce an agent's access, not increase it. An agent can't access objects or fields that its assigned user can't access, even if the scope sets exceptions for them.").

## Register the Agent in the Headless Toolkit App

Register the AI agent to use OAuth 2.0 web server flow in the Headless Toolkit App.

1. Under Secure, open Agent Identity, and then click **Register an Agent**.
2. Enter a name that describes the agent's job, such as deal\_prep\_agent. Start the name with a letter, and use up to 32 characters.
3. For Managed By, keep Current User, or select the user who's accountable for configuring, activating, and deactivating the agent.
    
    Any user who manages an AI agent must have the Manage Agent Identity user perm.
4. For Where does the agent run?, select an answer according to your agent, and click **Next**.
    - Agents that run on a provider's server require a consumer secret that the provider stores securely.
    - Agents that run on a user's local machine don’t require a consumer secret.
5. For How does this agent authenticate?, select **With Salesforce (OAuth)**, and click **Next**.
6. Enter the redirect URI where Salesforce sends the user's browser after the user logs in and allows access.
    - For Claude.ai, enter https://claude.ai/api/mcp/auth\_callback.
    - For other agent providers, use the redirect URI (AKA callback URL) from the provider's documentation.
7. Optionally, to limit which users can work with the agent, select the Permission set you created and assigned to the appropriate users, and click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)
    
    Note
    
    Assigning a permission set is optional when users sign in with Salesforce (OAuth). If you don't assign one, any user in your org can authorize the agent. To limit who can use it, assign a permission set. With a third-party identity provider (Enterprise-Managed Authorization), a permission set is required.
8. For Which scope applies to this agent?, select a scope, select **Create a new scope**, or select **Don’t assign a scope**.
    
    Without a scope, the agent has the same permissions as the user who authenticates it.
9. Save the agent.

## Copy the Agent's Credentials

Copy the agent's consumer key and secret.

1. On Agent Identity, open the agent.
2. Click **Consumer Key and Secret**, and reauthenticate when prompted. Viewing these credentials requires admin permissions.
3. Copy the consumer key and consumer secret.
    
    For an agent that runs on each user's local machine, copy only the consumer key.

## Add the Agent to Your Agent Provider as a Custom Connector

For your agent provider, add a connection to a remote MCP server in the provider's admin console. Enter a Salesforce MCP server URL, the agent's consumer key as the OAuth client ID, and the consumer secret if the agent has one. For the exact steps, see your agent provider's documentation.

Configure Claude.ai.

1. In Claude.ai, open Admin settings, and then select Connectors.
2. Click Add, and then select the option to add a custom connector.
3. In the Add custom connector dialog, for Name, enter a name that your users recognize, such as Salesforce. Users see this name in their connectors list.
    
    Users see this name in their connectors list.
4. For Remote MCP server URL, enter the MCP server URL.
5. Expand Advanced settings.
    1. For OAuth Client ID, enter the agent's consumer key.
    2. For OAuth Client Secret, enter the agent's consumer secret.
6. Under Connection methods, leave Managed authorization turned off.
7. Click Add.
8. In the connector details, under Authentication, make sure that Browser sign-in is turned on, and then close the connector details.
    
    The connector appears in the connectors list with the Individual authorization type.

## Next Steps

Tell your users how to connect.

1. In Claude.ai, open Settings, select **Connectors**, and connect the Salesforce connector.
2. Log in to Salesforce.
3. If no permission set is configured for the agent, on the Allow Access page, click **Allow**.
    
    For an agent that runs on each user's local machine, copy only the consumer key.

After a user connects, the agent works with that user's Salesforce access, limited by the agent's scope if it has one. Salesforce records each of the agent's actions as that agent acting for that user.