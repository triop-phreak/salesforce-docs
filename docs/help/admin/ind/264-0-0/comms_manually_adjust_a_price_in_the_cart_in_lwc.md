---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7f75bc7a43e17398a125595b2f34d1eaf8b1d45d9a18414d06c263c924c67e5
title: Manually Adjust a Price in the Cart in LWC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_manually_adjust_a_price_in_the_cart_in_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_manually_adjust_a_price_in_the_cart_in_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 071f1b1b77eb0e9e5211f25576f056cfceeea92f8d2ece55f4f783bb2aeca920
description: You can apply adjustments to both one-time and recurring pricing. Salesforce calculates an adjustment you want to make against a base price to determine the final price.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Manually Adjust a Price in the Cart in LWC

You can apply adjustments to both one-time and recurring pricing. Salesforce calculates an adjustment you want to make against a base price to determine the final price.

You can create context rules to control the conditions in which a user can apply a pricing adjustment. For more information, see [Qualification Rules for Pricing Adjustments](https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules_for_pricing_adjustments__contextual_adjustments_.htm&release=264.0.0&type=5 "To control the conditions in which a user can apply a manual pricing adjustment, you can use qualification context rules, starting in Summer '18. This feature is also known as contextual adjustments. You can also evaluate other data, such as the originating channel field on the order. Starting in the Fall '18 release, you can define maximum adjustment amounts or percentages, and also create pricing adjustment rules for specific products. Or you can disable pricing adjustments altogether.").

1. For a product in the Cart, click the ![Vertical ellipsis icon for actions menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_action_ellipsis_icon.png) action menu, and select **Adjust Price**.
    
    ![The pricing dialog for a product in the Cart in LWC](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_pricing_dialog.png)
2. At the top of the pricing dialog, select **One Time** or **Recurring**.
3. From the **Adjust By** list, select Percentage or Amount.
4. Select whether the adjustment is a **Discount** or **Upcharge**.
5. In the **Amount** field, enter the adjustment percentage or amount.
    
    For example, if you selected Percentage for **Adjust By**, entering a value of 25 is 25%.
6. For a recurring adjustment, you can limit how long the adjustment lasts.
    1. Click **Limit Adjustment Time**.
    2. To limit the duration of the price change, select an appropriate [time plan](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_time_plan_for_a_product_s_price_in_the_product_console.htm&language=en_US) from the **Duration** list.
    3. To set when the adjustment begins and ends, select a [time policy](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_time_policy_for_a_product_s_price_in_the_product_console.htm&language=en_US) from the **Policy** list.
7. Click **Add**.
    
    The adjustment is calculated and appears in the Price Waterfall section of the pricing dialog. The price for the product in the Cart is updated.
8. Close the pricing dialog.
9. Click **Close** to close the **Details** dialog box.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    If you create an order, add a product to the cart, or change an asset to an order, and then you apply a manual adjustment to the line item, the dropdown adjustment will appear when you refresh the page.