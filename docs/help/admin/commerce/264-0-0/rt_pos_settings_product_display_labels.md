---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9228b2acf699d8eb51ba1526e24af0bc46bdbd27148bb8eaeb697ec46dea21fe
title: Configuring Product Display Labels in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_settings_product_display_labels.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_product_display_labels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83a2afcff7a4eb615ec28aeec22c06d0b9c2e5f9fda96d5d152cd5e3b95f51d8
description: Select which product identifiers can be shown throughout the Point of Sale (POS) app to help confirm the items in an order for a faster and more efficient checkout process.
products:
  - Commerce
release: "264"
---
# Configuring Product Display Labels in Point of Sale

Select which product identifiers can be shown throughout the Point of Sale (POS) app to help confirm the items in an order for a faster and more efficient checkout process.

Product identifiers on the app (for example UPC, Color, Size) can help confirm the items in an order for a faster and more efficient checkout process. However, these product identifiers can be unique to each merchant based on importance ‌or preference.

With Point of Sale's Product Cell Attributes feature, merchants can select which product identifiers can be shown throughout the app, such as cart, order history, returns, corporate transfers, purchase orders, clienteling, and wishlist screens.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note For app builds 9.0.1 and greater, this was expanded to the inventory and BOPIS or BOFIS screens. This feature provides the ability for them to select ‌fields that are important to their POS experience.

## Prerequisites

- Modern POS App Build: 8.8.1 and later
- Platform Support: iPad and iPhone
- Offline Support: Yes

Omnichannel needs to be enabled to show the product cell-configured UI on the cart screen. For more information, refer to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_v2_overview.htm&release=264.0.0&type=5 "Integrate shopping experiences across channels with Point of Sale's Omnichannel.").

## Set Up Point of Sale CMS for Product Display Labels

Manage cell attributes for product identifiers in Point of Sale CMS.

### Configuring Product Cell Attributes

1. In CMS, go to **Store Management > Store Settings > Product > Product**.
2. Select the pencil icon to the right to configure the product cell configuration.
3. By default, the Point of Sale fields GTIN, color, and size properties are configured. To learn more about the available fields, see [Understanding Point of Sale fields](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_product_display_labels.htm&release=264.0.0&type=5).
4. You can configure more fields by clicking **Add**.
5. Each property can have a customized In-app Field Label. Here, you can control what is to be shown on the app for the specific property.
6. The property can also have a default under Default Value. For example, if a color doesn't exist for a product it shows the default value (for example "**No Color**") in the app.
7. This setting can also be configured for different languages if a merchant supports multilanguage settings. To change the language, select the language dropdown on the top left.
8. Select **Set** and **Save** to save the configuration.

### Understanding Point of Sale fields

Point of Sale fields are dynamically populated based on the mappings defined in your Product [Field Mappings](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_overview.htm&release=264.0.0&type=5 "The raw columns or attributes inside the feed file are transformed and mapped onto fields that the Point of Sale backend understands.") "Target Field". For app builds 9.9.1 or greater, Point of Sale introduced three additional, optional fields that show on the Order History screen and if modifying an order in the POS app.

- **actualAvailableDate**: This field displays the date of a product’s availability. This data is retrieved from NetSuite Connector's attributes during the order editing process. It doesn’t appear in the product cell if there's no available date.
- **quantityBackordered**: This field displays the number of units that are backordered for this product. "Backordered" refers to orders that have been accepted and processed, but can't be immediately fulfilled because the items are out of stock. The value of this field is retrieved from the NetSuite Connector during order editing. If not available, it doesn’t show.
- **quantityCommitted**: This field displays the number of units that are committed for this product. The value is retrieved from the NetSuite Connector during order editing. If a product is "committed," it means that it's been allocated to fulfill specific orders but hasn't yet been shipped out to the customer. The commitment of a product reduces the available stock for sale because those items are now reserved for pending orders. If not available, it doesn’t show. ![The product display fields in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_product_label_fields.png)

## View Product Display labels in the POS App

Access and configure product display labels in the Point of Sale (POS) app.

The POS app shows the product cell UI with the configured fields on the cart screens. For app builds 8.8.1, this feature shows on the **Order History**, **Order Return**, **Quotes, Clienteling**, **Wishlist**, and **Purchase Order** screens. For app builds 9.0.1 and greater, it also shows on the Inventory and BOPIS and BOFIS screens.

### Product Cell with GTIN, Color, and Size Fields

![GTIN, Color, and Size fields showing in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_product_cell_gtin-color_size.png)

### Product Cell with No UPC, Color, or Size Value

The app shows the default values configured for each field.

![The POS app showing the default values configured for each field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_product_fields_no_upc_color_size.png)

### Product Cell with Multilanguage Labels

![Product displays in the POS app with multilanguage labels.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_product_display_labels_multilang.png)

## View Deprecated Settings and Troubleshooting Steps

See how to solve common product display label issues in Point of Sale and get a list of deprecated settings, deep links, and known issues.

### Troubleshooting

8.8.1 and later builds aren't showing the UPC, Color, and size values of product cell UI on any screen.

1. In CMS, go to **Store Management > Store Settings > UI > Product**.
2. Select ‌the pencil icon to the right to configure the product cell configuration.
3. Select **Set** and select **Save** on the top right.
4. Close and reopen the app.

### Deprecated Settings and Deep Links

This is a list of deprecated mobile configuration settings that won't be used if rendering the Cart Product Cell with the new configuration.

- **Modules > POS > Show UPC/GTIN Number**
- **UI > UI Options > Show selected size variant of product**
- **UI > UI Options > Show selected color variant of product**
- **Modules > Cart > Show Brand in Cart** (only if the brand is configured as an additional field)

### Known Issues & Restrictions

All configured field values are read as a string from the product JSON in the app. If a value for a particular field isn't a string and is still configured, the app won't show the value of that field.