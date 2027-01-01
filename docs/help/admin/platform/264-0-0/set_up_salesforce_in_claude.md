---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f61ac43a4995a9a415ca7cf0464f50859c1798a87ff9a6e738460361c0f1834
title: Set Up Salesforce in Claude
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/set_up_salesforce_in_claude.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.set_up_salesforce_in_claude.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b64f5cd758f0df12c277665c28938be38ab639ba8e089442b9852158b05c191
description: Give your users access to their Salesforce data and skills in Claude. Use Salesforce Go to turn on Salesforce in Claude, register Claude in the Headless Toolkit App, and then add the Salesforce plugin in Claude.
products:
  - Platform
release: "264"
---
# Set Up Salesforce in Claude

Give your users access to their Salesforce data and skills in Claude. Use Salesforce Go to turn on Salesforce in Claude, register Claude in the Headless Toolkit App, and then add the Salesforce plugin in Claude.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires Claude Team or Claude Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Use of Salesforce in Claude is subject to the Order Form Supplement for AIforce Software at [https://www.salesforce.com/company/legal/](https://www.salesforce.com/company/legal/).

## Requirements

- Claude licenses for your users. Salesforce doesn't provide Claude licenses. Get them from Anthropic.
- A direct Anthropic subscription. Companies that access Claude only through a third-party cloud provider, such as AWS Bedrock or Google Cloud Vertex AI, can't currently use Salesforce in Claude.
- Flex Credits and Digital Wallet. Without Flex Credits, you can't set up Salesforce in Claude in Salesforce Go. To check whether your org has Flex Credits, or to get them, see [Prepare Your Org for the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&type=5&language=en_US). To learn how Salesforce in Claude uses Flex Credits, see [How Third-Party Agents Are Metered](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_meter_third_party_agents.htm&type=5&language=en_US). To learn how agent actions are billed, see [Billing Considerations for Agent Actions](https://help.salesforce.com/s/articleView?id=platform.aif_billing.htm&release=264.0.0&type=5 "AIforce allows AI agents to work with Salesforce without going through the Salesforce user interface. Agent Actions are calls made by a registered third-party agent to the Salesforce Platform, whether directly or over Model Context Protocol (MCP). Each action carries the Headless Toolkit capabilities that registration unlocks: the agent's own identity, scoped access, metadata-driven agent UI, Metadata Grounding, and the Headless Experience Layer (HXL). Registered third-party agents perform work in Salesforce through Agent Actions.").
- Data 360, turned on in your org.
- The Headless Toolkit Manage permission set, assigned to the admin who registers Claude.

## How Setup Works

Setup involves a Salesforce admin and a Claude admin, who is an owner of your Claude organization. The Claude admin might not be your Salesforce admin. If you fill both roles, start in Salesforce. That's where you get the consumer key, consumer secret, and server URL for Claude.

1. The Salesforce admin [turns on Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.turn_on_salesforce_in_claude.htm&release=264.0.0&type=5 "Use Salesforce Go to turn on Salesforce in Claude. Salesforce Go activates the Salesforce MCP server and creates the permission set that your Claude users need. Then you assign the permission set to your users.") in Salesforce Go and assigns the Claude Headless 360 App User permission set.
2. The Salesforce admin [registers Claude in the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.connect_claude_to_salesforce_mcp.htm&release=264.0.0&type=5 "Give Claude an agentic identity by registering it as an agent in the Headless Toolkit App. Then copy the consumer key, consumer secret, and server URL that Claude uses to connect to Salesforce."), and then gives the consumer key, consumer secret, and server URL to the Claude admin. Share the secret securely.
3. The Claude admin [adds the Salesforce connector and the Salesforce plugin to Claude](https://help.salesforce.com/s/articleView?id=platform.roll_out_the_plugin.htm&release=264.0.0&type=5 "Add the Salesforce connector and the Salesforce plugin to Claude, connect them to your Salesforce org, and choose how the plugin becomes available to users."), enters the server URL, consumer key, and consumer secret, and rolls out the plugin.
4. Optionally, the Claude admin [sets tool restrictions](https://help.salesforce.com/s/articleView?id=platform.set_tool_restrictions.htm&release=264.0.0&type=5 "Decide whether your users can create and update Salesforce records from Claude, or only view them. Set these limits with tool restrictions on the Salesforce connector that comes with the Salesforce plugin.") to control which actions need approval.

Salesforce Go lists these steps on its Salesforce in Claude page, so you can track your progress as you go.

## Try It in a Sandbox

To try Salesforce in Claude before you roll it out to your users, complete the same setup steps in a sandbox. The sandbox has its own consumer key, consumer secret, and server URL, so copy them from the sandbox, not from your production org.

## If You Used the Salesforce in Claude Beta

The generally available version of Salesforce in Claude connects through a new Salesforce MCP server, so your beta setup doesn't carry over. To switch, complete every setup step. Tool restrictions don't carry over either. If you restricted tools on the beta connector, set those restrictions again on the new Salesforce connector before your users log in. Then your users remove the beta plugin, add the Salesforce plugin, and log in. After everyone switches, remove the beta plugin and its Salesforce - Beta connector from Claude.

The beta MCP server retires in March 2027. Until then, your beta connection keeps working, so you can switch when you're ready. Skills that you or your users created keep working after the move.

1. **[Security, Permissions, and Data Handling for Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.security_permissions_and_data_handling.htm&release=264.0.0&type=5)**  
    Access control isn't a separate layer bolted on top of Salesforce in Claude. It's the same permission model Salesforce uses. Claude sees only what a given user is authorized to see, and uses only the records and fields that the user can access in Salesforce. Your existing profiles, permission sets, and sharing rules continue to apply.
2. **[Turn On Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.turn_on_salesforce_in_claude.htm&release=264.0.0&type=5)**  
    Use Salesforce Go to turn on Salesforce in Claude. Salesforce Go activates the Salesforce MCP server and creates the permission set that your Claude users need. Then you assign the permission set to your users.
3. **[Register Claude in the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.connect_claude_to_salesforce_mcp.htm&release=264.0.0&type=5)**  
    Give Claude an agentic identity by registering it as an agent in the Headless Toolkit App. Then copy the consumer key, consumer secret, and server URL that Claude uses to connect to Salesforce.
4. **[Connect Claude to Salesforce and Roll Out the Plugin](https://help.salesforce.com/s/articleView?id=platform.roll_out_the_plugin.htm&release=264.0.0&type=5)**  
    Add the Salesforce connector and the Salesforce plugin to Claude, connect them to your Salesforce org, and choose how the plugin becomes available to users.
5. **[Set Tool Restrictions for Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.set_tool_restrictions.htm&release=264.0.0&type=5)**  
    Decide whether your users can create and update Salesforce records from Claude, or only view them. Set these limits with tool restrictions on the Salesforce connector that comes with the Salesforce plugin.

#### See Also

- [Register Claude in the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.connect_claude_to_salesforce_mcp.htm&release=264.0.0&type=5 "Give Claude an agentic identity by registering it as an agent in the Headless Toolkit App. Then copy the consumer key, consumer secret, and server URL that Claude uses to connect to Salesforce.")
- [Turn On Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.turn_on_salesforce_in_claude.htm&release=264.0.0&type=5 "Use Salesforce Go to turn on Salesforce in Claude. Salesforce Go activates the Salesforce MCP server and creates the permission set that your Claude users need. Then you assign the permission set to your users.")
- [Connect Claude to Salesforce and Roll Out the Plugin](https://help.salesforce.com/s/articleView?id=platform.roll_out_the_plugin.htm&release=264.0.0&type=5 "Add the Salesforce connector and the Salesforce plugin to Claude, connect them to your Salesforce org, and choose how the plugin becomes available to users.")
- [Set Tool Restrictions for Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.set_tool_restrictions.htm&release=264.0.0&type=5 "Decide whether your users can create and update Salesforce records from Claude, or only view them. Set these limits with tool restrictions on the Salesforce connector that comes with the Salesforce plugin.")