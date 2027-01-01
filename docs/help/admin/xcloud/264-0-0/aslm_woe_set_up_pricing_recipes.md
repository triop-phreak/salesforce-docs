---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c86ce18693a4a4ff0730786598c182dc26837a642da5acee3e0c9197540db71
title: Set up Pricing Recipes for Work Order Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_woe_set_up_pricing_recipes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_set_up_pricing_recipes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cbf997c5fe80a2329ce222a1cbba043cd8bbab0ebd254685c2f39d3e16c79f2
description: Add pricing recipes and associate data from selected objects with lookup tables.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set up Pricing Recipes for Work Order Estimation

Add pricing recipes and associate data from selected objects with lookup tables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4833e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4833e70 ">To set up Salesforce Pricing</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4833e70 ">Salesforce Pricing admin AND Salesforce Pricing Manager AND Salesforce Pricing Design
              Time User</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Pricing Recipes, and then select **Pricing Recipes**.
2. Click **Add**, and then enter a recipe name such as IFSDefaultRecipe. If necessary, set it as the default.