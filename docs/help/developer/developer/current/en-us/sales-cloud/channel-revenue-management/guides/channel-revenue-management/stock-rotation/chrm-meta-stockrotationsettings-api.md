---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f75bcfdf881ca38e8de952999c511da346378c334bc1fb60644042ecdf324f50
title: StockRotationSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/stock-rotation/chrm-meta-stockrotationsettings-api.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/chrm-meta-stockrotationsettings-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8186f9bb71feed0c761ec4298931c3c5fe37fcc46af6713132e754ee2c94d12
products:
  - Sales Cloud
---

# StockRotationSettings

Represents the setting for enabling Stock Rotation so partners can return unsold inventory and receive incentives.

## Parent Type and Manifest Access

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. For details, see [Settings](https://developer.salesforce.com/docs/sales/channel-revenue-management/channel-partner-inventory-tracking/chrm-metadata-api-settings.md).

## File Suffix and Directory Location

`StockRotationSettings` values are stored in the `StockRotation.settings` file in the `settings` folder. There is only one settings file for each settings component.

## Version

StockRotationSettings components are available in API version 66.0 and later.

## Special Access Rules

Your org must have access to Stock Rotation. To change the setting, you must have the Customize Application permission.

## Fields

### enableStockRotation

- **Field Type**: boolean
- **Description**: Indicates whether Stock Rotation is enabled (`true`) or disabled (`false`) for your org. Stock Rotation enables partners to return unsold inventory and receive incentives.

## Declarative Metadata Sample Definition

The following is an example of a StockRotationSettings component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<StockRotationSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableStockRotation>true</enableStockRotation>
</StockRotationSettings>
```

The following is an example `package.xml` that references the previous definition.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>StockRotation</members>
        <name>Settings</name>
    </types>
    <version>66.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/sales/channel-revenue-management/channel-partner-inventory-tracking/chrm-metadata-api-settings.md). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).
