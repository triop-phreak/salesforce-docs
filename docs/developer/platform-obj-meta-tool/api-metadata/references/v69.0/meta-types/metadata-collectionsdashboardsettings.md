---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 548ef797107d16b814819e8b73f60a95f4548e1ff96661e0ce80ad77a6c7c27b
title: CollectionsDashboardSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-collectionsdashboardsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-collectionsdashboardsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5f00d07fa6d7b33ddd537a553d3bf8fdd3fcf867c82225b84f1f60242834ddc
products:
  - Salesforce Platform
---

# CollectionsDashboardSettings

Represents an org’s settings to add the Collections Dashboard application to an org.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See Settings for more details.

## File Suffix and Directory Location

`CollectionsDashboardSettings` values are stored in the `CollectionsDashboard.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there’s only one settings file for each settings component.

## Version

Introduced in API version 56.0.

## Fields

### enableCollectionsDashboard

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to add the Collections Dashboard application to an org (`true`) or not (`false`). The default value is `false`.

## Declarative Metadata Sample Definition

Thisexample shows a sample CollectionsDashboardSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CollectionsDashboardSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableCollectionsDashboard>true</enableCollectionsDashboard>
</CollectionsDashboardSettings>
```

Theis example shows a sample `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>CollectionsDashboard</members>
        <name>Settings</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see Settings. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

