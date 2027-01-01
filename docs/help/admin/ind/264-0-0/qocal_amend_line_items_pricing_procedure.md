---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 971e7c52250a2e430c9828c763b73cdc11d106ceb681c18cc31047e8ca65cf4c
title: Update Quote and Order Actions After Pricing Procedure Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_amend_line_items_pricing_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_amend_line_items_pricing_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9b311c781d2533ce4855fd21b2cdb1647ccd175a403dee4686926532bbe9bcb
description: Actions don't update when a pricing procedure changes an amended line item's sales price. Use a post-pricing Apex class to update the actions.
products:
  - Revenue Cloud
release: "264"
---
# Update Quote and Order Actions After Pricing Procedure Changes

Actions don't update when a pricing procedure changes an amended line item's sales price. Use a post-pricing Apex class to update the actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119943e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>

          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119943e71 ">To set up and use advanced detail line pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119943e71 ">
              <p>Salesforce admin</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Pricing Design Time User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

When you amend an asset, Revenue Cloud determines the action for each quote line item or order item, such as Amend or No Change. The action resolution service sets the action based on changes to the line item, and it runs before the pricing procedure. If the pricing procedure changes the sales price of an amendment line item, for example, by using a calculation matrix, the action doesn't update right away. Revenue Cloud re-evaluates the action only when you run a new transaction.

If you change the sales price manually, the action does update to Amend as expected, because a manual change happens before Revenue Cloud determines the action.

To show the updated action immediately after the pricing procedure changes the sales price, add a custom post-pricing Apex class that explicitly updates the action.

Create a post-pricing Apex class that updates the quote action or order action for each line item whose sales price the pricing procedure changes. See the example section. Model your class on the example in [Use Advanced Transaction Detail Line Pricing to Map Custom Fields](https://help.salesforce.com/s/articleView?id=ind.qocal_advanced_detail_line_pricing_for_custom_and_derived_products.htm&type=5&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important When the Sales Price Amendments setting is on, changing the sales price on an amendment line item can generate detail lines. If you don't need detail lines, from Setup, find and select **Revenue Settings**, and then turn off **Sales Price Amendments**.