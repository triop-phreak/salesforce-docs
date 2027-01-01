---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 691ea8f0f3ae95f5de1b5e37b89b49ded77bb06ff3cb908ee1b675d2701330fa
title: Appeasement POS App Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_appeasements_pos_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_appeasements_pos_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bf0447a46c2c9b6cc6eb89f995571836e5245cb4c267a34aeeb3e8039d36ae4
description: Post-sale appeasements allow store associates to modify existing orders and apply discounts, ensuring customer satisfaction. Associates can search for orders and, if appeasement is enabled, apply item or order-level discounts within the defined policy. Price overrides are managed with authorization and reason codes, with the POS app reflecting the changes in the cart total and order history, and retain the original discount for cumulative adjustments.
products:
  - Commerce
release: "264"
---
# Appeasement POS App Flow

Post-sale appeasements allow store associates to modify existing orders and apply discounts, ensuring customer satisfaction. Associates can search for orders and, if appeasement is enabled, apply item or order-level discounts within the defined policy. Price overrides are managed with authorization and reason codes, with the POS app reflecting the changes in the cart total and order history, and retain the original discount for cumulative adjustments.

## Post-Sale Appeasement

To process an appeasement for an order, search for it on the Order History screen in the app. If appeasement is enabled and the order falls within the appeasement window policy, there’s an option to **Modify Order**. If the **Allow Editing of Order (editOrderOptions)** setting is configured to **EDIT\_ORDER\_AND\_APPEASEMENT**, price overrides are restricted to in-store items only.

For item-level discounts, tap the pencil icon next to the product. For order-level discounts, tap the **Discounts** tile on the right-hand side.

If the logged-in associate isn't authorized to allow appeasements, an approval policy modal prompts them to enter the credentials of an authorized role to proceed with price overrides.

If validated, the user can set the price override and select a reason code. For item-level appeasements, the price override can't exceed the remaining total of the item (item total minus any previous refunds or appeasements). For order-level appeasements, the price override can't exceed the remaining order total (order total minus any previous refunds or appeasements).

The cart total summary reflects the applied discounts. Tap **Checkout**, and the store associate can select the type of tender to refund the difference in the order total to the customer.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note If Point of Sale is the record controller, you can apply an appeasement as many times as you want, except if you do it outside the appeasement window. For other record controllers, ‌eligibility can be reset by that respective system.

## Multiple Appeasements

For app builds 10.8.1 or greater, the POS app supports multiple appeasements, which are cumulative. The app retains the original discount and adds any subsequent adjustments to it.

## Adding Products

If the **Allow Editing of Order (editOrderOptions)** setting is set to **APPEASEMENTS**, new items can't be added to the order.

## Processing Returns

When processing returns, if Point of Sale is the record controller, the appeasement value reduces the available amount for future refunds. For example, if a product originally priced at $15.99 receives a $5.00 appeasement, the amount refunded to the customer is $11.54, accounting for the appeasement and applicable taxes.

## Order History

The Order History page displays the given appeasements under Discounts and the product's updated order total paid under Unit Price and Subtotal.