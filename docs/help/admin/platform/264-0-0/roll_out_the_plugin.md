---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74e0bd1e2fd237c825e41cd9db3a42fe474a84f247bbd4b6973324a283e0ce72
title: Connect Claude to Salesforce and Roll Out the Plugin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/roll_out_the_plugin.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.roll_out_the_plugin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d5f73c51022c0c688f3efba870f001d8874abdec7f13f19c01b08c4f1a056a4
description: Add the Salesforce connector and the Salesforce plugin to Claude, connect them to your Salesforce org, and choose how the plugin becomes available to users.
products:
  - Platform
release: "264"
---
# Connect Claude to Salesforce and Roll Out the Plugin

Add the Salesforce connector and the Salesforce plugin to Claude, connect them to your Salesforce org, and choose how the plugin becomes available to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires Claude Team or Claude Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Use of Salesforce in Claude is subject to the Order Form Supplement for AIforce Software at [https://www.salesforce.com/company/legal/](https://www.salesforce.com/company/legal/).

An owner of your Claude organization completes these steps. This person might not be your Salesforce admin.

Before you begin, get the consumer key, consumer secret, and server URL from your Salesforce admin. See [Register Claude in the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.connect_claude_to_salesforce_mcp.htm&release=264.0.0&type=5 "Give Claude an agentic identity by registering it as an agent in the Headless Toolkit App. Then copy the consumer key, consumer secret, and server URL that Claude uses to connect to Salesforce.").

1. In Claude, add the Salesforce connector from the Claude directory at [https://claude.ai/directory/salesforce](https://claude.ai/directory/salesforce).
2. In the Salesforce connector's settings, enter the server URL in **Server URL**, the consumer key in **OAuth Client ID**, and the consumer secret in **OAuth Client Secret**.
3. Go to **Organization Settings** > **Plugins**, and add the **Salesforce** plugin.
4. Before you roll out the plugin, [set tool restrictions](https://help.salesforce.com/s/articleView?id=platform.set_tool_restrictions.htm&release=264.0.0&type=5 "Decide whether your users can create and update Salesforce records from Claude, or only view them. Set these limits with tool restrictions on the Salesforce connector that comes with the Salesforce plugin.") on the Salesforce connector.
5. Select a rollout option.
    - **Installed by Default**: Installs the plugin for everyone in your organization.
    - **Available to Install**: Users add the plugin themselves from Browse Plugins.
    - **User groups**: Makes the plugin available to specific groups, such as installed by default for the sales team only.

Users can now [sign in to Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.sign_in_to_salesforce_in_claude.htm&release=264.0.0&type=5 "Connect your Salesforce credentials to Claude so you can start using Salesforce in Claude.").

#### See Also

- [Set Up Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.set_up_salesforce_in_claude.htm&release=264.0.0&type=5 "Give your users access to their Salesforce data and skills in Claude. Use Salesforce Go to turn on Salesforce in Claude, register Claude in the Headless Toolkit App, and then add the Salesforce plugin in Claude.")