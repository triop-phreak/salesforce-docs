---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9ecba1626a193cc18f30b7b28d6b59fdeefa334398e0d3cbff4c4fa885efc1f
title: ExternalClientAppSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-externalclientappsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-externalclientappsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53077811f1fec4513b85faed4755948171e527baec463d97c17ce50b8e7c36e5
products:
  - Salesforce Platform
---

# ExternalClientAppSettings

Represents settings to enable external client app features.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types are accessed using the Settings name. See Settings for more details.

## File Suffix and Directory Location

`ExternalClientAppSettings` values are stored in the `.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there’s only one settings file for each settings component.

## Version

Introduced in API version 58.0.

## Fields

### enableClientSecretInRestApiAccess

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Indicates whether OAuth consumer secrets can be accessed through the `credentials` REST API (`true`) or not (`false`).

### enableConsumerSecretApiAccess

- **Type:** boolean
- **Required:** No
- **Description:** DEPRECATED. Indicates whether OAuth consumer secrets can be accessed through Metadata API (`true`) or not (`false`).

Use the external client app OAuth UI to access consumer secrets.

### enableMigratedPackagedEcaDelete

- **Type:** boolean
- **Required:** No

### enablePackageEcaOauthFromDevOrg

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Indicates whether you can package an external client app that is owned by an org, that isn't a Dev Hub org, (`true`) or not (`false`). It’s recommended that you only package OAuth-enabled external client apps that are owned by a Dev Hub org. This practice maintains the integrity of the OAuth client credentials by storing them on an org that won't be deleted. If you have other ways to maintain the OAuth client credentials, you can enable this field and package an external client app form a different type of org. External client apps built on ephemeral orgs, like Scratch orgs or sandboxes, can't be packaged even with this field set to true.

## Declarative Metadata Sample Definition

The example shows a settings file component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ExternalClientAppSettings xmlns="http://soap.sforce.com/2006/04/metadata">
        <enableClientSecretInRestApiAccess>true</enableClientSecretInRestApiAccess>
        <enableConsumerSecretApiAccess>true</enableConsumerSecretApiAccess>
        <enablePackageEcaOauthFromDevOrg>false</enablePackageEcaOauthFromDevOrg>
</ExternalClientAppSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

