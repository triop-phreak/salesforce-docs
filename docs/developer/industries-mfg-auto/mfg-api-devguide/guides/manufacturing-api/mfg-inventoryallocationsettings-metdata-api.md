---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b87d537b256af324f6d5570d686da31ee75b5d192c3fa9f7e7b062992cdd59d
title: InventoryAllocationSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-inventoryallocationsettings-metdata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-inventoryallocationsettings-metdata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54e7e9a9e096b3c05edc5335eda2d1a9285fe2d1d8e085f1f1538674054242c7
products:
  - Manufacturing
---

# InventoryAllocationSettings

Represents the settings for enabling Manufacturing Cloud features like Inventory Allocation.

## Parent Type and Manifest Access

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

`InventoryAllocationSettings` values are stored in the `InventoryAllocation.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

InventoryAllocationSettings components are available in API version 66.0 and later.

## Fields

### enableInventoryAllocation

-   **Field Type**: boolean
-   **Description**: Indicates whether the Inventory Allocation feature of Manufacturing Cloud is enabled (`true`) or disabled (`false`) for your org. The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of an InventoryAllocationSettings component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<InventoryAllocationSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableInventoryAllocation>true</enableInventoryAllocation>
</InventoryAllocationSettings>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>InventoryAllocation</members>
        <name>Settings</name>
    </types>
    <version>66.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

