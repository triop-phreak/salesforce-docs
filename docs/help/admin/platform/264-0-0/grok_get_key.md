---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 408145ed6930e5a16d2027dae11916d48bcd5e5e232bdc194d6d740179154479
title: Get the Consumer Key and Secret for Grok Bot (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/grok_get_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.grok_get_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dda008b1bed78a1f2f406923500d074fd17d1b242d19133e29c2c17ef4994f1
description: In Salesforce, copy the consumer key and secret from the external client app, and give them to your Grok Bot admin.
products:
  - Platform
release: "264"
---
# Get the Consumer Key and Secret for Grok Bot (Beta)

In Salesforce, copy the consumer key and secret from the external client app, and give them to your Grok Bot admin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Grok Bot license from SpaceXSI</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9348e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9348e79 ">To view the consumer key and secret:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9348e79 ">View External Client App Consumer Secrets in Metadata</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Grok Bot is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Before you begin, [turn on Salesforce in Grok Bot (Beta)](https://help.salesforce.com/s/articleView?id=platform.grok_turn_on.htm&release=264.0.0&type=5 "Use Salesforce Go to turn on Salesforce in Grok Bot (Beta). We activate the Headless 360 MCP server, and create the permission set and external client app that Grok Bot uses. You'll need to assign the permission set to your users and get the consumer key and secret for the Grok Bot admin.").

1. From Setup, in the **Quick Find** box, enter External Client App Manager, and then select **External Client App Manager**.
    
    Or, in Salesforce Go, on the Finish Connecting Your External Client App step, select **Go to the ECA**.
2. Open **SpaceXSI Grok Bot Integration**.
3. On the **Settings** tab, under **OAuth Settings**, click **Consumer Key and Secret**. Verify your identity, and then copy the consumer key and consumer secret.
4. Give the consumer key and the consumer secret to your Grok Bot admin. Share the secret securely.

Next, your Grok Bot admin [connects Grok Bot to Salesforce](https://help.salesforce.com/s/articleView?id=platform.grok_connect.htm&release=264.0.0&type=5 "In your Cursor dashboard, add the Salesforce in Grok Bot plugin to your team, and then enter the consumer key and secret from your Salesforce admin.").