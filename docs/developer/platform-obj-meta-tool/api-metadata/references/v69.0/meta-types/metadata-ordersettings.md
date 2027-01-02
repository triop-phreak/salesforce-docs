---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2390e75e6d310808c0bde42560d1d2a139d9822049141e7b8c163f92b086e273
title: OrderSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-ordersettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-ordersettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50f055fadb16489263a855e0ed6bf0a36d9d0301f3b97a45006abdf0ef03e617
products:
  - Salesforce Platform
---
# OrderSettings

Represents order settings.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

There is one OrderSettings component in a file named `Order.settings` in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 30.0.

## Fields

### enableEnhancedCommerceOrders

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether enhanced commerce orders are enabled for the org (`true`) or not (`false`). This preference is available only in orgs with the Salesforce Order Management license. Default value is `false.`

### enableNegativeQuantity

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users in the org can add order products with quantities of less than zero (`true`) or not (`false`).

To enable this preference, `enableOrders` must be set to `true`.

### enableOptionalPricebook

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users in the org can create orders without price books (`true`) or not (`false`). For more information, see [Enable Orders Without Price Books](https://help.salesforce.com/s/articleView?id=sales.customize_order_enable_without_pricebooks.htm&type=5) in Salesforce Help.

### enableOrderEvents

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether order events are enabled for the org (`true`) or not `(false)`. For more information, see OrderStatusChangedEvent in the [Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm).

### enableOrders

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether orders are enabled for the org (`true`) or not (`false`).

### enableOrderWithMultiplePriceBooks

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** Indicates whether users in the org can create orders containing order items that refer to multiple price books (`true`) or not (`false`). To enable this preference, `enableOrders` and `enableEnhancedCommerceOrders` must be set to `true`.

This field helps to offer different pricing structures for various customer segments, regions, or promotional periods.

### enableReductionOrders

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether reduction orders are enabled for the org (`true`) or not (`false`). For more information, see [Reduction Orders](https://help.salesforce.com/s/articleView?id=sales.orderreduction_overview.htm&type=5) in Salesforce Help.

To enable this preference, `enableOrders` must be set to `true`.

### enableZeroQuantity

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 42.0
- **Description:** Indicates whether users in the org can add order products with quantities of zero (`true`) or not (`false`). Default value is `false`.

To enable this preference, `enableOrders` must be set to `true`.

## Declarative Metadata Sample Definition

This is a sample OrderSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<OrderSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableNegativeQuantity>false</enableNegativeQuantity>
    <enableZeroQuantity>false</enableZeroQuantity>
    <enableOrders>true</enableOrders>
    <enableReductionOrders>true</enableReductionOrders>
    <enableEnhancedCommerceOrders>true</enableEnhancedCommerceOrders>
    <enableOptionalPricebook>false</enableOptionalPricebook>
    <enableOrderEvents>false</enableOrderEvents>
    <enableOrderWithMultiplePriceBooks>false</enableOrderWithMultiplePriceBooks>
</OrderSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Order</members>
        <name>Settings</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

