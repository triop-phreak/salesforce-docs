---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5734864846ccc949b8ab3e1a19ab151b859520af1143f19f1d04dc59e4873a4c
title: Connect Grok Bot to Salesforce (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/grok_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.grok_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 962581556a5dac8b6fef9153cff91f7fc43680f9f3a1cee558a692a3e65d4b6a
description: In your Cursor dashboard, add the Salesforce in Grok Bot plugin to your team, and then enter the consumer key and secret from your Salesforce admin.
products:
  - Platform
release: "264"
---
# Connect Grok Bot to Salesforce (Beta)

In your Cursor dashboard, add the Salesforce in Grok Bot plugin to your team, and then enter the consumer key and secret from your Salesforce admin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Grok Bot license from SpaceXSI</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18734e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18734e79 ">To add the plugin and enter the connector values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18734e79 ">Grok Bot org admin or team admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Grok Bot is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Before you begin, get [the consumer key and the consumer secret](https://help.salesforce.com/s/articleView?id=platform.grok_get_key.htm&release=264.0.0&type=5 "In Salesforce, copy the consumer key and secret from the external client app, and give them to your Grok Bot admin.") from your Salesforce admin.

## Add the Plugin for Your Team

The connection is saved on a team, not on the org. If several teams use Grok Bot, repeat these tasks for each team.

If you're an org admin, check that your workspace matches the team that you want to add the plugin for.

1. From your Cursor dashboard, under **Customizations**, go to **Plugins**.
2. Click **Create**, and then select **Browse Plugins**.
3. Next to **Salesforce in Grok Bot**, click **Add**.
    
    If the plugin isn't in the catalog or you can't add it, Salesforce might not be on your team's allowlist. To add it, from your Cursor dashboard, go to **Security**. Under **Marketplace and plugins**, add Salesforce to **First Party Plugins** > **Allow List**.

## Enter the Connection Values

Enter the consumer key, consumer secret, and MCP server URL for the Salesforce in Grok Bot plugin. To rotate the consumer secret later, repeat these steps.

1. From your Cursor dashboard, under **Customizations**, go to **Plugins**.
2. Next to **Salesforce in Grok Bot**, click **...**, and then select **View Details**.
3. To give the plugin to all your users automatically, select **On by Default** at the bottom of the window.
4. At the top of the window, next to the close button, click **...**, and then select **Configure Variables**.
5. Enter these values.
    
    - **Consumer Key**: The consumer key.
    - **Consumer Secret**: The consumer secret.
    - **MCP Server URL**: https://api.salesforce.com/platform/mcp/v1/platform/headless-360.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_important.png)
        
        Important Grok Bot doesn't show the saved values. Enter all three values each time you edit them. The values apply to everyone on your Grok Bot team.
6. Click **Save**.
    
    The Salesforce in Grok Bot plugin appears in **Connect apps** in Grok Bot. A new external client app can take about 10 minutes to start working.

## Set Tool Restrictions for Your Team

If you want more control, you can choose which Salesforce tools your team can use in Grok Bot and require approval before Grok Bot runs them.

1. Make sure that members can use the Salesforce tools.
    
    1. From your Cursor dashboard, under **Customizations**, go to **Plugins**.
    2. Next to **Salesforce in Grok Bot**, click **...**, and then select **View Details**.
    3. Click **View Access**.
    4. Next to **Salesforce-headless-360**, click **...**.
    5. Under **Local tool access** and **Cloud tool access**, make sure that all of the plugin's tools are turned on: Discover, Describe, Dispatch, and Dispatch (Read-Only).
    
    Members can't use a tool that you turn off. For each tool that you leave on, members select **Always allow** or **Needs approval** in Grok Bot.
2. For Enterprise teams, you can set Grok Bot to require approval before it runs tools.
    
    1. From your Cursor dashboard, go to **Grok Bot**, and then go to **Agent Capabilities**.
    2. Turn on **Ask before connector executes a write**.
    
    When you turn on this setting, Grok Bot asks before any tool call from a third-party plugin, including Salesforce in Grok Bot. This applies even to tools that you allowed on the Plugins page and tools that members set to **Always allow**.
3. For Enterprise teams, you can set up Auto-Review.
    
    1. From your Cursor dashboard, go to **Grok Bot**, and then go to **Agent Capabilities**.
    2. Turn on **Enforce Auto-Review**.
    3. To add team rules, click **Configure Rules** under **Auto-Review Rules**.
    
    Auto-Review checks each action that Grok Bot is about to take, including Salesforce tool calls, and asks members for approval when needed. When you turn on this setting, members can't turn it off. Team rules can allow actions automatically or always ask first.

Next, share [Log In to Salesforce in Grok Bot (Beta)](https://help.salesforce.com/s/articleView?id=platform.grok_log_in.htm&release=264.0.0&type=5 "Connect Grok Bot to your Salesforce account so you can work with your Salesforce data in Grok Bot.") with your users. After you set up the plugin, each person logs in with their own Salesforce credentials.