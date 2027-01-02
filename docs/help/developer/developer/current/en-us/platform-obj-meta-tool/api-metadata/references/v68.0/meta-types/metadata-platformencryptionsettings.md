---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4939ce8fa761678ba49e480f0289becceb8d9853c79163090110f819de93f67e
title: PlatformEncryptionSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-platformencryptionsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-platformencryptionsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68937ee5d0a734c83e796be9388af0d1f3e83ffe0f2014132c54d56d61a77ff5
products:
  - Salesforce Platform
---
# PlatformEncryptionSettings

Represents an org’s Platform Encryption settings, such as settings for available encryption schemes, permissions, encryption policy access, and which fields can be encrypted.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PlatformEncryptionSettings values are stored in the `PlatformEncryption.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Special Access Rules

To enable and disable PlatformEncryptionSettings attributes, you need the Customize Application permission. Attributes that allow key management tasks require the Manage Encryption Keys permission. For a complete list of required permissions, read [Which User Permissions Does Shield Platform Encryption Require?](https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_pe_permissions.htm#!).

## Fields

### canEncryptManagedPackageFields

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users can enable encryption on custom fields in installed managed packages (`true`) or not (`false`).

### enableDeterministicEncryption

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether customers apply the deterministic encryption scheme to supported fields (`true`) or not (`false`). The deterministic encryption scheme lets customers filter on encrypted data.

### enableEncryptFieldHistory

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the background encryption process applies the customer's active key material to field history and feed tracking values (`true`) or not (`false`). The default value is `false`. If `false`, background encryption processes apply active key material to all encrypted data except duplicates of that data stored in field history or feed tracking.

### enableEncryptionSearchEnabled

- **Type:** boolean
- **Required:** No

### enableEventBusEncryption

- **Type:** boolean
- **Required:** No
- **Description:** This field is for internal use.

### isMEKForEncryptionRequired

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether encryption policy tasks, such as enabling encryption on fields, also require the Manage Encryption Keys permission (`true`) or not (`false`), in addition to those tasks’ baseline permissions.

### isUseHighAssuranceKeysRequired

- **Type:** boolean
- **Required:** No
- **Description:** This field is for internal use.

## Declarative Metadata Sample Definition

The following is an example of the PlatformEncryption.settings file:

```
<?xml version="1.0" encoding="UTF-8"  standalone="yes"?>
<PlatformEncryptionSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <canEncryptManagedPackageFields>true</canEncryptManagedPackageFields>
    <isUseHighAssuranceKeysRequired>true</isUseHighAssuranceKeysRequired>
    <isMEKForEncryptionRequired>true</isMEKForEncryptionRequired>
    <enableDeterministicEncryption>true</enableDeterministicEncryption>
    <enableEncryptFieldHistory>true</enableEncryptFieldHistory></PlatformEncryptionSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the Platform Encryption settings metadata for an organization:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>PlatformEncryption</members>
 <name>Settings</name>
 </types>
 <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

