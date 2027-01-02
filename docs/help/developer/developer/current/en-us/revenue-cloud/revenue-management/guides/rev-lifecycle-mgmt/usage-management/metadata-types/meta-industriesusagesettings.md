---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 989b659296b212ccd334b306351ec90e49931124128ecd6e930339f52e212f28
title: IndustriesUsageSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/metadata-types/meta-industriesusagesettings.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/meta-industriesusagesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cee13faace91d01f26cba1e6e3fc277693909cef9f02c8d47929bfd5a9b0aca
products:
  - Revenue Cloud
---

# IndustriesUsageSettings

Represents the settings for Usage Management.

## Parent Type and Manifest Access

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

`IndustriesUsageSettings` values are stored in the `IndustriesUsage.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

IndustriesUsageSettings components are available in API version 63.0 and later.

## Fields

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`enableUsage`|boolean|Indicates whether to create and access Usage Management objects to manage product usage and determine rates based on usage (`true`) or not (`false`). The default value is `false`.|

## Declarative Metadata Sample Definition

The following is an example of an IndustriesUsageSettings component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesUsageSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableUsage>true</enableUsage>
</IndustriesUsageSettings>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>IndustriesUsage</members>
        <name>Settings</name>
    </types>
    <version>[ftest]</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

