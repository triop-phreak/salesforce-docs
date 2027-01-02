---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: daf0bf72afbd59dc516952209bd043974ce9c1110381f8ec07fb94510f1d3831
title: EncryptionKeySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-encryptionkeysettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-encryptionkeysettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d4c3e1f68e3bf25f7da68f2b6d3758e2970b5bd3a8aebc27176313e8e0fc630
products:
  - Salesforce Platform
---

# EncryptionKeySettings

Represents an org’s encryption key settings, such as customer-supplied keys options and key derivation settings.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

EncryptionKeySettings values are stored in the `EncryptionKey.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Special Access Rules

To enable EncryptionKeySettings, you need the Customize Application and Manage Encryption Keys permissions.

## Fields

### canEncryptTransactionalDatabase

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates whether users can encrypt the transactional database (`true`) or can’t (`false`). The default value is `false`. If set to `true`, transactional database encryption is enabled and a transactional database tenant secret is generated.

### canExternalKeyManagement

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates whether External Key Management is available (`true`) or not (`false`). The default value is `false`. If set to `true`, users can configure connections to external key stores and use keys saved in those key stores to encrypt and decrypt Salesforce data.

### canManageBackupAndRecoverKeys

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the ability to back up and recover encryption keys is enabled for this component. When true, key backup and recovery management is permitted.

### canManageDataCloudKeys

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates whether key management for is enabled and an initial customer-managed root key is present (`true`) or not (`false`).

### canOptOutOfDerivationWithBYOK

- **Type:** boolean
- **Required:** No
- **Description:** Indicates that users can opt out of key derivation processes on a key-by-key basis when they upload key material (`true`) or can’t (`false`). The default value is `false`.

### enableCacheOnlyKeys

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Cache-Only Key Service is available (`true`) or not (`false`). The default value is `false`. If set to `true`, users can configure a cache-only key callout connection and apply key material stored outside of Salesforce to data on demand.

### enableReplayDetection

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether cache-only key callouts are protected from replay attacks by a nonce (`true`) or not (`false`). Requires `enableCacheOnlyKeys=”true”` before setting `enableReplayDetection` to `true`.

## Declarative Metadata Sample Definition

The following is an example of the EncryptionKey.settings file:

```
<?xml version="1.0" encoding="UTF-8"?>
<EncryptionKeySettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <canEncryptTransactionalDatabase>true</canEncryptTransactionalDatabase>
    <canManageDataCloudKeys>true</canManageDataCloudKeys>
    <enableExternalKeyManagement>true</enableExternalKeyManagement>
</EncryptionKeySettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the encryption key settings metadata for an organization:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>EncryptionKey</members>
 <name>Settings</name>
 </types>
 <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

