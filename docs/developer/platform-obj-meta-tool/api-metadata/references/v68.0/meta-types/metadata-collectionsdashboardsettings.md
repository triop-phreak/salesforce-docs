---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b4dd05d24de74a6ded5bf368eabd442d12cb46be833164ce5854ef10381b750
title: CollectionsDashboardSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-collectionsdashboardsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-collectionsdashboardsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07e35e0dc6b5ce58790986e0c5711dffd2c180f8224a1c5f65c6d471822c2ba3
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

