---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d720541588bfe3f5acaab42d106c26497e0a6d0816b8b09bae01e989f3c36091
title: Add Product Special Instructions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_custom_product_special_instructions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_custom_product_special_instructions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f6cb950a68883021aef1d6a0a76950553c4ddc28023e2022b5b9cc2bdfe2c9e
description: Display special instructions on the product details screen when adding items to the cart using POS. Special instructions offer more product details. For example, you can display storage instructions. Ensure that users have all the information needed about a product before completing a purchase.
products:
  - Commerce
release: "264"
---
# Add Product Special Instructions

Display special instructions on the product details screen when adding items to the cart using POS. Special instructions offer more product details. For example, you can display storage instructions. Ensure that users have all the information needed about a product before completing a purchase.

- Modern POS App build: 6.4.2 or above
- Platform Support: iPhone & iPad
- Offline Support: No
- PDPV2 layout must be used to show the product details.
- In the product feed, add “instructionText” column with the value on products that need special instruction. For example, ”this is a special instruction” is added as instruction text to Product Modern Home Bed in [productFeedWithAddonsNumbers.csv](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/productFeedWithAddonsNumbers.csv)).

## Set Up Product Field mappings

- In the CMS, go to **Feeds** | **Field mappings** | **Products**.
- Map the source field “instructionText” to any available custom string under targetFields, e.g., CustomString12”.![An example of appropriate mapping for the instruction text field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_custom_product_special_instructions_set_up_product_field_mappings.png)

## Set Up PDPV2

- In the CMS, go to **Layouts** \> **Layout settings** > **PDPV2**
- Open the PDPV2 layout which is configured in mobile config or create one.
- Open **Advanced**.
- In Special Instruction field name, from the dropdown, select the field which is used in field mappings in previous steps, e.g., “CustomString12”.![A POS screen layout in the editor highlighting the special instructions field name field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_custom_product_special_instructions_set_up_pdpv2.png)
- Save the PDPV2 layout.

## POS Product Details Screen Behavior

When associate opens the PDP of a product for which addons and special instructions are set and add it to cart, app displays the special instructions with Confirm Button.

![A product in the POS app displays its special instructions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_custom_product_special_instructions_pos_behavior.png)

On the Click of confirm button, the product will be added to the cart.