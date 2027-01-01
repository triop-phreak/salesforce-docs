---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86a09879bdf8a93c9bd0cf8e5cfc2bde888b0c40d9956e73efab1927e2e64334
title: Control Product Window Visibility Based on Product Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_settings_prod_window_visbility.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_prod_window_visbility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1d5369b351fc32ffc2a7833206faf2105b85eafa81949750d07c57be340bd2c
description: In the POS app, the product window offers two options, adding the product to the cart and viewing the Product Display Page (PDP). Using the CMS, you can configure whether or not the product window appears when you scan a product. This is based on conditions you set by using the product’s attributes.
products:
  - Commerce
release: "264"
---
# Control Product Window Visibility Based on Product Attributes

In the POS app, the product window offers two options, adding the product to the cart and viewing the Product Display Page (PDP). Using the CMS, you can configure whether or not the product window appears when you scan a product. This is based on conditions you set by using the product’s attributes.

To use this feature, your device must meet these requirements.

- **Modern POS App Build**: 10.10.1 or later
- **Platform Support**: iPhone and iPad
- **Offline Support**: Not available

1. In CMS, go to **Apps**.
2. Select the app configuration for which you want to customize the product window.![The app configuration for which to customze the product window in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_prod_visibiity_app_config.png)
3. Select **Edit**.
4. Go to **Modules > Barcode**.
5. Edit the **Display Scanning Modal Based on Product Attributes** setting.
6. Select a **product attribute**, such as **ListPrice**.
7. Select an **operator**, such as **\>=**.
8. Enter a value, such as 100. If the product attribute is set to ListPrice, with operator being >= and a value of 100, the product window is displayed if the scanned product’s list price equals or exceeds 100.![The Display Scanning Modal Based on Product Attributes setting, with ListPrice in the Product Attribute propdown.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_scanning_modal_prod_attributes.png)
9. Select **Set** and then **Save** your changes.
10. Open the POS app and scan a product. If the product’s attributes match the condition, the product window appears, with options to add the product to the cart or view details. If you select **Details**, you're directed to the product's PDP. If the product’s attributes don't match the configuration, you don’t see the product window at all and are directed to the product’s PDP. ![THe Product Scanned window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_prod_window_scanned.jpeg)

See also:

- [Product Feed](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_product.htm&release=264.0.0&type=5 "Create a robust user experience in the POS app by viewing product details such as search results and filters.")
- [Product Display Page (PDP) Layout](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_pdp.htm&release=264.0.0&type=5 "Create a Product Display Page (PDP) in the layout editor. Unlike the template-based PDP V1, this version lets you customize the page layout.")
- [Barcode Scanning with Device Camera](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_barcode_scanning_camera.htm&release=264.0.0&type=5 "Use barcode scanning in the Point of Sale (POS) app to quickly process sales and create a smooth, contactless experience.")