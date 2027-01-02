---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 164a123e729fe5c304ef2df0731e56888a3717ff47a2c128c0d12f48af53d111
title: IndustriesMfgSampleManagementSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-industriesmfgsamplemanagementsettings-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-industriesmfgsamplemanagementsettings-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e19e5b4379272b655bdc8cd669b1261de3feb681e30b33f262575fb9226e0fd
products:
  - Manufacturing
---

# IndustriesMfgSampleManagementSettings

Represents the setting for enabling Sample Management feature in Manufacturing.

## Parent Type and Manifest Access

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all the settings metadata types for the org are accessed using the "Settings" name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

`IndustriesMfgSampleManagementSettings` values are stored in the `IndustriesMfgSampleManagement.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

IndustriesMfgSampleManagementSettings components are available in API version 67.0 and later.

## Special Access Rules

Your Salesforce org must have the Sample Management license enabled.

## Fields

### enableSampleManagement

-   **Field Type**: boolean
-   **Description**: Indicates whether the Sample Management feature of Manufacturing Cloud is enabled (`true`) or disabled (`false`) for your org. The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of an IndustriesMfgSampleManagementSettings component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesMfgSampleManagementSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableSampleManagement>true</enableSampleManagement>
</IndustriesMfgSampleManagementSettings>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>IndustriesMfgSampleManagement</members>
        <name>Settings</name>
    </types>
    <version>67.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

