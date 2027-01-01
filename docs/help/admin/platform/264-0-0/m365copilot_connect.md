---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62b3a18017554ba934f3107b9f53ab05813969676cdada875ec7d95842a6e4ec
title: Connect Microsoft 365 Copilot to the Salesforce MCP Server (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/m365copilot_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.m365copilot_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e5919718934040f5f4c1df96b3faa07c8a287444cce3167a122a60d3f6cb320
description: In the Microsoft 365 admin center, add the Salesforce (beta) connector, enter the credentials from your External Client App, and authorize the connection. Microsoft 365 Copilot then reaches your Salesforce data through the Salesforce MCP server.
products:
  - Platform
release: "264"
---
# Connect Microsoft 365 Copilot to the Salesforce MCP Server (Beta)

In the Microsoft 365 admin center, add the Salesforce (beta) connector, enter the credentials from your External Client App, and authorize the connection. Microsoft 365 Copilot then reaches your Salesforce data through the Salesforce MCP server.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Microsoft 365 Copilot license</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Microsoft Copilot is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Before you begin, get the consumer key and consumer secret from your Salesforce admin, and allow pop-up windows in your browser. To authorize the connector, you log in to Salesforce, so make sure that you have the Salesforce in Microsoft Copilot User permission set.

1. In the Microsoft 365 admin center, go to **Copilot** > **Connectors**.
2. Click **Add connection**, search for **Salesforce (beta)**, and select it.
    
    Don't select the Microsoft connector for Salesforce, which is a different product.
3. For **Authentication type**, select **OAuth 2.0**.
4. Enter the consumer key in the client ID field, and enter the consumer secret in the client secret field.
5. Click **Authorize**, and log in to Salesforce.
6. Choose who can use the connector: everyone in your organization, or specific users and groups.
7. Click **Create**.
    
    The connector can take about 30 minutes to become available.

Next, [roll out Salesforce in Microsoft Copilot](https://help.salesforce.com/s/articleView?id=platform.m365copilot_roll_out.htm&release=264.0.0&type=5 "Choose which users get the Salesforce plugin in Microsoft 365 Copilot. Install the plugin in the Microsoft 365 admin center, and approve the same users in your External Client App.") to your users.

#### See Also

- [Turn On Salesforce in Microsoft Copilot (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_turn_on.htm&release=264.0.0&type=5 "Use Salesforce Go to turn on Salesforce in Microsoft Copilot (Beta). We activate the Headless 360 MCP server and create a permission set and an external client app for you. Then you assign the permission set and give the external client app's consumer key and secret to your Microsoft 365 admin.")