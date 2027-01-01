---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e46e129a4a22ae18b4ba039fe16cac84d076285e7cbc76733383fdc4c410628
title: Set Up Salesforce in Grok Bot (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/grok_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.grok_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b140761dd4f3936706259b1f400ece71bd9d17b1df495cb1bce025e7ec00fdb1
description: Give your sales team their Salesforce data and skills in Grok Bot. Turn on Salesforce in Grok Bot (Beta) from Salesforce Go, and then connect Grok Bot to Salesforce.
products:
  - Platform
release: "264"
---
# Set Up Salesforce in Grok Bot (Beta)

Give your sales team their Salesforce data and skills in Grok Bot. Turn on Salesforce in Grok Bot (Beta) from Salesforce Go, and then connect Grok Bot to Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Grok Bot license from SpaceXSI</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Grok Bot is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## How Setup Works

Setup involves two roles in two products. The Salesforce admin works first, in Salesforce. The Grok Bot admin works second, in Grok Bot.

- The Salesforce admin turns on Salesforce in Grok Bot (Beta), gets the consumer key and secret, and sends both to the Grok Bot admin. Share the secret securely.
- The Grok Bot admin uses the consumer key and secret to connect Grok Bot to Salesforce.

After setup, users can [log in to Salesforce from Grok Bot](https://help.salesforce.com/s/articleView?id=platform.grok_log_in.htm&release=264.0.0&type=5 "Connect Grok Bot to your Salesforce account so you can work with your Salesforce data in Grok Bot.").

1. **[Security and Data Handling for Salesforce in Grok Bot (Beta)](https://help.salesforce.com/s/articleView?id=platform.grok_security.htm&release=264.0.0&type=5)**  
    Salesforce in Grok Bot (Beta) uses the same permission model as the rest of Salesforce. Grok Bot sees only the data that your users can access, and your company's agreement with SpaceXSI governs how the data is handled after it leaves Salesforce. Keep these security and data handling considerations in mind when you set up Salesforce in Grok Bot (Beta).
2. **[Turn On Salesforce in Grok Bot (Beta)](https://help.salesforce.com/s/articleView?id=platform.grok_turn_on.htm&release=264.0.0&type=5)**  
    Use Salesforce Go to turn on Salesforce in Grok Bot (Beta). We activate the Headless 360 MCP server, and create the permission set and external client app that Grok Bot uses. You'll need to assign the permission set to your users and get the consumer key and secret for the Grok Bot admin.
3. **[Get the Consumer Key and Secret for Grok Bot (Beta)](https://help.salesforce.com/s/articleView?id=platform.grok_get_key.htm&release=264.0.0&type=5)**  
    In Salesforce, copy the consumer key and secret from the external client app, and give them to your Grok Bot admin.
4. **[Connect Grok Bot to Salesforce (Beta)](https://help.salesforce.com/s/articleView?id=platform.grok_connect.htm&release=264.0.0&type=5)**  
    In your Cursor dashboard, add the Salesforce in Grok Bot plugin to your team, and then enter the consumer key and secret from your Salesforce admin.
5. **[Test Salesforce in Grok Bot in a Sandbox (Beta)](https://help.salesforce.com/s/articleView?id=platform.grok_sandbox.htm&release=264.0.0&type=5)**  
    Try Salesforce in Grok Bot with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect Grok Bot to your sandbox yourself. Register Grok Bot as an agent in the Headless Toolkit App, and then connect Grok Bot to your sandbox's Salesforce MCP server.