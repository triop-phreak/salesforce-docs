---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e66e8ba15a3ad37f716c4c9c58863b2a9c36ad553322b069ac96eec04e97b245
title: ExternalServicesSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-externalservicessettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-externalservicessettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2b518112bf4d3e190ed54b3fa94a3882ec6ac24c6f858b25c40da155494af28
products:
  - Salesforce Platform
---

# ExternalServicesSettings

Represents settings for an External Services registration.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See Settings for more details.

## File Suffix and Directory Location

`ExternalServicesSettings` values are stored in the `externalServicesSettings.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

This metadata type is removed in version 56.0 and later.

As of Winter ’23, External Services automatically validates the schema and provides detailed messages for any errors in the UI at registration time so that you can make corrections. See [Register an External Service](https://help.salesforce.com/s/articleView?id=platform.external_services_register.htm&type=5) in Salesforce Help.

ExternalServicesSettings components are available in API version 47.0 to 55.0.

## Fields

### enableIgnoreUnsupportedOperations

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether your registration should ignore and filter out unsupported schema operations rather than fail the entire registration (`true`), or whether a specification with invalid schema operations can't be registered successfully (`false`). Detailed schema errors pertaining to unsupported operations are shown only if this flag is `false`.

## Declarative Metadata Sample Definition

The following is an example of an ExternalServicesSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ExternalServicesSettings xmlns="http://soap.sforce.com/2006/04/metadata">
  <enableIgnoreUnsupportedOperations>true</enableIgnoreUnsupportedOperations>
</ExternalServicesSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<types>
    <members>ExternalServices</members>
    <name>Settings</name>
  </types>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

