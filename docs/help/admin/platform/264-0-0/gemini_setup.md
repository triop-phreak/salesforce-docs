---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abbeff1ac479c50bf9acbd171517a3c43ea806207eeacb5c1be50e358309a60d
title: Set Up Salesforce in Google Gemini (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/gemini_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.gemini_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86ff6df70eaf983282a72e73c36dfe6506ef1f9cf3ad979f831fd28120be96ee
description: Give your team their Salesforce data and skills in the Gemini agent. Turn on Salesforce in Google Gemini (Beta) from Salesforce Go, get the consumer key and secret for your Gemini admin, and then connect the Gemini agent to Salesforce.
products:
  - Platform
release: "264"
---
# Set Up Salesforce in Google Gemini (Beta)

Give your team their Salesforce data and skills in the Gemini agent. Turn on Salesforce in Google Gemini (Beta) from Salesforce Go, get the consumer key and secret for your Gemini admin, and then connect the Gemini agent to Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Gemini Agent edition</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Google Gemini is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## How Setup Works

Setup involves two roles in two products. The Salesforce admin works first, in Salesforce. The Gemini admin works second, in Gemini.

- The Salesforce admin turns on Salesforce in Google Gemini (Beta), and then sends the My Domain URL, the consumer key, and the consumer secret to the Gemini admin. Share the secret securely.
- The Gemini admin uses these values to connect the Gemini agent to Salesforce.

After setup, users can [log in to Salesforce from Gemini](https://help.salesforce.com/s/articleView?id=platform.gemini_log_in.htm&release=264.0.0&type=5 "Connect the Gemini agent to your Salesforce account so that you can work with your Salesforce data in Gemini.").

1. **[Security, Permissions, and Data Handling for Salesforce in Google Gemini (Beta)](https://help.salesforce.com/s/articleView?id=platform.gemini_security.htm&release=264.0.0&type=5)**  
    Salesforce in Google Gemini (Beta) uses the same permission model as the rest of Salesforce. The Gemini agent sees only the data that each user can access, and your company's agreement with Google governs how the data is handled after it leaves Salesforce. Keep these security and data handling considerations in mind when you set up Salesforce in Google Gemini (Beta).
2. **[Turn On Salesforce in Google Gemini (Beta)](https://help.salesforce.com/s/articleView?id=platform.gemini_turn_on.htm&release=264.0.0&type=5)**  
    Use Salesforce Go to turn on Salesforce in Google Gemini (Beta). We activate the Headless 360 MCP server, and create the permission set and external client app that the Gemini agent uses. You'll need to assign the permission set to your users and get the consumer key and secret for the Gemini admin.
3. **[Get the Consumer Key and Secret for the Gemini Agent (Beta)](https://help.salesforce.com/s/articleView?id=platform.gemini_get_key.htm&release=264.0.0&type=5)**  
    In Salesforce, copy the consumer key and secret from the external client app, and give them to your Gemini admin.
4. **[Connect the Gemini Agent to Salesforce (Beta)](https://help.salesforce.com/s/articleView?id=platform.gemini_connect.htm&release=264.0.0&type=5)**  
    In Gemini, add the Salesforce Headless 360 connector with the consumer key and secret from your Salesforce admin. Then choose how the Gemini agent confirms changes to Salesforce records.
5. **[Test Salesforce in Google Gemini in a Sandbox (Beta)](https://help.salesforce.com/s/articleView?id=platform.gemini_sandbox.htm&release=264.0.0&type=5)**  
    Try Salesforce in Google Gemini with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect Gemini to your sandbox yourself. Register Gemini as an agent in the Headless Toolkit App, and then connect Gemini to your sandbox's Salesforce MCP server.