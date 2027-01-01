---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45e8372a1679308ea7706e8db2d5e313e50bab619636be475a53f6e0d68e8a0e
title: Set Up Territory Assignments for Opportunity Splits and Opportunity Product Splits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/teamselling_set_up_territory_for_oppty_splits_product_splits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.teamselling_set_up_territory_for_oppty_splits_product_splits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f2c296db23d3da8ec324af50f61dbf2875b5103a32a7a4316da6019ef5c07d9
description: Prepare your sales teams to see how territories contribute to overall sales by assigning opportunity splits and opportunity product splits to territories.
products:
  - Sales Cloud
release: "264"
---
# Set Up Territory Assignments for Opportunity Splits and Opportunity Product Splits

Prepare your sales teams to see how territories contribute to overall sales by assigning opportunity splits and opportunity product splits to territories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40973e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40973e66 ">To enable Sales Territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40973e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40973e66 ">To configure territory types, territory models, and territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40973e66 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Territories</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40973e66 ">To enable Opportunity Splits and Opportunity Product Splits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40973e66 ">Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40973e66 ">To add fields to Opportunity Splits and Opportunity Product Splits page
              layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40973e66 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

To set up splits to include territory assignments, complete these setup steps.

1. [Enable sales territories and related features.](https://help.salesforce.com/s/articleView?id=sales.tm2_manage_organization_territories.htm&type=5&language=en_US)
2. [Configure territory types, configure territory models, and set up your territories.](https://help.salesforce.com/s/articleView?id=sales.tm2_build_territory_model.htm&type=5&language=en_US)
3. [Turn on Opportunity Splits.](https://help.salesforce.com/s/articleView?id=sales.teamselling_opp_splits_setup_sequence.htm&type=5&language=en_US)
4. [Set up Opportunity Product Splits.](https://help.salesforce.com/s/articleView?id=sales.teamselling_set_up_product_splits.htm&type=5&language=en_US)
5. Finally, so your users can assign territories to splits, add the Split Territory field on the Opportunity Split and Opportunity Product Split multi-line page layouts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note To assign territories to splits, you must have an active territory model with territories.