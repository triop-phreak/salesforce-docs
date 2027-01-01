---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0b1f98734cde623a7f2c82e691ba5a99b5ae1c2ef8bc04385b8c4212b1302ff
title: Design a Promotion in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_design.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_design.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 579cba1eecd2531c81d446a080c68db6fe24f0cb48c570ad57319f1a75e6b00c
description: Create a promotion for simple products, bundled products, or all products in a category based on product selling models and other eligibility criteria.
products:
  - Revenue Cloud
release: "264"
---
# Design a Promotion in Revenue Cloud

Create a promotion for simple products, bundled products, or all products in a category based on product selling models and other eligibility criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d155419e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155419e86 ">To design promotions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155419e86 ">
              <ul>
                <li>Promotion Designer</li>

                <li>AND</li>

                <li>Apply Promotions to Sales Transactions</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Promotions & Offers**.
2. Click **New Promotion**.
3. Enter the primary details, and then click **Next**.
    
    For information, see [Enter Primary Information](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_one.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note You can’t select a loyalty program when creating a promotion in Revenue Cloud.
4. Define the promotion’s eligibility.
    
    1. If your [admin has configured channels](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_set_up_channels.htm&release=264.0.0&type=5 "Complete this optional setup so your pricing designers can define promotion eligibility based on channels. After setup, Revenue Cloud shows promotions to sales reps, partners, and customers only when they transact from an eligible channel. For example, a company that sells in person, by phone, and on its website can offer different promotions based on where the sale occurs."), you can specify on which channels to offer the promotion.
    2. Select the customer groups.
    3. To create a manual promotion, turn on **Do you want to add coupons to the promotion?**, and create an active coupon.
        
        If you don’t turn on the setting, Revenue Cloud applies the promotion automatically to eligible lines. If you turn on the setting, but don’t specify a valid coupon, Revenue Cloud doesn’t show or apply the promotion.
    4. Click **Next**.
    
    For information, see [Define Promotion Eligibility](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_two.htm&type=5&language=en_US).
5. Click **Get Discount + Rewards on X (Based on Selling Model)**, and then click **Next**.
6. Enter priority and rule name, configure the template, and then click **Next**.
    - When creating a promotion for bundled products, if you select a child product or category that’s not part of the bundle, users can’t apply the promotion.
    - The discount value is automatically rounded off to 3 decimal places.
    - For information on priority and rule name, see [Rule Configuration with Pricing Promotion Templates](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_pricing.htm&type=5&language=en_US).
    - For examples on how to use the template, see [Examples of Promotions Based on Selling Models](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_get_discount_rewards_selling_model.htm&release=264.0.0&type=5 "Use the Get Discount + Rewards on X (Based on Selling Model) template to offer amount or percentage discounts on products and categories based on a product selling model. When users apply a promotion to a subscription-based product, Revenue Cloud applies discounts to the entire subscription term.").
7. Review the details, save your changes, and activate the promotion.
    
    For information, see [Review and Activate Promotion](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_seven.htm&type=5&language=en_US).