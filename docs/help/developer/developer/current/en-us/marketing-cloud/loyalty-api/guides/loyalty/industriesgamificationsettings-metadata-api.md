---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0797eba514979f1d6cb9714de00cc66434add765650234980277afe2e303909
title: IndustriesGamificationSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/industriesgamificationsettings-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/industriesgamificationsettings-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 319684390de2c75c009a4917db1e196d37daf03a9805bc0f17c3aa1dec6b2bc6
products:
  - Loyalty Management
---

# IndustriesGamificationSettings

Represents the settings to enable games in Loyalty Management.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

IndustriesGamificationSettings values are stored in a single file named `IndustriesGamification.settings` in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

IndustriesGamificationSettings components are available in API version 60.0 and later.

## Fields

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`enableGamification`|boolean|Indicates whether the capability to offer games to loyalty program members as program reward is enabled (`true`) or disabled (`false`) for your org. The default value is `false`.|

## Declarative Metadata Sample Definition

The following is an example of a IndustriesGamificationSettings component.


```xml

<?xml version="1.0" encoding="UTF-8"?>
<IndustriesGamificationSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableGamification>true</enableGamification>
</IndustriesGamificationSettings>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <types>
    <members>IndustriesGamification</members>
    <name>Settings</name>
  </types>
  <version>60.0</version>
</Package>

```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

