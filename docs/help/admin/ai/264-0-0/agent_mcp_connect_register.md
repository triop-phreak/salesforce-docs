---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f157d14992348e4274e83c3785ddc3e0e19eeb440ae626e1bb0924cf37e5fb9
title: Register a Third-Party MCP Server in Agentforce Registry
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_mcp_connect_register.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_mcp_connect_register.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7357d4068cae451250ef2b3706c8c453dba55633db55dd45ca34fab9049d9099
description: Create a connection to a third-party Model Context Protocol (MCP) server. Allowlist the server tools that you want to use with your agents.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Register a Third-Party MCP Server in Agentforce Registry

Create a connection to a third-party Model Context Protocol (MCP) server. Allowlist the server tools that you want to use with your agents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d23389e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23389e78 ">To register an MCP server:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23389e78 ">Manage AI Agents, CustomizeApplication, AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note For agent type permissions, see [Configure Service Agent Access](https://help.salesforce.com/s/articleView?id=ai.agent_user.htm&release=264.0.0&type=5 "Learn how Agentforce Service agents control data access. Set up an agent user for your Agentforce Service agent and assign permissions, so your agent has everything it needs to do its job.") and [Manage Employee Agent Access](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&release=264.0.0&type=5 "Control user access to specific Agentforce Employee agents with permission sets or profiles. In Agentforce Builder, use the Agent Access page. In the legacy Agentforce Builder, use the Agent Access tab.").

## Connect to the MCP Server and Select Tools

1. From Setup, in the Quick Find box, enter Agentforce, and then select **Agentforce Registry**.
2. Click **New**. You can register a server from scratch or browse and install pre-packaged servers from AgentExchange.
3. Enter a server name, description, and URL.
4. Select an authentication method. See [Supported MCP Server Authentication Methods](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_authentication.htm&release=264.0.0&type=5 "Use available authentication methods to register and connect to your MCP server.").
    
    - For **No Authentication**, skip to the next step.
    - For **OAuth 2.0**, specify these fields.
        
        You can usually find this information in your identity provider’s settings or documentation, or in the documentation for the MCP server you’re registering.
        
        - **Identity Provider URL**: The authorization server endpoint for authentication requests. If you’re registering a server from AppExchange that uses OAuth 2.0, the system fills this field automatically and you can’t change it.
        - **Scope** (optional): List of permissions that the MCP server requires for the client to access tools and APIs. Formatted as a comma-separated list. If you’re registering a server from AppExchange that uses OAuth 2.0, the system fills this field automatically and you can't change it.
        - **Client ID**: The unique ID of the MCP server. This ID is used to request access via the authorization server.
        - **Client Secret**: A password known only to the MCP server and the authorization server. Used to authenticate the MCP server when requesting access tokens. Keep this information secure.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                      <colgroup>
                        <col style="width:100%">
                      </colgroup>
                      <thead class="slds-text-title_caps ">
                        <tr class="">
                          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23389e225">Example: OAuth 2.0</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr class="">
                          <td data-label="Example: OAuth 2.0" class="slds-cell-wrap" style="vertical-align:top;" headers="d23389e225 ">
                            <p><a href="https://docs.paypal.ai/developer/tools/ai/mcp-quickstart" target="_blank">PayPal’s MCP server</a> uses
                              OAuth 2.0 to establish a secure connection between an MCP client and
                              PayPal’s MCP server. In the OAuth 2.0 protocol, the client exchanges
                              their client ID and client secret for an access token.</p>
                            <ul>
                              <li>The URL for the PayPal MCP server is
                                <code>https://mcp.paypal.com/http</code>.
                              </li>

                              <li>The identity provider URL is
                                <code>https://api-m.sandbox.paypal.com/v1/oauth2/token</code>.
                              </li>

                              <li>PayPal’s developer documentation provides <a href="https://docs.paypal.ai/developer/how-to/apps-scopes-credentials#common-paypal-api-scopes" target="_blank">a list of common scopes</a>
                                for accessing PayPal APIs. <p>PayPal defines scopes in URL format.
                                  However, you can write scopes in any string format (for example,
                                  “read” or “services-payment-refund”). Check the documentation
                                  for your MCP server for specifics.</p>
                              </li>

                              <li>PayPal’s MCP server documentation provides <a href="https://docs.paypal.ai/developer/tools/ai/mcp-quickstart#set-up-token-authorization" target="_blank">steps for how to use a PayPal
                                  account client ID and client secret</a>.</li>

                            </ul>
                          </td>

                        </tr>
                      </tbody>
                    </table>
    - For **Use External Credential**, select an external credential that provides per-user authentication.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
        
        Note **Use External Credential** is supported for Agentforce Employee agents only.
        
        In this authentication method, end users access the server with their own credentials instead of a system-to-system OAuth 2.0 client credentials connection. (Users must be Salesforce-authenticated at run time to access tools on the MCP server.) For an overview, see [Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&type=5&language=en_US) in Salesforce Help and the [Get Started with Named Credentials](https://developer.salesforce.com/docs/platform/named-credentials/guide/get-started.html) in our developer documentation.
        - To create an external credential, click **New External Credential** to open the Named Credentials page in a new browser tab. Then, follow the steps under [Create or Edit an External Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_external_credential.htm&type=5&language=en_US) for a supported authentication protocol:
            
            - no authentication (see [Create or Edit a No Authentication External Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_noauth_ext_cred.htm&type=5&language=en_US))
            - OAuth (see [Create or Edit an OAuth External Credential with the Client Credentials with Client Secret Flow](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_oath_client_secret_ext_cred.htm&type=5&language=en_US) or [Create or Edit an OAuth External Credential with the Browser Flow](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_oath_browser_ext_cred.htm&type=5&language=en_US))
            
            ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
            
            Note
            
            - After adding the external credential, click the refresh icon (![Refresh](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/refresh_icon.png)) next to the **External Credential** field so that the new credential appears in the list.
            - If you create the named credential in **Setup** > **Named Credentials** instead, be sure to complete the configuration. Add a principal with the per-user identity type. Authenticate with your login credentials and then, under **My Personal Information** > **External Credentials**, click **Allow Access** for the external credential you created. Finally, turn on the permission set in Setup (**Permission Sets** > **External Credential Principal Access**).
        - Select the external credential from the list of available external credentials.
            
            ![Select an external credential in the Configured state only.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_mcp_connect_register_external_credential.png)
            
            There are three states for authentication status. **Configured** is required before you can proceed to register the MCP server.
            - **Configured**: Successfully configured and authenticated.
            - **Authenticate**: Configured but not yet authenticated. Select **Authenticate**, login in with your username and password, and select Allow to authorize Salesforce to authenticate with your logged-in credentials. Click the refresh icon (![Refresh](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/refresh_icon.png)) to update the status.
            - **Configure**: Not yet configured or authenticated. Select **Configure** and complete the setup steps. When done, click the refresh icon (![Refresh](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/refresh_icon.png)) to update the status.
5. Click **Create and Continue**.
    
    Salesforce creates a connection with the server and sends a ping to validate the connection.
    
    When you create the connection, Salesforce creates a named credential, external credential, and permission set for you so that Salesforce can authenticate with your server. The system automatically assigns you a permission set (“ServerName Permission Set”), which permits you to manage the server.
6. After creating your connection, select the server tools you want agents to be able to use. Then click **Allow and Continue**.
    
    Allow only tools that you trust. Before allowlisting, carefully review tool names and descriptions to make sure that you understand their function and scope. If you see a warning that one or more tool descriptions contain bidirectional or decorative Unicode characters, invisible characters, or multiple languages or scripts, consider these tools to be high risk. If you have any concerns, before allowlisting, copy and paste the tool descriptions into a text editor and manually review them.
7. If External Credential is your authentication method (only for Agentforce Employee agents), assign the applicable permission set to users who want to interact with this server's tools. To assign users now, select **Manage User Assignments** and assign this permission set to one or more users. For instructions, see [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).
    
    ![Click Manage User Assignments to grant access to users for this external credential..](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_mcp_connect_register_assign.png)
8. Optionally, if you’ve created any policies for MCP servers in [Agentforce Gateway](https://help.salesforce.com/s/articleView?id=ai.agentforce_gateway_policies.htm&release=264.0.0&type=5 "Use Agentforce gateway policies to protect connections to your external APIs and Model Context Protocol (MCP) servers. Control access, set usage limits, and ensure compliance.") that are available to add manually, you can apply them to your server. If your server meets the conditions for any rule-based MCP server policies you’ve created, the system applies the policies automatically.
9. Save your changes.

After you save, the system adds the MCP server tools you selected to the asset library as agent actions and are available to [add to an agent](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_tool_action_add.htm&release=264.0.0&type=5 "Add the agent action that references your MCP tool to an agent from the asset library, so your agent can call the tool in conversation.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important If you delete the permission set associated with a registered server, or if you remove the permission set from your user record, you won’t be able to edit or manage your server (for example, allowlist or remove server tools).

## Confirm Available MCP Tool Actions

Access the MCP tool actions available to add to an agent.

1. From Setup, in the Quick Find box, enter Agentforce, and then select **Agentforce Assets**.
2. Select the **Actions** tab.
    
    Tool actions follow the naming pattern “Tool Name ServerName” and are indicated by the ![MCP tool action icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_mcp_tool_action_icon.png) icon.

If you don’t see an agent action associated with your MCP tool, refresh the page.

## User Authorization for Per-User Authentication

For MCP server connections that use per-user authentication, users explicitly authorize Salesforce to authenticate to the external MCP server.

- The first time a user attempts to access a tool on the MCP server, they’re prompted to provide their user credentials to the MCP server. After they’re authenticated, they allow Salesforce to access the tool by using their credentials.
    
    ![Allow access to a user's account for per-user authentication.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_mcp_connect_register_allow_access.png)
- Users can also authorize access through their user profile settings. A user selects their profile icon at the top right of the Salesforce page, selects **Settings**, selects **External Credentials**, finds the MCP server and clicks **Allow Access**. When prompted, they select their user account, select **Continue**, and then select **Confirm**.
    
    ![Confirm access to a user's account for per-user authentication.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_mcp_connect_register_confirm_access.png)

In either case, if a user’s OAuth credentials expire, they’re prompted to resubmit their credentials.

Users can manually allow or revoke per-user external credential authorization under their My Personal Information section.

![Option to revoke user account access to an external MCP server.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_mcp_connect_register_allow.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note If a user provides their credentials and allows access while in preview mode in Agentforce Builder, they must indicate in the conversation (for example, by typing `Done`) that they’ve completed these steps.