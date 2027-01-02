---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e1e2a90f49cb11fa1ffc97baea9ac85b7c25da4fe8a8be898ddf2672478b2e6
title: DataImportManagementSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-dataimportmanagementsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dataimportmanagementsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 195e13a08c01114ff600393dce706321f3b5fc20741dd49006bcac66bc820e0b
products:
  - Salesforce Platform
---

# DataImportManagementSettings

Represents an org's contact and leads import settings.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See Settings for more details.

## File Suffix and Directory Location

`DataImportManagementSettings` values are stored in the `DataImportManagement.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

Introduced in API version 57.0.

## Special Access Rules

DataImportManagementSettings is available when your org enables the DataImportManagement permission, which is only available for particular editions.

## Fields

### enableDataConnectorHubspot

- **Type:** boolean
- **Required:** No

### enableEasyImport

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Basic Data Import is enabled (`true`) or not (`false`). When `true`, users are guided step by step to select how they want to import contacts and leads to Salesforce.

## Declarative Metadata Sample Definition

The following is an example of a DataImportManagementSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DataImportManagementSettings xmlns="http://soap.sforce.com/2006/04/metadata">
          <enableEasyImport>true</enableEasyImport>
</DataImportManagementSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
          <types>
               <members>DataImportManagement</members>
               <name>Settings</name>
          </types>
          <version>57.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see Settings. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

