---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3270fa5ae5e9e6bdf91b028af1aeac4d3027c0261adacbecec72e0dae95cce50
title: Get the Consumer Key and Secret for the Gemini Agent (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/gemini_get_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.gemini_get_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50979460dab03aaad9d8b26606b368441ba77649cab2afeef63ae674eed89a0a
description: In Salesforce, copy the consumer key and secret from the external client app, and give them to your Gemini admin.
products:
  - Platform
release: "264"
---
# Get the Consumer Key and Secret for the Gemini Agent (Beta)

In Salesforce, copy the consumer key and secret from the external client app, and give them to your Gemini admin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Gemini Agent edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13963e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13963e79 ">To view the consumer key and secret:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13963e79 ">View External Client App Consumer Secrets in Metadata</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Google Gemini is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Before you begin, [turn on Salesforce in Google Gemini (Beta)](https://help.salesforce.com/s/articleView?id=platform.gemini_turn_on.htm&release=264.0.0&type=5 "Use Salesforce Go to turn on Salesforce in Google Gemini (Beta). We activate the Headless 360 MCP server, and create the permission set and external client app that the Gemini agent uses. You'll need to assign the permission set to your users and get the consumer key and secret for the Gemini admin.").

1. From Setup, in the **Quick Find** box, enter External Client App Manager, and then select **External Client App Manager**.
    
    Or, in Salesforce Go, on the Finish Connecting Your External Client App step, select **Go to the ECA**.
2. Open **Google Gemini Integration**.
3. On the **Settings** tab, under **OAuth Settings**, click **Consumer Key and Secret**. Verify your identity, and then copy the consumer key and consumer secret.
4. Give the consumer key, the consumer secret, and your My Domain URL to your Gemini admin. Share the secret securely.

Next, your Gemini admin [connects the Gemini agent to Salesforce](https://help.salesforce.com/s/articleView?id=platform.gemini_connect.htm&release=264.0.0&type=5 "In Gemini, add the Salesforce Headless 360 connector with the consumer key and secret from your Salesforce admin. Then choose how the Gemini agent confirms changes to Salesforce records.").