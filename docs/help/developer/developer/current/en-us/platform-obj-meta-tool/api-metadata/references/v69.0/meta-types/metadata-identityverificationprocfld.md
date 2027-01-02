---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4adb9867f385bcffdf85d13edaa958a2a9f96a9fc6bf6e4389bc886b674f0e1d
title: IdentityVerificationProcFld
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-identityverificationprocfld.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-identityverificationprocfld.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 687016f31da8c38160a272239c5ccf23cc104f2f6eac062dce42cd74c4b78c25
products:
  - Salesforce Platform
---

# IdentityVerificationProcFld

Represents the search and verification fields used in identity verification.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

IdentityVerificationProcFld components have the suffix `.IdentityVerificationProcFld` and are stored in the `IdentityVerificationProcFlds` folder.

## Version

Introduced in API version 54.0.

## Special Access Rules

The Health Cloud permission set license is required to use this metadata type.

## Fields

### customFieldLabel

- **Type:** string
- **Required:** No
- **Description:** The custom label for the field that contains the verification data. Translation of custom field labels isn't supported in API version 54.0.

### dataSourceType

- **Type:** IdentityVerificationProcFldDataSourceType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** The unique developer name of this component. Used as an API reference and must follow Salesforce identifier rules.

### fieldDataType

- **Type:** IdentityVerificationProcFldFieldDataType (enumeration of type string)
- **Required:** No
- **Description:** The type of data stored in an external data source field.

### fieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### fieldType

- **Type:** IdentityVerificationProcFldFieldType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

### fieldValueFormula

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the record is active (`true`) or not (`false`).

### isManualInput

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the user can manually enter the identity verification details (`true`) or not (`false`).

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### sequenceNumber

- **Type:** int
- **Required:** Yes
- **Description:** Required.

## Declarative Metadata Sample Definition

The following is an example of an IdentityVerificationProcFld component.

```
<?xml version="1.0" encoding="UTF-8"?>
<IdentityVerificationProcFld xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <customFieldLabel>field1</customFieldLabel>
    <dataSourceType>External</dataSourceType>
    <fieldName>sasa</fieldName>
    <fieldType>requiredVerifier</fieldType>
     <fullName>field1</fullName>

    <isActive>false</isActive>
    <masterLabel>field1</masterLabel>
    <sequenceNumber>1</sequenceNumber>
</IdentityVerificationProcFld>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>IdentityVerificationProcFld</name>
    </types>
    <version>54.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

