---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fda942b79b42748bf26d56e84cfb927efc0cf0de2969599041d07d08fc61d96
title: ProductSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-productsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-productsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fff1fe85629a347db4d2699839d44985addffa1129149cd46b9407b2c7c2871e
products:
  - Salesforce Platform
---
# ProductSettings

Represents organization preferences for quantity schedules, revenue schedules, and active flag interaction with prices.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ProductSettings values are stored in a single file named `Product.settings` in the `settings` directory of the corresponding package directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 28.0.

## Fields

### enableCascadeActivateToRelatedPrices

- **Type:** boolean
- **Required:** No
- **Description:** When changing active flag on a product record, automatically updates active flag on related prices.

### enableMySettings

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Moves users’ personal settings pages from Setup to a separate My Settings pane (`true`) or not (`false`). When set to (`true`), Salesforce makes a reorganized Setup pane accessible to admins via one click in the header. This setting affects all users in your organization. The default is `true`.

### enableQuantitySchedule

- **Type:** boolean
- **Required:** No
- **Description:** Enables quantity schedules for products.

### enableRevenueSchedule

- **Type:** boolean
- **Required:** No
- **Description:** Enables revenue schedules for products.

## Declarative Metadata Sample Definition

The following is an example of the package file.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Product</members>
        <name>Settings</name>
    </types>
    <version>28.0</version>
</Package>
```

The package file references the following Product.settings file.

```
<?xml version="1.0" encoding="UTF-8"?>
<ProductSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableCascadeActivateToRelatedPrices>true</enableCascadeActivateToRelatedPrices>
    <enableQuantitySchedule>false</enableQuantitySchedule>
    <enableRevenueSchedule>false</enableRevenueSchedule>
</ProductSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

