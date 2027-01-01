---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00b24d6ff7aeda1da9e3c06daabfaf50e24fb751de4b49f41605c981342c7231
title: Serialized Products CMS Configuration and Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_serialized_products_cms_configuration_and_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_serialized_products_cms_configuration_and_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b057c23fbd5bd668add15fbf748b2c3f74326822a9e8c0ab25ed558fbcd2b59
description: Configure serialized products through the Point of Sale Product Feed by creating a dedicated boolean column, which indicates whether serialization is required.
products:
  - Commerce
release: "264"
---
# Serialized Products CMS Configuration and Setup

Configure serialized products through the Point of Sale Product Feed by creating a dedicated boolean column, which indicates whether serialization is required.

## Configuring Product Feed

Serialized products are configured through the [Product Feed](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_product.htm&release=264.0.0&type=5 "Create a robust user experience in the POS app by viewing product details such as search results and filters.").

1. In the Product Feed, for each serialized product, create a dedicated boolean column indicating whether serialization is required. Products marked True require a serial number for in-store checkout. You can label this column as needed, as it'll later be mapped to the SerialNumberRequired field on the Product Field Mappings. A [sample feed](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_serialized_sales_returns.htm&release=264.0.0&type=5) is provided at the end of this document for reference.
2. After it’s configured, upload the feed [manually](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_manual_run.htm&release=264.0.0&type=5 "Sometimes you need to run a data feed right away. You can manually run data feeds in Point of Sale to update your data immediately, rather than waiting for the next scheduled run. Implement these steps when you need the most current data.") or [schedule](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_schedule.htm&release=264.0.0&type=5 "Schedule your data feeds in Point of Sale so that you have the most up-to-date data. Select a runtime that meets your business needs. Get advice on creating the schedule. When no longer needed, delete a schedule.") it.

## Configuring Product Field Mappings

Validate serialized products on the POS app by configuring [Field Mappings](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_maps_field_maps.htm&release=264.0.0&type=5 "Set Field Mappings in Point of Sale to transform data from external sources into the format that Point of Sale uses. Field mappings use transformations and regular expressions. When you import data feeds, the field mappings ensure that your data is accurate and consistent. This consistency helps to streamline your retail operations.").

1. After successfully uploading the feed, configure Field Mappings in the CMS by going to Feeds \\> Field Mappings \\> Products.
2. Locate the serialized column under Source Field and map it to "\*SerialNumberRequired\*" under Target Fields.
3. Save your changes.