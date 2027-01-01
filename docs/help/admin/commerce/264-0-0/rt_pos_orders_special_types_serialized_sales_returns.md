---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c046d8830239c38aac765d2ef4150904d44b6743745e56c4259fe2eae956992
title: Support Serialized Products for Sales & Returns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_special_types_serialized_sales_returns.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_serialized_sales_returns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90ad35559c63a6789ed97c63c41c4012d83abe9fe6e6e36c4f56655b01b1f0aa
description: Point of Sale provide features to support the sale and return of serialized products. When a serialized product has been added to a cart or returned, users is prompted to scan or manually enter the product's serial number.
products:
  - Commerce
release: "264"
---
# Support Serialized Products for Sales & Returns

Point of Sale provide features to support the sale and return of serialized products. When a serialized product has been added to a cart or returned, users is prompted to scan or manually enter the product's serial number.

- Modern POS App Build: 9.8.1 or greater
- Platform Support: iPhone & iPad
- Offline Support: Yes

For information on managing serialized products in inventory, consult the [Manage Inventory](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_manage.htm&release=264.0.0&type=5 "Point of Sale inventory management provides a lightweight inventory management system that will allow you to manage inventory across stores, online, and digital warehouses.") section.

## Configure Product Feed

Serialized products are configured through the [Product Feed](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_product.htm&release=264.0.0&type=5 "Create a robust user experience in the POS app by viewing product details such as search results and filters.").

1. In the Product Feed, for each serialized product, create a dedicated boolean column indicating whether serialization is required. Products marked True are serialized and vice versa. You can label this column as needed, as it will later be mapped to the "SerialNumberRequired" field in Field Mappings. See the [sample feed](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_serialized_sales_returns.htm&release=264.0.0&type=5) for reference.
2. Once configured, upload the feed using the processes to [Run Feeds Manually](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_manual_run.htm&release=264.0.0&type=5 "Sometimes you need to run a data feed right away. You can manually run data feeds in Point of Sale to update your data immediately, rather than waiting for the next scheduled run. Implement these steps when you need the most current data.") or [Schedule Feed Runs in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_schedule.htm&release=264.0.0&type=5 "Schedule your data feeds in Point of Sale so that you have the most up-to-date data. Select a runtime that meets your business needs. Get advice on creating the schedule. When no longer needed, delete a schedule.").

## Configure Product Field Mappings

Validate serialized products on the POS app by configuring [Map Data Feed Fields](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_maps_field_maps.htm&release=264.0.0&type=5 "Set Field Mappings in Point of Sale to transform data from external sources into the format that Point of Sale uses. Field mappings use transformations and regular expressions. When you import data feeds, the field mappings ensure that your data is accurate and consistent. This consistency helps to streamline your retail operations.").

1. After successfully uploading the feed, configure Field Mappings in the CMS by going to **Feeds** | **Field Mappings** | **Products**.
2. Locate the serialized column under Source Field and map it to "SerialNumberRequired" under Target Fields.![The CMS shows the mapping for sterilize product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_serialized_sales_returns_mapping.png)
3. Save your changes.

## POS Behavior

### Sales Flow

When a serialized product is added to the cart, a modal will appear, prompting you to scan or manually enter the product's serial number.

![The POS app shows the dialog requesting a scan of a product's serial number.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_serialized_sales_returns_pos_sales.png)

### Returns Flow

During the Returns & Exchanges process, after selecting a serialized product, the same modal will appear, prompting you to scan or manually enter the product's serial number.

![POS app shows a dialog requesting the scan of a returned products serial number.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_serialized_sales_returns_pos_returns_1.png)

If an incorrect number is entered, an error message will be displayed. Upon successful entry, you can proceed with the return/exchange process.

![The POS app shows a item with successfully scanned serial number.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_serialized_sales_returns_pos_returns_2.png)

## Reporting

Serialized products will have their information logged in the TLogs, with their serial numbers recorded under the attribute "serialNumber." See this example:

![The information about a serial number highlighted in a report.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_serialized_sales_returnsreporting.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example

Example File

[CSV\_Sample\_ProductFeed.csv](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/CSV_Sample_ProductFeed.csv)

## Changes to Cart Action Validation During Transactions

Starting in app build 11.6, the POS adds more checks to validate the current cart state before certain cart actions can proceed. These checks serialize valid cart actions and help prevent mismatches between the app and backend. If the POS prevents you from completing one of these actions, void the cart or reset tenders as needed, and then try again. The POS now blocks these actions in specific scenarios:

- Changing the customer associated with the cart after tendering has started.
- Updating product form information for an item in the cart after tendering has started.
- Continuing to modify the order flow when the server returns an empty cart.
- Continuing the punchout flow when the server returns an empty cart.
- Starting a multi-tender workflow after tendering has started on the cart page, but unable to continue because of a payment terminal connection issue.