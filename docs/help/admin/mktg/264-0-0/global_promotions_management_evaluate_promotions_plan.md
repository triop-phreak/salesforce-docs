---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21911c00e1dc80650a1e07ab32a38463f3c4c69a86329b0470843eccd75aeffc
title: Plan Your Promotions' Evaluation Strategy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_evaluate_promotions_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_evaluate_promotions_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f60c71a5c13d343e6c5b70c7c83584f8eee45be616bbbc8acee30fc942db241
description: Learn how different evaluation methods work to decide which method suits your company's requirements.
products:
  - Marketing
release: "264"
---
# Plan Your Promotions' Evaluation Strategy

Learn how different evaluation methods work to decide which method suits your company's requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

## Evaluation Methods

Marketing managers can choose from one of these evaluation methods for their groups and subgroups.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.285714285714285%">
          <col style="width:42.857142857142854%">
          <col style="width:42.857142857142854%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4293e75">Method</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4293e78">Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4293e81">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e75 ">Stacked</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e78 ">
              <p>All promotions in a subgroup are evaluated independently for carts and cart line
                items. The applicable promotion discounts are calculated individually and then
                aggregated.</p>
              <p style="margin-bottom:0;">Marketing managers can use this to combine all eligible promotions for the
                biggest possible savings for customers.</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e81 ">A customer's cart is eligible for a 'Free Shipping on orders over $50' promotion and a
              separate '10% Off' promotion. With the stacked method, the customer receives both the free
              shipping and the 10% discount.</td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e75 ">First Eligible Promotion</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e78 ">
              <p>All promotions in a subgroup are evaluated based on promotion priority. The first
                eligible promotion for each line item in the cart is applied to the line items and the first
                eligible promotion for the cart is applied on the entire cart. </p>
              <p style="margin-bottom:0;">Marketing managers use
                this to control spending and prioritize specific promotions.</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e81 ">A customer's cart is eligible for a 'Free Shipping on orders over $50' promotion
              (priority number: 1) and a '15% Off' promotion (priority number: 2). The first promotion is
              applied to customer cart.</td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e75 ">Highest Discount</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e78 ">
              <p>All promotions in a subgroup are evaluated independently for carts and cart line
                items. The highest discount promotion for each line item in the cart is applied to the line
                items and the highest discount promotion for the cart is applied on the entire
                cart.</p>
              <p style="margin-bottom:0;">Marketing managers can choose best promotion to maximize customer satisfaction and
                by guaranteeing shoppers automatically get the best possible deal.</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e81 ">A customer's cart is eligible for a '10% Off' promotion and a separate '15% Off'
              promotion. The promotion that offers 15% discount is applied.</td>

          </tr>
        </tbody>
      </table>

- **[Line Level Promotions](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_evaluate_business_req_line.htm&release=264.0.0&type=5)**  
    Understand how the chosen evaluation method determines the final discount when the cart is eligible for multiple line-level promotions.
- **[Cross-Line Level Promotions](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_evaluate_business_req_cross_line.htm&release=264.0.0&type=5)**  
    Understand how the chosen evaluation method determines the final discount when a cart is eligible for multiple cross-line promotions.
- **[Cart Level Promotions](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_evaluate_business_req_cart.htm&release=264.0.0&type=5)**  
    Understand how the chosen evaluation method determines the final discount when a cart is eligible for multiple cart promotions.