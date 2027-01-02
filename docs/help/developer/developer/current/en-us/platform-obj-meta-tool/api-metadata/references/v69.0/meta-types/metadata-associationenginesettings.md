---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 287ec555781adb6b02d73d701b53a6cab920418802e76a7403ac1a88a6e9c95f
title: AssociationEngineSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-associationenginesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-associationenginesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aedce8a42a7944653dce97d7cf668693b51af60fa157b38641af2ffedc77cc54
products:
  - Salesforce Platform
---

# AssociationEngineSettings

Represents the record association builder settings for an org.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

`AssociationEngineSettings` values are stored in the `AssociationEngine.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

Introduced in API version 52.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### enableAssociationEngine

- **Type:** boolean
- **Required:** No
- **Description:** Automatically associates new accounts with the user’s current branch by creating branch unit customer records. The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of an AssociationEngineSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<AssociationEngineSettings xmlns="http://soap.sforce.com/2006/04/metadata">
  <enableAssociationEngine>true</enableAssociationEngine>
</AssociationEngineSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <types>
    <members>AssociationEngine</members>
    <name>Settings</name>
  </types>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

