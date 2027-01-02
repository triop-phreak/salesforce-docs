---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62e3a6978167c2c9555a11050e80c6341a59f3db95a8572ff3e1f1f74a0c86ee
title: IndustriesMfgAdvnOrderSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/metadata-api-types/industries-mfg-advn-order-settings.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/industries-mfg-advn-order-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b08a552243a2611cf9d5c4cb19b536d60941cf576f85886dd23dc4d95fe6bb67
products:
  - Industry Solutions
---
# IndustriesMfgAdvnOrderSettings

Represents the settings for enabling order capture and assortment response caching for Manufacturing, Automotive, and Consumer Goods.

## Parent Type and Manifest Access

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm).

## File Suffix and Directory Location

`IndustriesMfgAdvnOrderSettings` values are stored in the `IndustriesMfgAdvnOrder.settings` file in the `settings` folder. There is only one settings file for each settings component.

## Version

IndustriesMfgAdvnOrderSettings components are available in API version 68.0 and later.

## Special Access Rules

Your org must have access to Order Capture for Manufacturing, Automotive, and Consumer Goods.

## Fields

### enableAssortmentCache

- **Field Type**: boolean
- **Description**: Indicates whether caching of Assortments API responses is enabled (`true`) or disabled (`false`) for your org. Caching stores responses to improve performance.

### enableOrderCapture

- **Field Type**: boolean
- **Description**: Indicates whether order capture for Manufacturing, Automotive, and Consumer Goods is enabled (`true`) or disabled (`false`) for your org.

## Declarative Metadata Sample Definition

The following is an example of an IndustriesMfgAdvnOrderSettings component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesMfgAdvnOrderSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableAssortmentCache>true</enableAssortmentCache>
    <enableOrderCapture>true</enableOrderCapture>
</IndustriesMfgAdvnOrderSettings>
```

The following is an example `package.xml` that references the previous definition.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>IndustriesMfgAdvnOrder</members>
        <name>Settings</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).
