---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48402d11c13b054aab3014650fc7ea66d5c1cb249382faa8b2c44e307d570c11
title: DynamicFormsSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-dynamicformssettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dynamicformssettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6383add8c5f9f2a4a16b72c20debb9fded145d8e726ff3cfacc6ccacd37002d
products:
  - Salesforce Platform
---

# DynamicFormsSettings

Represents the settings related to Dynamic Forms.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See Settings for more details.

## File Suffix and Directory Location

`DynamicFormsSettings` values are stored in the `DynamicForms.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

Introduced in API version 58.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### enableFormsOnMobile

- **Type:** boolean
- **Required:** No
- **Description:** Determines whether an org has Dynamic Forms for Mobile (Beta) enabled (`true`) or not (`false`).

**note:** This feature is a Beta Service. Customer may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at Agreements and Terms .

## Declarative Metadata Sample Definition

The following is an example of a DynamicFormsSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DynamicFormsSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableFormsOnMobile>true</enableFormsOnMobile>
</DynamicFormsSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>DynamicForms</members>
        <name>Settings</name>
    </types>
    <version>58.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see Settings. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

