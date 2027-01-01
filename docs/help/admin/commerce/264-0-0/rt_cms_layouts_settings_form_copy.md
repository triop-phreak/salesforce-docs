---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2dcefd844a6eefb3d1ad58d731928d44bf758ba30e51b224bb37f2865381d34
title: Copy Special Forms on POS App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_settings_form_copy.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_settings_form_copy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94c332e187056a08984361c198f7ce6b50f6a15934d27981cc67a6e0b7fe8844
description: Add a copy button to your custom order layout in the POS app to quickly duplicate forms. Tapping the button creates a new form with all original input values, which can be edited and is automatically added to the cart. This feature streamlines order management for store associates, especially for similar items.
products:
  - Commerce
release: "264"
---
# Copy Special Forms on POS App

Add a copy button to your custom order layout in the POS app to quickly duplicate forms. Tapping the button creates a new form with all original input values, which can be edited and is automatically added to the cart. This feature streamlines order management for store associates, especially for similar items.

- Modern POS App Build: 10.0.1 or greater
- Platform Support: iPhone & iPad
- Offline Support: No

## Configure Custom Order Layout

Add a copy button to your custom order layout.

1. Create a custom order layout. For detailed instructions on how to do this, refer to [Create Custom Orders on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_custom_orders_configure.htm&release=264.0.0&type=5 "Point of Sale allows you to create orders for custom-made items by capturing product attributes through a layout. A new product is created at runtime in Point of Sale. You can create a custom order from a basic part or product to add specific fabrics, textures, and styles. Creating custom orders helps to deliver a personalized and unique product for each customer.").
2. On the layout, add a button using the right toolbar. Go to **Cell Content** | **Form Element** | **Button**.
3. Under Button Text, input the text that will appear on the button in the POS app (for example, "Copy Form").
4. Under Button Action, select **Copy Not on File Product Form**.
5. Adjust any additional fields as needed to suit your requirements.
6. Save your changes.

## Test the copy button

1. On the cart screen, tap the Custom Order deep link to launch the custom order layout. Complete the required fields and save your entries. The completed form will automatically be added to your cart.
    
    ![Modern POS app screen showing a special order form](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_settings_form_copy_order.png)
2. To copy the form, tap View & Edit under the item. This will open the form, pre-filled with the previously entered values, which you can edit as needed.
    
    ![Modern POS app cart highlighting the view and edit option under an order line.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_settings_form_copy_order_in_cart.png)
3. Next, tap the copy button. A message confirming a successful copy will appear at the top of the screen.
    
    ![Modern POS order line showing the copy button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_settings_form_copy_order_to_copy.png)
4. Save your changes to add the copied form to the cart.
    
    ![Modern POS showing a copied order line added to the cart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_settings_form_copy_copied_order_in_cart.png)