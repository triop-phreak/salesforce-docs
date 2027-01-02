---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1ebcb770d72174fe2315a018bbfa7ac183a641fcb0d6f682a186505a688b2f4
title: InventorySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-inventorysettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-inventorysettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e41839a22092e322ebe6cd0de8b501e082f7e80f8feab0f839d135570de749f
products:
  - Salesforce Platform
---

# InventorySettings

Represents options for the Salesforce Omnichannel Inventory product.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

InventorySettings values are stored in the `Inventory.settings` file in the `settings` directory. The `.settings` files are different from other named components because there is only one settings file for each settings component.

## Version

Inventory settings are available in API version 51 and later.

## Special Access Rules

This metadata type is only accessible by developers and customers using Salesforce Omnichannel Inventory.

## Fields

### enableOCIB2CIntegration

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Omnichannel Inventory is allowed to exchange inventory data with B2C Commerce (`true`) or not (`false`). The default value is `false`.

### enableOmniChannelInventory

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Omnichannel Inventory features are enabled (`true`) or not (`false`). The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of an InventorySettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<InventorySettings xmlns="http://soap.sforce.com/2006/04/metadata" 
xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <enableOmniChannelInventory>true</enableOmniChannelInventory>
    <enableOCIB2CIntegration>true</enableOCIB2CIntegration>
    </InventorySettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Inventory</members>
        <name>Settings</name>
    </types>
    <version>51.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

