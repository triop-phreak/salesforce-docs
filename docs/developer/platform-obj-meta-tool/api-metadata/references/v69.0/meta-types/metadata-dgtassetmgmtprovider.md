---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5663b4c940d6a21ec596480f125986d3cab8a181b7d6a39524ebd113980ae4db
title: DgtAssetMgmtProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-dgtassetmgmtprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dgtassetmgmtprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97c0b02e451f8f9c358e3e3ae5700c031570327b836caf9d7633cfe2bad900d9
products:
  - Salesforce Platform
---

# DgtAssetMgmtProvider

Represents external content providers, such as digital asset management (DAM) systems, that integrate with Salesforce CMS. When combined with the DgtAssetMgmtPrvdLghtCpnt type, this metadata type enables organizations to configure external content systems as content providers within the Salesforce platform.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`DgtAssetMgmtProvider` components have the suffix `.dgtAssetMgmtProvider` and are stored in the `dgtAssetMgmtProviders` folder.

## Version

Introduced in API version 65.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### icon

- **Type:** string
- **Required:** Yes
- **Description:** Stores a reference to the icon resource (typically a Lightning icon or custom image) that visually represents the external content provider in the user interface.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the display label for the external content provider that users see when they select or view the provider.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the primary identifier for the provider in metadata contexts and localization.

## Declarative Metadata Sample Definition

The following is an example of a DgtAssetMgmtProvider component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DgtAssetMgmtProvider xmlns="http://soap.sforce.com/2006/04/metadata">
    <icon>My icon</icon>
    <label>My text</label>
    <masterLabel>My text</masterLabel>
</DgtAssetMgmtProvider>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>DgtAssetMgmtProvider</name>
    </types>
    <version>65.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

