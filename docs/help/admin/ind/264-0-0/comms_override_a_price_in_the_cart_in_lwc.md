---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e445bf6628e2d0dedfa3de00dea47551cd9bf52649bf2fc7405a152bcc4ac78
title: Override a Price in the Cart in LWC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_override_a_price_in_the_cart_in_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_override_a_price_in_the_cart_in_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a42b401fdf4ffaad057ef68586eb1bdf4cc79be6299ea7abe7808b1e3745e660
description: You can override both one-time and recurring prices. Vlocity does not use the base price to calculate the override. The price override replaces the price you are changing.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Override a Price in the Cart in LWC

You can override both one-time and recurring prices. Vlocity does not use the base price to calculate the override. The price override replaces the price you are changing.

1. For a product in the Cart, click the ![Vertical ellipsis icon for actions menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_action_ellipsis_icon.png) action menu, and select **Adjust Price**.
    
    ![The pricing dialog for a product in the Cart in LWC](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_pricing_dialog.png)
2. At the top of the pricing dialog, select **One Time** or **Recurring**.
3. From the **Adjust By** list, select Override.
4. In the **Amount** field, enter the override amount.
5. Click **Add**.
    
    The override appears in the Price Waterfall section of the pricing dialog. The price for the product in the Cart is updated.
6. Close the pricing dialog.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    If you create an order, add a product to the cart, or change an asset to an order, and then you apply a manual adjustment to the line item, the dropdown adjustment will appear when you refresh the page.