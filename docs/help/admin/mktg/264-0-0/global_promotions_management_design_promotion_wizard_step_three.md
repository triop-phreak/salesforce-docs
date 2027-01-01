---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bce28d5a04671e6f9f863653ac88c8042d8ffeacfed0abd9395cf4cb490720e2
title: Select Promotion Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_design_promotion_wizard_step_three.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_three.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d479ed3efa6c447e9c1a4b33e5422fff7e73b20c8dc286dba76a2c907bd3c8af
description: The Select Promotion Template step in the guided flow lists the pricing promotion templates that marketing managers use and the loyalty templates that program managers use to create the promotion’s rules.
products:
  - Marketing
release: "264"
---
# Select Promotion Template

The Select Promotion Template step in the guided flow lists the pricing promotion templates that marketing managers use and the loyalty templates that program managers use to create the promotion’s rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

## Pricing Templates

Here are the pricing promotions that marketing managers can use:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2427e75">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2427e78">Template</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2427e81">Business Scenario</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d2427e75 ">Cart Promotions</td>

            <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e78 ">Buy X, Get Discount + Rewards</td>

            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e81 ">The promotion rule offers a discount on the customer’s shopping cart when the
              customer adds specific products or products from specific categories to their
              cart.</td>

          </tr>
          <tr class="">
            <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e78 ">Spend X, Get Discount + Rewards</td>

            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e81 ">The promotion rule offers a discount on the customer’s shopping cart when the
              customer adds products worth a specific amount to their cart.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d2427e75 ">Line Level Promotions</td>

            <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e78 ">Buy X, Get Discount on Y + Rewards</td>

            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e81 ">
              <p>The promotion rule offers a discount on the unit price or combined price of a
                line item that contains a specific product or a product from a specific
                category.</p>
              <p style="margin-bottom:0;">The rule can also offer a free product to customers.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e78 ">Spend X, Get Discount on Y + Rewards</td>

            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e81 ">
              <p>The promotion rule offers a discount on the unit price or combined price of a
                line item that contains a specific product or a product from a specific category.
                Customers get the discount when they add products worth a specific amount range to
                their cart.</p>
              <p style="margin-bottom:0;">The rule can also offer free products to customers.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d2427e75 ">Unit Price Promotions</td>

            <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e78 ">Buy X, Get Unit Price Discount on Y + Rewards</td>

            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e81 ">The promotion rule offers a discount on the unit price of a specific product or
              a product from a specific category. Customers get the discount when they add
              specific products or products from specific categories to their cart.</td>

          </tr>
          <tr class="">
            <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e78 ">Spend X, Get Unit Price Discount on Y + Rewards</td>

            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e81 ">The promotion rule offers a discount on the unit price of a specific product or
              a product from a specific category when customers add products worth a specific
              amount to their cart.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d2427e75 ">Combo Promotions</td>

            <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e78 ">Buy X, Get Discounted Combo + Rewards</td>

            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e81 ">The promotion rule offers a discount on a combination of products or products
              from a combination of categories when customers add specific products or products
              from specific categories to their cart.</td>

          </tr>
          <tr class="">
            <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e78 ">Spend X, Get Discounted Combo + Rewards</td>

            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e81 ">The promotion rule offers a discount on a combination of products or products
              from a combination of categories when customers add products worth a specific amount
              range to their cart.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e75 ">Custom Promotions</td>

            <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e78 ">Build Your Own Promotion</td>

            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e81 ">
              <p>The promotion rule offers a discount on either the customer's cart, cart line
                items, cart item unit price, or combo when the cart matches the promotion rule's
                eligibility criteria. The rule can contain an aggregated condition for the cart and
                a product attribute-based criteria.</p>
              <p style="margin-bottom:0;">The template is only available for promotions
                that have a rule library selected.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e75 ">Decision Table Based Promotions</td>

            <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e78 ">Decision Table-Based Promotion</td>

            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d2427e81 ">
              <p>When customers fulfill any of the conditions specified in a decision table,
                they get the corresponding reward, such as a discount on the cart or on the unit
                price of a product or category of products.</p>
              <p style="margin-bottom:0;">The template is only available for
                promotions that have a rule library selected. When you save the promotion, a
                clone of the selected decision table is created and the rule rows that you
                configure are saved to the cloned decision table.</p>
            </td>

          </tr>

        </tbody>
      </table>

Marketing managers can also use pricing promotion templates to offer rewards such as:

- Vouchers to all customers
- Games to all customers