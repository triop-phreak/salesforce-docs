---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbea043cbbf4629308c596dd3256cf54838c381d18602a4d100e3d94a3820c53
title: IndustriesMaczPricingSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/penny-perfect-pricing/guides/metadata-api-types/industries-macz-pricing-settings.md
canonical_url: https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/industries-macz-pricing-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 203d6198233098acc1d5ae5596edf3ed45a93f827177bfcc5362e745fbf71b3a
products:
  - Industry Solutions
---
# IndustriesMaczPricingSettings

Represents the setting for enabling Advanced Pricing, which you use to create and manage advanced product pricing for Manufacturing, Automotive, and Consumer Goods.

## Parent Type and Manifest Access

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all the settings metadata types for the org are accessed using the "Settings" name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

`IndustriesMaczPricingSettings` values are stored in the `IndustriesMaczPricing.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

IndustriesMaczPricingSettings components are available in API version 68.0 and later.

## Fields

### enableAdvancedPricing

- **Field Type**: boolean
- **Description**: Indicates whether Advanced Pricing feature of for Manufacturing, Automotive, and Consumer Goods is enabled (`true`) or disabled (`false`) for your org. The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of an IndustriesMaczPricingSettings component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesMaczPricingSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableAdvancedPricing>true</enableAdvancedPricing>
</IndustriesMaczPricingSettings>
```

The following is an example `package.xml` that references the previous definition.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>IndustriesMaczPricing</members>
        <name>Settings</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).
