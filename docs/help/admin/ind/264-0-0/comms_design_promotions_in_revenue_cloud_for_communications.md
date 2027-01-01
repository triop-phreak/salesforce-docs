---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ba3a03d528c76ada998f3ac5fc7a17c7079a71ae2cab9ddcdb07f2798ef97ef
title: Design Promotions in Revenue Cloud for Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_design_promotions_in_revenue_cloud_for_communications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_design_promotions_in_revenue_cloud_for_communications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b0e6feaef0a046170139f03ac9522032eac37042c35cefcf4d06644b688dc3b
description: Design promotions for simple products, bundles, and product categories to acquire new customers or engage existing customers. Define the promotion type, start and end dates, eligibility criteria, and the channels where the promotion applies. For a term-based promotion, set the number of terms for the benefit period and a commitment period.
products:
  - Communications
release: "264"
---
# Design Promotions in Revenue Cloud for Communications

Design promotions for simple products, bundles, and product categories to acquire new customers or engage existing customers. Define the promotion type, start and end dates, eligibility criteria, and the channels where the promotion applies. For a term-based promotion, set the number of terms for the benefit period and a commitment period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76243e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76243e67 ">To design promotions:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76243e67 ">Promotion Designer</td>

        </tr>
      </tbody>
    </table>

Revenue Cloud for Communications supports three types of promotions. The type determines how the discount reaches the quote or order.

- Automatic promotions apply on their own when a sales rep adds an eligible product. Reps can't remove them.
- Manual promotions appear in the eligible promotions side panel, where a sales rep applies them. A promotion with a single coupon is a manual promotion.
- Coupon-based promotions are manual promotions that apply only after a sales rep enters a valid coupon code. A promotion becomes coupon-based when it has more than one active coupon.

When you add coupons to a manual promotion, you can also set redemption limits across all buyers and start and end dates on each coupon. You configure a promotion as manual. Depending on the number of active coupons attached, a sales rep either applies it directly or unlocks it with a coupon code.

- One active coupon: The promotion appears directly in the eligible promotions side panel. The rep applies it without entering a code.
- More than one active coupon: The promotion doesn't appear until the rep enters a valid coupon code, and then applies it.

To design a simple promotion, see [Design Promotions in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_plan_and_design.htm&language=en_US).

To design a term-based promotion:

- Select the **Get Discount + Rewards on X (Based on Selling Model)** template.
- Enter the Priority and Rule Name, and then select a product or category.
- Turn on Set Term-Based Conditions and Reward Duration.
    
    A term-based promotion applies the discount for a specified number of terms and requires commitment for a defined period. When Set Term-Based Conditions and Reward Duration is off, the promotion is a simple promotion, and the number-of-terms and commitment-period fields don’t appear.

#### See Also

- [Set Up Promotions in Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_promotions_in_revenue_cloud_for_communications.htm&language=en_US)
- [Manage Promotions in Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=ind.comms_manage_promotions_in_revenue_cloud_for_communications.htm&language=en_US)