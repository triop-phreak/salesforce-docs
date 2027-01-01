---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14fed6c7d6c2fffd17501754696df5c66305334323a2f0990434d408828334bc
title: Promotion-Based Adjustments and Overrides for Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_promotion_based_adjustments_and_overrides_for_product_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_promotion_based_adjustments_and_overrides_for_product_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14d7b65d8122403d1cb4e2c6822b5e4f391811f5b175d8e24c0ad1dee641f772
description: While you can create products and offers that have discount prices, use promotions to discount a product's offer for certain customers, limited time periods, or specific subsets of products. You can also override or adjust promotions
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Promotion-Based Adjustments and Overrides for Product Designer

While you can create products and offers that have discount prices, use promotions to discount a product's offer for certain customers, limited time periods, or specific subsets of products. You can also override or adjust promotions

Promotions offer additional functionality:

- Discount the price of a product in a promotion without updating the product hierarchy or price book.
- Apply promotional discounts to products that are already assets.
- Automatically charge a penalty if the customer does not fulfill the promotion’s time commitment.
- Create promotions that begin automatically as soon as a previous promotion ends.
- Automatically continue or discontinue the subscription of a promotion’s products based on the customer’s request.

## Differences Between Promotions and Products

In the shared product catalog, you can use can adjust or override the base prices of products in product bundles.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111126e82">
              <p style="margin-bottom:0;">Product</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111126e88">
              <p style="margin-bottom:0;">Promotion</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d111126e82 ">
              <p style="margin-bottom:0;">Typically does not expire after a limited time</p>
            </td>

            <td data-label="Promotion" class="slds-cell-wrap" style="vertical-align:top;" headers="d111126e88 ">
              <p style="margin-bottom:0;">For a limited time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d111126e82 ">
              <p style="margin-bottom:0;">Not for a limited group of customers</p>
            </td>

            <td data-label="Promotion" class="slds-cell-wrap" style="vertical-align:top;" headers="d111126e88 ">
              <p style="margin-bottom:0;">For a limited group of customers</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d111126e82 ">
              <p style="margin-bottom:0;">Products or quantities of each product that are not necessarily
                limited</p>
            </td>

            <td data-label="Promotion" class="slds-cell-wrap" style="vertical-align:top;" headers="d111126e88 ">
              <p style="margin-bottom:0;">A limited subset of products</p>
            </td>

          </tr>
        </tbody>
      </table>

## Products Within Promotions

A promotion applies to at least one product. You can add a promotion to both individual products and product bundles. Then you can change the pricing and cardinality of any product in the promotion.

As part of the promotion’s settings, you determine:

- Time commitment: How long the customer must subscribe to the promotion’s products
- Changes to pricing and time frame: Whether the products of the promotion are changed by an adjustment or override, and for what length of time
- Whether the promotion appears in the Promotions list of the cart

## Promotion-Based Adjustment and Overrides for Simple Product Price

You can adjust or override a new or existing promotion by adding directly the simple product or its parent or parent hierarchy. The page shows all the parent and grandparent offers up to the top-level offer to which the simple product belongs. A summary of adjustments and overrides defined in the context of an offer or promotion appears in a single list. For promotion-based adjustment or overrides, show the offer name that is attached to the promotion.

You can select any offer and create a new promotion, and you can use custom filters to search rows in the Promotions/Offer Adjustment and Override list.

You can also create one-time and recurring adjustments or overrides in absolute amounts for overrides and percentage and absolute amounts for adjustments. You can update or delete an adjustment or override the price list entry (PLE) except for the associated promotion name.

The following are automatically detected:

- Time Plan and Time Policy for recurring adjustments and overrides.
- Pricing variables. If multiple pricing variables are found, they are displayed so you can select one.
- Pricing elements. If no pricing elements are found, then the Product Console creates a new pricing element. If duplicate pricing elements are found, they are displayed so you can select one.

You can also find and select qualification context rules.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Consider these points while working on promotion cardinality overrides for add-on products.

- Use product cardinality override at the bundle level rather than the promotion level.
- Use advanced rules to exclude/remove child products.
- Use versioning to define product structure and remove any child products.