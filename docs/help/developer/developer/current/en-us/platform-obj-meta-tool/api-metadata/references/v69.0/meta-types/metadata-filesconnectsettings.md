---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a1e083c49ee36cd7002815741007f662d46bec7e76c9a2c7effa52ac77f6764
title: FilesConnectSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-filesconnectsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-filesconnectsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5804c0293493aa46574b3b5d1bcfcdeaf1f91ed8e98b738566477ebee96b081
products:
  - Salesforce Platform
---

# FilesConnectSettings

Represents the settings that modify the Files Connect feature.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`FilesConnectSettings` values are stored in the `FilesConnect.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there’s only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Fields

### enableContentHubAllowed

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Files Connect is enabled (`true`) or not (`false`).

### enableContentHubCvtLinksAllowed

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the ability to link conversions in the feed publisher is enabled (`true`) or not (`false`) for Google Drive and Quip links.

### enableContentHubEOSearchLayout

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the external object’s search layout can be used in Global Search (`true`) or not (`false`).

## Declarative Metadata Sample Definition

The following is an example of a FilesConnectSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<FilesConnectSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableContentHubAllowed>false</enableCurrencyEffectiveDates>
    <enableContentHubCvtLinksAllowed>false</enableCurrencySymbolWithMultiCurrency>
    <enableContentHubEOSearchLayout>false</enableMultiCurrency>
</FilesConnectSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>FilesConnect</members>
        <name>Settings</name>
    </types>
    <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

