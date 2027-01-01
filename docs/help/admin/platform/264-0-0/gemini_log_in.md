---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae4b66f5bfdf8d29ba92879bf1b3af8c10201ff3379d9ea5a2d9b00b5b820d14
title: Log In to Salesforce in Google Gemini (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/gemini_log_in.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.gemini_log_in.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32801e72d0938a1a17b80c4de9d3d16ae633d3cfe49d643954f2a3e56ad9477a
description: Connect the Gemini agent to your Salesforce account so that you can work with your Salesforce data in Gemini.
products:
  - Platform
release: "264"
---
# Log In to Salesforce in Google Gemini (Beta)

Connect the Gemini agent to your Salesforce account so that you can work with your Salesforce data in Gemini.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Gemini Agent edition</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Google Gemini is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Before you begin, make sure that your Salesforce admin has given you access, and that the Salesforce connector is available to you in Gemini.

1. In the Gemini app, click **Customize**. Then, go to the **Connectors** tab and search for **Salesforce Headless 360**.
2. Add the connector. Review the terms, and click **Connect**.
3. When prompted, sign in with your Salesforce credentials and approve the requested permissions.
    
    If you're logged in to a different Salesforce org in the same browser, your login can fail, or Gemini can connect to the wrong org. First log in to the org that you want to connect, or use a private browser window.
4. Next, install the plugin to get access to the pre-built skills. Go to the **Plugins** tab, and then search for and add the **Salesforce** plugin.
5. To test the connection, enter a prompt such as What does my day look like?
    
    To learn what you can ask, see [How Skills Work in Salesforce in Google Gemini (Beta)](https://help.salesforce.com/s/articleView?id=platform.gemini_how_skills_work.htm&release=264.0.0&type=5 "Skills are built-in instructions that tell Gemini which Salesforce data to get and what to do with it. Ask in your own words, and Gemini picks the right skill. Skills are included in the Salesforce plugin that you install after connecting to the Salesforce Headless 360 connector.").