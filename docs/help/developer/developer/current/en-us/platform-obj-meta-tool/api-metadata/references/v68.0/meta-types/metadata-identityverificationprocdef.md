---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63da585c23986172f8a8c61fb101c9b36418fea066307c2c4751494468feaa9a
title: IdentityVerificationProcDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-identityverificationprocdef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-identityverificationprocdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 738ea160d1a7003c83a10a11d49031927e8799494ef8dc50949fe4a267944e46
products:
  - Salesforce Platform
---
# IdentityVerificationProcDef

Represents the definition of the identity verification process.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

IdentityVerificationProcDef components have the suffix `.IdentityVerificationProcDef` and are stored in the `IdentityVerificationProcDefs` folder.

## Version

Introduced in API version 54.0.

## Special Access Rules

The Health Cloud permission set license is required to use this metadata type.

## Fields

### identityVerificationProcDtls

- **Type:** [IdentityVerificationProcDtl[]](./metadata-identityverificationprocdtl.md)
- **Required:** No
- **Description:** A list of Identity Verification Process Detail elements.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The label of the Identity Verification Process Definition record.

### searchLayoutType

- **Type:** IdentityVerificationSearchLayoutType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

## Declarative Metadata Sample Definition

This is an example of an IdentityVerificationProcDef component.

```
<?xml version="1.0" encoding="UTF-8"?>
<IdentityVerificationProcDef xmlns="http://soap.sforce.com/2006/04/metadata">
   <identityVerificationProcDtls>
      <fullName>Sample93AccountSearch</fullName>
      <dataSourceType>Salesforce</dataSourceType>
      <developerName>Sample93AccountSearch</developerName>
      <identityVerificationProcFlds>
         <fullName>Sample93AccountName</fullName>
         <dataSourceType>Salesforce</dataSourceType>
         <developerName>Sample93AccountName</developerName>
         <fieldName>Name</fieldName>
         <fieldType>requiredVerifier</fieldType>
         <isActive>false</isActive>
         <masterLabel>Sample93 Account Name</masterLabel>
         <fieldValueFormula>abcd</fieldValueFormula>
         <customFieldLabel>Name</customFieldLabel>
         <sequenceNumber>1</sequenceNumber>
         <isManualInput>false</isManualInput>
      </identityVerificationProcFlds>
      <identityVerificationProcFlds>
         <fullName>Sample93Phone</fullName>
         <dataSourceType>Salesforce</dataSourceType>
         <developerName>Sample93Phone</developerName>
         <fieldName>phone</fieldName>
         <fieldType>optionalVerifier</fieldType>
         <isActive>false</isActive>
         <masterLabel>Sample93 Phone</masterLabel>
         <sequenceNumber>93</sequenceNumber>
         <isManualInput>false</isManualInput>
      </identityVerificationProcFlds>
      <identityVerificationProcFlds>
         <fullName>Sample93PostalCode</fullName>
         <dataSourceType>Salesforce</dataSourceType>
         <developerName>Sample93PostalCode</developerName>
         <fieldName>BillingPostalCode</fieldName>
         <fieldType>optionalVerifier</fieldType>
         <isActive>true</isActive>
         <masterLabel>Sample93 Postal Code</masterLabel>
         <sequenceNumber>4</sequenceNumber>
         <isManualInput>false</isManualInput>
      </identityVerificationProcFlds>
      <identityVerificationProcFlds>
         <fullName>Sample93Account</fullName>
         <dataSourceType>Salesforce</dataSourceType>
         <developerName>Sample93Account</developerName>
         <fieldName>Name</fieldName>
         <fieldType>resultField</fieldType>
         <isActive>false</isActive>
         <masterLabel>Sample93 Account</masterLabel>
         <sequenceNumber>1</sequenceNumber>
         <isManualInput>false</isManualInput>
      </identityVerificationProcFlds>
      <isActive>true</isActive>
      <masterLabel>Sample93 Account Search</masterLabel>
      <objectName>Account</objectName>
      <searchRecordUniqueIdField>Id</searchRecordUniqueIdField>
      <searchSequenceNumber>1</searchSequenceNumber>
      <searchType>Text-Based</searchType>
      <searchResultSortBy>Name</searchResultSortBy>
      <optionalVerifiersMinVerfCount>1</optionalVerifiersMinVerfCount>
      <isRetryAllowedAfterLimit>false</isRetryAllowedAfterLimit>
      <retryLimit>5</retryLimit>
      <searchFilter></searchFilter>
      <displayRecordFieldName>LastModifiedById</displayRecordFieldName>
   </identityVerificationProcDtls>
   <masterLabel>Sample93 Verification Flow</masterLabel>
   <searchLayoutType>Tab</searchLayoutType>
</IdentityVerificationProcDef>
```

This is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>IdentityVerificationProcDef</name>
    </types>
    <version>54.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

