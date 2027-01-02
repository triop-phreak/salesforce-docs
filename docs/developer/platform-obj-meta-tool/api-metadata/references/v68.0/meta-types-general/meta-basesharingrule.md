---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d588405bb81001845b9af22e29fe5eeadfcb47a01adfabe5544eebbbef2f3fbb
title: BaseSharingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types-general/meta-basesharingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/metadata-types-ref/meta-basesharingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a56540a9d91d4fc4d902d597b39598c8cb92b7737025c55250f6ca59051b315
products:
  - Salesforce Platform
---

# BaseSharingRule

This component is removed as of API version 33.0 and is available in earlier versions only. Use SharingBaseRule instead. Represents the base container for criteria-based and owner-based sharing rules.

This type extends the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) metadata type and inherits its `fullName` field.

**note:** You can’t create a BaseSharingRule component directly. Use the components under the [CriteriaBasedSharingRule](https://developer.salesforce.com/docs/platform/api-metadata/references/metadata-types-ref/meta-cbsrule.md#criteriabasedsharingrule) or [OwnerSharingRule](https://developer.salesforce.com/docs/platform/api-metadata/references/metadata-types-ref/meta-ownersharingrule.md#ownersharingrule) metadata types instead.

## Version

[BaseSharingRule](#basesharingrule) components are available in API version 24.0 and later.

## Fields

### sharedTo

- **Field Type**: [SharedTo](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharedto.md)
- **Description**: Required. Specifies who the record is shared with.

### fullName

- **Field Type**: string
- **Description**: The unique identifier for API access. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/platform/guides/using/file-based-zip-file.md).
