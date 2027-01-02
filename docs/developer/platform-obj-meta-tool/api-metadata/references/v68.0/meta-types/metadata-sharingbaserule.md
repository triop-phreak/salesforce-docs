---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1979bbbe3d268707121fd3a669afa1e585c98b80d0ae083e291b2739d631bf90
title: SharingBaseRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-sharingbaserule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingbaserule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e60fd21a28f14626e1155d1cd1a83197d196f1c8dd8936b101c26d8f06b4dacd
products:
  - Salesforce Platform
---
# SharingBaseRule

Represents sharing rule settings such as access level and to whom access is granted.

**note:** You can’t create a [SharingBaseRule](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingbaserule.md) component directly. Use the components under [SharingRules](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrules.md) instead.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Version

[SharingBaseRule](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingbaserule.md) replaces BaseSharingRule and is available in API version 33.0 and later.

## Fields

### accessLevel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The access level that the sharing rule grants.

### accountSettings

- **Type:** [AccountSharingRuleSettings](#accountsharingrulesettings-type)
- **Required:** No
- **Description:** The access level for the account’s children (case, contact, and opportunity).

### description

- **Type:** string
- **Required:** No
- **Description:** Describes the sharing rule. Maximum of 1000 characters.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for the sharing rule.

### sharedTo

- **Type:** [SharedTo](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharedto.md)
- **Required:** Yes
- **Description:** Required. Specifies who the record is shared with.

## AccountSharingRuleSettings Type

Defines the access level for the case, contact, and opportunity associated with the account.

### Fields

#### caseAccessLevel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The access level that the user or group has to cases associated with the account. Possible values are:

- None
- Read
- Edit

#### contactAccessLevel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The access level that the user or group has to contacts associated with the account. Possible values are:

- None
- Read
- Edit

#### opportunityAccessLevel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The access level that the user or group has to opportunities associated with the account. Possible values are:

- None
- Read
- Edit

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

