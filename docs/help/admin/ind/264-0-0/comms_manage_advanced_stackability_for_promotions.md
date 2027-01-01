---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2309b2e19c7a13b30e3a1b1563abe8b1fb85237cfc3add8032061252d5a4ff46
title: Manage Advanced Stackability for Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_manage_advanced_stackability_for_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_manage_advanced_stackability_for_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b524158adcec9a7a55576543758a6bc383aa65c6a4181e830e4e7c081611983d
description: Apply the promotions that a customer is eligible for on a quote or an order, and review which promotions applied and in what order.
products:
  - Communications Cloud
release: "264"
---
# Manage Advanced Stackability for Promotions

Apply the promotions that a customer is eligible for on a quote or an order, and review which promotions applied and in what order.

### Required Editions

Salesforce evaluates every eligible promotion for each line item and for the order, and then applies the winning promotions according to the groups and priorities that you configured. The rep can see which promotions applied, and in what order, in the price waterfall.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5850e77">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5850e77 ">To apply promotions on quotes and orders:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5850e77 ">Apply Promotions on Sales Transactions</td>

            </tr>
          </tbody>
        </table>

## Apply Promotions on a Quote or Order

Add a product, and apply the eligible promotions.

1. Open the quote or the order.
2. Add a product.
    
    The eligible promotions appear in the side panel or the product configurator. Automatic promotions apply without any action.
3. To apply a coupon-based promotion, enter a valid coupon code to unlock the promotion.
4. Save your changes.
    
    Salesforce applies the winning promotions from each group.
5. Review the applied promotions and their priority in the price waterfall.
    
    Promotions appear in priority order, where priority 1 is the highest.

## Review Applied Promotions and Priority

View the promotions applied to a quote line item or an order line item and their order.

1. Open the quote line item or the applied promotion line item.
2. Review the applied promotions and their discounts in the price waterfall.
    
    The waterfall shows each applied promotion in priority order.

#### See Also

- [Set Up Promotion Groups and Evaluation Methods](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_promotion_groups_and_evaluation_methods.htm&language=en_US)