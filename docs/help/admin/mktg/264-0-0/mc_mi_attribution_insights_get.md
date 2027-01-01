---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4ceabbb508738187e2109e1ff2d7d0eb46fce7321f3ac6336087f9810a4041b
title: Get Attribution Insights (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_attribution_insights_get.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_attribution_insights_get.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cc758de445ae73b681ee2df05f20f0f7d6c667c1157918519173389ab0d8148
description: Click Get Insights on an attribution dashboard. The agent returns the summary right away, and you can continue the conversation from there.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Get Attribution Insights (Beta)

Click Get Insights on an attribution dashboard. The agent returns the summary right away, and you can continue the conversation from there.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)

Note Attribution Insights is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6479e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6479e75 ">To get attribution insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6479e75 ">Marketing Intelligence User</td>

          </tr>
        </tbody>
      </table>

**Before You Begin**

Ask your Salesforce admin to turn on **Attribution Insights** in the Feature Manager in Marketing Intelligence. Then make sure that:

- An attribution model is configured.
- The touch-based attribution dashboard uses the latest version of the data model. If Attribution Insights isn't available, ask your Salesforce admin to upgrade the data model in Marketing Intelligence Setup.

1. In Marketing Intelligence, on the Data Analytics tab, open a touch-based attribution dashboard.
2. To narrow the chat, filter by campaign, date range, or both. To include the full dashboard, leave the filters set to **All**.
3. Click **Get Insights**. The agent shows insights for the filters on the dashboard. Continue the conversation to ask follow-up questions.

**Considerations for Attribution Insights**

- A count-based dashboard returns up to four insights. A revenue dashboard returns up to seven.
- Each dashboard keeps its own summary.
- If filtered data doesn’t contain a pattern, the related insight isn’t shown.
- Journeys that use one channel don’t include channel-sequence information.
- Filter by more than one campaign when an insight depends on multiple campaigns.