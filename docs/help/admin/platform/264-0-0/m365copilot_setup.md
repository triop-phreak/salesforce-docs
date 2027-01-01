---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59c83a597a47ccd7dfd35b4d04de3066d419aefeed0cdd50ce934f608bc2c864
title: Set Up Salesforce in Microsoft Copilot (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/m365copilot_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.m365copilot_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f091174f8b87d38b5cdfb4276bd584a15aff07518e1719c2d1bb0ea8fd95af3
description: Set up Salesforce in Microsoft Copilot (Beta) so your users can work with Salesforce data and skills in Microsoft 365 Copilot. Turn it on in Salesforce Go, and then add the connector in the Microsoft 365 admin center.
products:
  - Platform
release: "264"
---
# Set Up Salesforce in Microsoft Copilot (Beta)

Set up Salesforce in Microsoft Copilot (Beta) so your users can work with Salesforce data and skills in Microsoft 365 Copilot. Turn it on in Salesforce Go, and then add the connector in the Microsoft 365 admin center.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Microsoft 365 Copilot license</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Microsoft Copilot is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Requirements

- **Microsoft**: A Microsoft 365 Copilot license for each user.
- **Microsoft admin**: A tenant administrator or a user with the Copilot administrator role in the Microsoft 365 admin center.
- **Microsoft tenant**: A commercial Microsoft 365 tenant.

During the beta release, Microsoft 365 Government tenants (GCC, GCC High, and DoD) aren't supported.

## How Setup Works

Setup involves two roles in two products. The Salesforce admin works first, in Salesforce. The Microsoft 365 admin works second, in the Microsoft 365 admin center.

- The Salesforce admin [turns on Salesforce in Microsoft Copilot (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_turn_on.htm&release=264.0.0&type=5 "Use Salesforce Go to turn on Salesforce in Microsoft Copilot (Beta). We activate the Headless 360 MCP server and create a permission set and an external client app for you. Then you assign the permission set and give the external client app's consumer key and secret to your Microsoft 365 admin.") and gets the consumer key and secret from the external client app.
- The Microsoft 365 admin [connects Microsoft 365 Copilot to Salesforce](https://help.salesforce.com/s/articleView?id=platform.m365copilot_connect.htm&release=264.0.0&type=5 "In the Microsoft 365 admin center, add the Salesforce (beta) connector, enter the credentials from your External Client App, and authorize the connection. Microsoft 365 Copilot then reaches your Salesforce data through the Salesforce MCP server.").

If two people set up Salesforce in Microsoft Copilot, the Salesforce admin sends the consumer key and consumer secret to the Microsoft 365 admin. Share the secret securely.

1. **[Security, Permissions, and Data Handling for Salesforce in Microsoft Copilot (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_security.htm&release=264.0.0&type=5)**  
    Salesforce in Microsoft Copilot uses the same permission model as the rest of Salesforce. Microsoft 365 Copilot sees only the data that each user can access. Learn how users log in, how admins control access, and who governs your data after it reaches Microsoft.
2. **[Turn On Salesforce in Microsoft Copilot (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_turn_on.htm&release=264.0.0&type=5)**  
    Use Salesforce Go to turn on Salesforce in Microsoft Copilot (Beta). We activate the Headless 360 MCP server and create a permission set and an external client app for you. Then you assign the permission set and give the external client app's consumer key and secret to your Microsoft 365 admin.
3. **[Connect Microsoft 365 Copilot to the Salesforce MCP Server (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_connect.htm&release=264.0.0&type=5)**  
    In the Microsoft 365 admin center, add the Salesforce (beta) connector, enter the credentials from your External Client App, and authorize the connection. Microsoft 365 Copilot then reaches your Salesforce data through the Salesforce MCP server.
4. **[Roll Out Salesforce in Microsoft Copilot (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_roll_out.htm&release=264.0.0&type=5)**  
    Choose which users get the Salesforce plugin in Microsoft 365 Copilot. Install the plugin in the Microsoft 365 admin center, and approve the same users in your External Client App.
5. **[Test Salesforce in Microsoft Copilot in a Sandbox (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_sandbox.htm&release=264.0.0&type=5)**  
    Try Salesforce in Microsoft Copilot with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect Microsoft 365 Copilot to your sandbox yourself. Register Microsoft 365 Copilot as an agent in the Headless Toolkit App, and then connect Microsoft 365 Copilot to your sandbox's Salesforce MCP server.