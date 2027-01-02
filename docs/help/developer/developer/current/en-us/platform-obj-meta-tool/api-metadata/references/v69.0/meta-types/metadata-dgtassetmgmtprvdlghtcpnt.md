---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cbb6011e1b94eb50cc1b859532d7ba52c85ef549e090566ff38aa3673308828
title: DgtAssetMgmtPrvdLghtCpnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-dgtassetmgmtprvdlghtcpnt.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dgtassetmgmtprvdlghtcpnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de322d7d966dcefe8bddec23fb48e1df7de5b39f92d0669a596028470cf63d0c
products:
  - Salesforce Platform
---

# DgtAssetMgmtPrvdLghtCpnt

Represents the Lightning web component configurations for external content providers, such as digital asset management (DAM) systems. This metadata type enables the integration of external content systems with Salesforce CMS using custom Lightning web components.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`DgtAssetMgmtPrvdLghtCpnt` components have the suffix `.dgtAssetMgmtPrvdLghtCpnt` and are stored in the `dgtAssetMgmtPrvdLghtCpnts` folder.

## Version

Introduced in API version 65.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### dgtAssetMgmtProvider

- **Type:** string
- **Required:** Yes
- **Description:** Required. References the external content provider, represented by the [DgtAssetMgmtProvider](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dgtassetmgmtprovider.md) type, that this Lightning web component configuration supports.

### lightningComponentBundle

- **Type:** string
- **Required:** No
- **Description:** References the Lightning web component, represented by the [LightningComponentBundle](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-lightningcomponentbundle.md) type, that implements the user interface for the external content provider in Salesforce CMS.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the display name of the Lightning web component configuration as it appears in the UI.

### type

- **Type:** DgtAssetMgmtPrvdLghtCpntType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Specifies the type of external content provider Lightning web component that’s being configured. Possible values are:

- DIGITAL_ASSET_MANAGER: Represents a component that provides full management capabilities for external content providers, including browsing, searching, and selecting.
- NONE: Represents an undefined or default provider type. Indicates that no specific provider type is assigned.

## Declarative Metadata Sample Definition

The following is an example of a DgtAssetMgmtPrvdLghtCpnt component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DgtAssetMgmtPrvdLghtCpnt xmlns="http://soap.sforce.com/2006/04/metadata">
    <dgtAssetMgmtProvider>External Content Provider</dgtAssetMgmtProvider>
    <lightningComponentBundle>myLightningComponentBundle</lightningComponentBundle>
    <masterLabel>myComponent</masterLabel>
    <type>DIGITAL_ASSET_MANAGER</type>
</DgtAssetMgmtPrvdLghtCpnt>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>DgtAssetMgmtPrvdLghtCpnt</name>
    </types>
    <version>65.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

