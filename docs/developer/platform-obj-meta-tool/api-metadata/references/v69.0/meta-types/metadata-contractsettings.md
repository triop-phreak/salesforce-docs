---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed66436fd0dcc4bbbc990bf190c3d8a70ed5238de8d2e5461625bfe1eed01711
title: ContractSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-contractsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-contractsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ab226e11b42b3b0e0415f6bfdae136b10f608a8cc148b6804d540b42e4a6f3d
products:
  - Salesforce Platform
---

# ContractSettings

Represents contract settings.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

There is one contract settings file stored in a file named `Contract.settings` in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 27.0.

## Fields

### autoCalculateEndDate

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the end date of a contract is automatically calculated (`true`) or not (`false`).

### autoExpirationDelay

- **Type:** string
- **Required:** No

### autoExpirationRecipient

- **Type:** string
- **Required:** No

### autoExpireContracts

- **Type:** boolean
- **Required:** No

### enableContractHistoryTracking

- **Type:** boolean
- **Required:** No

### notifyOwnersOnContractExpiration

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether account and contract owners are automatically sent email notifications when a contract expires (`true`) or not (`false`).

## Declarative Metadata Sample Definition

This is a sample contract settings file.

```
<?xml version="1.0" encoding="UTF-8"?>
<ContractSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <autoCalculateEndDate>true</autoCalculateEndDate>
    <notifyOwnersOnContractExpiration>false</notifyOwnersOnContractExpiration>
</ContractSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

