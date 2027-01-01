---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8febc8a5241fd0e2e74804d659b437838baedae87eb3ab81996ba89f4f3ec3ee
title: Manually Adjust a Price in the Cart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_manually_adjust_a_price_in_the_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_manually_adjust_a_price_in_the_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea272b41a0595c7e33413b472c5c4f0c939afc8c26caa4b8f65a89d9f81f7c4a
description: You can apply adjustments to both one-time and recurring pricing. Salesforce calculates an adjustment you want to make against a base price to determine the final price.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Manually Adjust a Price in the Cart

You can apply adjustments to both one-time and recurring pricing. Salesforce calculates an adjustment you want to make against a base price to determine the final price.

This procedure is for the Cart in Angular JS. For the Cart in LWC, see [Override a Price in the Cart in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_override_a_price_in_the_cart_in_lwc.htm&release=264.0.0&type=5 "You can override both one-time and recurring prices. Vlocity does not use the base price to calculate the override. The price override replaces the price you are changing.").

You can create context rules to control the conditions in which a user can apply a pricing adjustment. For more information, see [Qualification Rules for Pricing Adjustments](https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules_for_pricing_adjustments__contextual_adjustments_.htm&release=264.0.0&type=5 "To control the conditions in which a user can apply a manual pricing adjustment, you can use qualification context rules, starting in Summer '18. This feature is also known as contextual adjustments. You can also evaluate other data, such as the originating channel field on the order. Starting in the Fall '18 release, you can define maximum adjustment amounts or percentages, and also create pricing adjustment rules for specific products. Or you can disable pricing adjustments altogether.").

1. In the cart, click the price you want to change.
2. Click ![A pencil icon for editing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cart_changepricebutton.jpg).
3. In the **Adjustment** dialog box in the **ADJUSTMENT VALUE** tab, select Percentage or Amount.
4. In the next entry box, enter the adjustment percentage or amount. To discount the price, enter a minus sign. For example, for 50% off, enter "-50". For $20 off, enter "-20".
5. (Optional) To limit the duration of the change in price, in **Adjustment Duration**, select the appropriate time plan.
6. (Optional) To determine when the adjustment begins and ends, in **Adjustment Policy**, select the appropriate time policy .
7. Click **Apply**.
8. If the dialog box does not immediately close, click **Close**.
9. To view the explanation for the manual change, click the price.
10. Click the **Price Details** button.
    
    The **Details** dialog box displays the base price, the adjustment, and the final price.
11. Click **Close** to close the **Details** dialog box.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    If you create an order, add a product to the cart or change asset to order, and apply a manual adjustment to the line item, the dropdown adjustment will appear when you refresh the page.