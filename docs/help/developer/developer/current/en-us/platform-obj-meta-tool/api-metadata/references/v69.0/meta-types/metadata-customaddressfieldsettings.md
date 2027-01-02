---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75d633d38c968f55e4ba612cda005128fb97c1e6cdb5a2c0037868e6fc506448
title: CustomAddressFieldSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-customaddressfieldsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customaddressfieldsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09076cd3dc8ff07018334bef288f97bfee7c87d667d22a9a0667ab4d88be97e3
products:
  - Salesforce Platform
---

# CustomAddressFieldSettings

Represents the settings for custom address fields.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See Settings for more details.

## File Suffix and Directory Location

`CustomAddressFieldSettings` values are stored in the `CustomAddressField.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

Introduced in API version 55.0.

## Fields

### enableCustomAddressField

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the `Address` Field Type is available for custom fields (`true`) or not (`false`). The default value is `false`.

Custom Address Fields can’t be disabled. When `enableCustomAddressField` is set to `true`, you can’t change the value to `false`.

**note:** Before you set this field to `true` , review Custom Address Fields Requirements and Limitations in Salesforce Help.

## Declarative Metadata Sample Definition

The following is an example of a CustomAddressFieldSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomAddressFieldSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableCustomAddressField>true</enableCustomAddressField>
</CustomAddressFieldSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>CustomAddressField</members>
        <name>Settings</name>
    </types>
    <version>55.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see Settings. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

