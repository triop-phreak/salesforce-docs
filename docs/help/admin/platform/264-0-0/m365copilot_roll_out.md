---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4de38ec71fcb05699f40a5f9024e7f4bb93a43cfd659d9e0fca604c45ec599a8
title: Roll Out Salesforce in Microsoft Copilot (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/m365copilot_roll_out.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.m365copilot_roll_out.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4da5b838a0920eb18c5f1d39f7bdedd2d34de66ad7c0dd7ba53e75962e3adc58
description: Choose which users get the Salesforce plugin in Microsoft 365 Copilot. Install the plugin in the Microsoft 365 admin center, and approve the same users in your External Client App.
products:
  - Platform
release: "264"
---
# Roll Out Salesforce in Microsoft Copilot (Beta)

Choose which users get the Salesforce plugin in Microsoft 365 Copilot. Install the plugin in the Microsoft 365 admin center, and approve the same users in your External Client App.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Microsoft 365 Copilot license</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Microsoft Copilot is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Install the Salesforce plugin for the same users who can use the Salesforce connector.

1. In the Microsoft 365 admin center, go to **Agents** > **Tools**.
2. Click the Salesforce plugin.
    
    Don't confuse it with the Salesforce agent under **Agents** | **All agents**, which is part of Salesforce for Microsoft Teams, a separate app. See [Salesforce for Microsoft Teams (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_overview.htm&type=5&language=en_US).
3. Click **Install**.
4. Select **All users**, or select **Specific users or groups** and select the users.
5. Click **Next**, and then click **Install**.

Users might need to restart Microsoft 365 Copilot before the plugin appears. For more about each option, including how to make the plugin available in the App Store, see [Manage plugins for Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/cowork-manage-plugins) in the Microsoft documentation.

In Salesforce, make sure that these users have the Salesforce in Microsoft Copilot User permission set. See [Turn On Salesforce in Microsoft Copilot (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_turn_on.htm&release=264.0.0&type=5 "Use Salesforce Go to turn on Salesforce in Microsoft Copilot (Beta). We activate the Headless 360 MCP server and create a permission set and an external client app for you. Then you assign the permission set and give the external client app's consumer key and secret to your Microsoft 365 admin.").

Users can now [log in to Salesforce in Microsoft Copilot](https://help.salesforce.com/s/articleView?id=platform.m365copilot_sign_in.htm&release=264.0.0&type=5 "Connect your Salesforce account to Microsoft 365 Copilot so that you can work with your Salesforce data in Copilot.").

#### See Also

- [Turn On Salesforce in Microsoft Copilot (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_turn_on.htm&release=264.0.0&type=5 "Use Salesforce Go to turn on Salesforce in Microsoft Copilot (Beta). We activate the Headless 360 MCP server and create a permission set and an external client app for you. Then you assign the permission set and give the external client app's consumer key and secret to your Microsoft 365 admin.")