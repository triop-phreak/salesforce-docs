---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb4cfa2e18e498100852c9b265c6284ba8c102460bac2670fe234cfb2903e410
title: IndustriesRatingSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/rate-management/metadata-types/meta-industriesratingsettings.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/meta-industriesratingsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df4a38cb5f038e59cf15c11cb029ae853ebfd40ad0cc160cf14da90b2a2d8d97
products:
  - Revenue Cloud
---

# IndustriesRatingSettings

Represents the settings for Rate Management.

## Parent Type and Manifest Access

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

The `IndustriesRatingSettings` values are stored in the `IndustriesRating.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there’s only one settings file for each settings component.

## Version

IndustriesRatingSettings components are available in API version 62.0 and later.

## Special Access Rules

This metadata type is available with Rate Management.

## Fields

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`enableRating`|boolean|Indicates whether to enable Rate Management (`true`) or not (`false`). The default value is `false`.|
|`enableRatingWaterfall`|boolean|Indicates whether to enable Rating Waterfall (`true`) or not (`false`). The default value is `false`. Rating Waterfall provides insights into the rating data, which you can synchronize with your rating lookup tables.|
|`enableRatingWaterfallPersistence`|boolean|Indicates whether to enable Rating Waterfall Persistence (`true`) or not (`false`). The default value is `false`. Rating Waterfall Persistence stores rating data, which you can use to enhance the internal processes and increase efficiency.|

## Declarative Metadata Sample Definition

The following is an example of an IndustriesRatingSettings component.


```xml
<IndustriesRatingSettings xmlns="http://soap.sforce.com/2006/04/metadata">
     <enableRating>true</enableRating>
     <enableRatingWaterfall>true</enableRatingWaterfall> 
     <enableRatingWaterfallPersistence>true</enableRatingWaterfallPersistence>
</IndustriesRatingSettings>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>IndustriesRating</members>
        <name>Settings</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

