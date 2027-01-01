---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd0a1e13c88e6f8cbaa27bafb8f1345cdf96a1b829615e90df85ced0cdaf1c1f
title: Design Promotions in Subscriber Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_slm_b2b_design_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_slm_b2b_design_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9ba2d0d2688427d17e55f426aaa4bea925ba3839bccc54828f003553edc323f
description: Use Subscriber Lifecycle Management to create promotions that help acquire new subscribers or engage existing ones. Configure promotions for simple products, bundles, or product categories by defining the promotion type, duration, eligibility criteria, and applicable channels. For manual promotions, add coupons to support targeted redemption.
products:
  - Media
release: "264"
---
# Design Promotions in Subscriber Lifecycle Management

Use Subscriber Lifecycle Management to create promotions that help acquire new subscribers or engage existing ones. Configure promotions for simple products, bundles, or product categories by defining the promotion type, duration, eligibility criteria, and applicable channels. For manual promotions, add coupons to support targeted redemption.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15347e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15347e67 ">To design promotions:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15347e67 ">Promotion Designer</td>

        </tr>
      </tbody>
    </table>

Subscriber Lifecycle Management supports three types of promotions. The type determines how the discount reaches the quote or order.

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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note Term-based promotions support only the Evergreen selling model type. Products can be associated with multiple selling model types: One Time, Evergreen, and Term-Defined.