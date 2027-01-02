---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef68bcda1dfef19347959001835605630d2d3fbbeb8a94ff29580ea7d60d6d7e
title: SchemaSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-schemasettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-schemasettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 564814b971a354d7f7642f8ba92307bc2b8b490c7498e8de6e0d0bd25df31a19
products:
  - Salesforce Platform
---
# SchemaSettings

Represents an org’s schema settings, which manage the availability of custom settings and custom metadata type values.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

SchemaSettings values are stored in the `Schema.settings` file in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

SchemaSettings

## Fields

### enableAdvancedCMTSecurity

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether custom metadata type values are available only to Apex, flow, and formula operations (`true`) or exposed in other contexts such as through the Enterprise WSDL or SOAP API (`false`). This field has a default value of `false`.

### enableAdvancedCSSecurity

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether custom settings type values are available only to Apex, flow, and formula operations (`true`) or exposed in other contexts such as through the Enterprise WSDL or SOAP API (`false`). This field has a default value of `false`.

### enableListCustomSettingCreation

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether you can create custom settings when using application-level data definitions (`true`) or not (`false`). This field has a default value of `false`.

### enableSOSLOnCustomSettings

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether custom settings values are returned in Salesforce Object Search language (SOSL) queries (`true`) or not (`false`). This field has a default value of `false`.

## Declarative Metadata Sample Definition

The following is an example of a SchemaSettings

```
<?xml version="1.0" encoding="UTF-8"?>
<SchemaSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableAdvancedCMTSecurity>true</enableAdvancedCMTSecurity>
    <enableAdvancedCSSecurity>true</enableAdvancedCSSecurity>
    <enableListCustomSettingCreation>false</enableListCustomSettingCreation>
    <enableSOSLOnCustomSettings>true</enableSOSLOnCustomSettings>
</SchemaSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Schema</members>
        <name>Settings</name>
    </types>   
    <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

