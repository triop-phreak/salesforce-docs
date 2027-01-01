---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a7f47ccd628b2d26391ebd17e891a5240b21ab8eca1bf04fe6a8183db6d1b49
title: Billing Considerations for Semantic Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_billing_considerations_for_semantic_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_billing_considerations_for_semantic_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 025c639c735d784c4b97042f2b7c658d2b82b758ba744b0c18e9b60ee5969801
description: Use of the semantic layer impacts the consumption of credits used for billing in these usage types.
products:
  - Data 360
release: "264"
---
# Billing Considerations for Semantic Layer

Use of the semantic layer impacts the consumption of credits used for billing in these usage types.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_tip.png)

Tip

This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US&type=5).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:16.666666666666664%">
        <col style="width:16.666666666666664%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23135e48">Digital Wallet Card</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23135e51">Usage Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23135e54">Usage Type Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23135e57">Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d23135e48 "><span>Data Services</span></td>

          <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d23135e51 ">Data Queries</td>

          <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23135e54 ">
            <p>Usage is calculated based on the number of records
              processed. </p>
            <p>The count of records processed depends on the structure of a query as well as
              other related factors such as the total number of records in the objects being
              queried.</p>
            <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows
              processed is based on the total number of processed rows in the source object, not the
              number of rows pertaining to the particular data space.</p>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d23135e57 ">Queries can be generated from any source that calls the semantic layer. This
            includes queries executed by Tableau Next, via the API, from Data 360 reports,
            semantic layer test models, or other sources.</td>

        </tr>
        <tr class="">
          <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d23135e48 "><span>Data Services</span></td>

          <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d23135e51 ">Data Federation or Sharing Rows
            Accessed</td>

          <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23135e54 ">
            <p>For data federation, usage
              is calculated based on the number of records retrieved from the source. For a data share,
              usage is calculated based on the number of rows returned to fulfill an external data lake’s
              request. The number of rows accessed depends on the structure of the query and isn’t the
              same as the number of rows in the source data.</p>
            <p>For data sharing between Data 360 orgs,
              this usage type applies to the target org for all queries. </p>
            <p style="margin-bottom:0;">For external data shares,
              this usage type applies only to cross-cloud and cross-region queries. There’s no credit
              consumption if the query originates from the same region and the same cloud.</p>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d23135e57 ">This category can be billed if a query calls for data accessible via data
            federation.</td>

        </tr>
      </tbody>
    </table>

For more information on how Data 360 usage is billed, refer to your contract or contact your account executive.