---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12189c5810397532bdfa7b0eed3b7f79183e7dfdce5023c97291b3748ad446c7
title: Register Claude in the Headless Toolkit App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/connect_claude_to_salesforce_mcp.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.connect_claude_to_salesforce_mcp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e5e2f01f5ca6b1fd18eb79284d59557c184250a6f8e1454e2e4cb785ced91a8
description: Give Claude an agentic identity by registering it as an agent in the Headless Toolkit App. Then copy the consumer key, consumer secret, and server URL that Claude uses to connect to Salesforce.
products:
  - Platform
release: "264"
---
# Register Claude in the Headless Toolkit App

Give Claude an agentic identity by registering it as an agent in the Headless Toolkit App. Then copy the consumer key, consumer secret, and server URL that Claude uses to connect to Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires Claude Team or Claude Enterprise</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9110e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9110e79 ">To register an agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9110e79 ">Manage Agentic Identity (included in the Headless Toolkit Manage
              permission set)</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Use of Salesforce in Claude is subject to the Order Form Supplement for AIforce Software at [https://www.salesforce.com/company/legal/](https://www.salesforce.com/company/legal/).

Before you begin, [turn on Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.turn_on_salesforce_in_claude.htm&release=264.0.0&type=5 "Use Salesforce Go to turn on Salesforce in Claude. Salesforce Go activates the Salesforce MCP server and creates the permission set that your Claude users need. Then you assign the permission set to your users.") in Salesforce Go, and [prepare your org for the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&type=5&language=en_US).

The Headless Toolkit App helps you manage the third-party agents that connect to your Salesforce org. When you register Claude, the app sets up an external client app (ECA) for Claude. You also get Agentic Security, which helps you identify, scope, and review Claude's activity. Registration also gives Claude access to the Salesforce MCP server. See [Why Register Your Third-Party Agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_why_register_agents.htm&type=5&language=en_US).

1. Register Claude by following [Register an Agent with OAuth 2.0 Web Server Flow](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_an_agent_web_server_flow.htm&type=5&language=en_US). Use these values for Claude.
    
     
    | Setting | Value for Claude |
    | --- | --- |
    | Name | A name that describes the agent, such as salesforce\_in\_claude |
    | Where the agent runs | On the agent provider's server |
    | Authentication | OAuth 2.0 web server flow |
    | Redirect URI | `https://claude.ai/api/mcp/auth_callback` |
    | Permission set | Claude Headless 360 App User. We recommend selecting it. If you don't, any user in your org can authorize Claude. |
    | Scope | Optional. To limit which objects and fields Claude can work with, select or create a scope. See Tool Restrictions and Scopes in [Security, Permissions, and Data Handling for Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.security_permissions_and_data_handling.htm&release=264.0.0&type=5 "Access control isn't a separate layer bolted on top of Salesforce in Claude. It's the same permission model Salesforce uses. Claude sees only what a given user is authorized to see, and uses only the records and fields that the user can access in Salesforce. Your existing profiles, permission sets, and sharing rules continue to apply."). |
    
    If your company uses enterprise-managed authorization, see [Register an Agent with Enterprise-Managed Authorization](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_an_agent_ema.htm&type=5&language=en_US) instead.
2. After you save the agent, open it, click **Consumer Key and Secret**, reauthenticate when prompted, and copy both values.
3. Copy the Salesforce MCP server URL. From Setup, in the Quick Find box, enter MCP Servers, and then select **MCP Servers**. Open **Salesforce MCP Server**. On the **Details** tab, under **Authentication Details**, copy the **Server URL**.
    
    For reference, these are the standard server URLs.
    
    - Production: `https://api.salesforce.com/platform/mcp/v1/platform/headless`
    - Sandbox: `https://api.salesforce.com/platform/mcp/v1/sandbox/platform/headless`
4. Give the consumer key, consumer secret, and server URL to your Claude admin. Share the secret securely.

Next, the Claude admin [adds the Salesforce plugin in Claude](https://help.salesforce.com/s/articleView?id=platform.roll_out_the_plugin.htm&release=264.0.0&type=5 "Add the Salesforce connector and the Salesforce plugin to Claude, connect them to your Salesforce org, and choose how the plugin becomes available to users.").

#### See Also

- [Set Up Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.set_up_salesforce_in_claude.htm&release=264.0.0&type=5 "Give your users access to their Salesforce data and skills in Claude. Use Salesforce Go to turn on Salesforce in Claude, register Claude in the Headless Toolkit App, and then add the Salesforce plugin in Claude.")
- [Turn On Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.turn_on_salesforce_in_claude.htm&release=264.0.0&type=5 "Use Salesforce Go to turn on Salesforce in Claude. Salesforce Go activates the Salesforce MCP server and creates the permission set that your Claude users need. Then you assign the permission set to your users.")
- [_Salesforce Help_: Register an Agent with OAuth 2.0 Web Server Flow](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_an_agent_web_server_flow.htm&type=5&language=en_US)