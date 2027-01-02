---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09fba2636dd018c7c84baf6aded4378b494b40863285ea3ff1afe742502ccf8a
title: InvMgmtForUnusableQtySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-invmgmtforunusableqtysettings-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-invmgmtforunusableqtysettings-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e909d61105f6679d2683fe956e21777f3b7b6747637e8e569ea81145158d97b
products:
  - Manufacturing
---

<a id="mfg_invmgmtforunusableqtysettings_metadata_api"></a>

# InvMgmtForUnusableQtySettings

<a id="InvMgmtForUnusableQtySettings"></a>

Represents the setting for enabling Inventory Management for Unusable Quantities, which you use to track unusable inventory, such as expired, damaged, lost, or stolen items.

## Parent Type and Manifest Access

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all the settings metadata types for the org are accessed using the "Settings" name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

`InvMgmtForUnusableQtySettings` values are stored in the `InvMgmtForUnusableQty.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

InvMgmtForUnusableQtySettings components are available in API version 68.0 and later.

## Special Access Rules

To use this metadata type, your Salesforce org must have the Inventory Search and Transfer license.

<a id="mfg_invmgmtforunusableqtysettings_metadata_api_fields"></a>

## Fields

### enableInventoryManagementForUnusableQuantities

- **Field Type**: boolean
- **Description**: Indicates whether Inventory Management for Unusable Quantities is enabled (`true`) or disabled (`false`) for your org.

  Use this feature to track unusable inventory, such as expired, damaged, lost, or stolen items, to maintain accurate inventory counts and handle transferring damaged stock.

  The default value is `false`. After you enable this feature, you can't disable it.

<a id="mfg_invmgmtforunusableqtysettings_metadata_api_declarative_metadata_sample_definition"></a>

## Declarative Metadata Sample Definition

The following is an example of an InvMgmtForUnusableQtySettings component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<InvMgmtForUnusableQtySettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableInventoryManagementForUnusableQuantities>true</enableInventoryManagementForUnusableQuantities>
</InvMgmtForUnusableQtySettings>
```

The following is an example `package.xml` that references the previous definition.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>InvMgmtForUnusableQty</members>
        <name>Settings</name>
    </types>
    <version>68.0</version>
</Package>
```

<a id="mfg_invmgmtforunusableqtysettings_metadata_api_wildcard_support_in_the_manifest_file"></a>

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).
