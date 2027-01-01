---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bfc70a1bb65f9ab4ead5f131960cf0456c35c8ed8f8b8199e24bee456bcddf1
title: Claims Analysis for Claims Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_analytics_warranty_claims_analysis_embedded_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_analytics_warranty_claims_analysis_embedded_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3639072d52e51ffd7518e648126331ddf96daeade7a20d33a64885a97e6daa7b
description: Use the Claims Analysis dashboard embedded in the Claims page to get a quick view on the trends of claims filed in the past. Use the insights to understand the patterns and trends and take decisions on approving or rejecting a claim.
products:
  - Manufacturing
release: "264"
---
# Claims Analysis for Claims Page

Use the Claims Analysis dashboard embedded in the Claims page to get a quick view on the trends of claims filed in the past. Use the insights to understand the patterns and trends and take decisions on approving or rejecting a claim.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Manufacturing Cloud and CRM Analytics for Warranty Lifecycle Management are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61399e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61399e63 ">To access CRM Analytics for Warranty Lifecycle Management dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61399e63 ">CRM Analytics Plus User AND Analytics for Manufacturing User or RI for
              Manufacturing User</td>

          </tr>
        </tbody>
      </table>

Filter the charts on the Claims Analysis - Embedded dashboard based on causal part and a specific period. You can view the values for various KPIs and see the trend chart for each KPI to analyze the progress over time. The dashboard also shows the current claim processing time and the average days to process claims.

Embed the Claims Analysis dashboard in the Claims page using the following filter string information:

`{"datasets":{"Warranty_ClaimCoverage":[{"fields":["ClaimItem.ClaimId"], "filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}`

For general instructions on embedding the dashboards, see [Embed Dashboards in Lightning Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_lightning.htm&type=5&language=en_US).