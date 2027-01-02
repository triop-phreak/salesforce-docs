---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4cdc4fe09d9e667f2ee7749191bbc3138869f92995043eadbacb66f2e639840d
title: IdentityVerificationProcDtl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-identityverificationprocdtl.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-identityverificationprocdtl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04d952dbb1b88e3e4680bebd451a057baa068ca868bcdcdb5684ddea0e3abcd7
products:
  - Salesforce Platform
---
# IdentityVerificationProcDtl

Represents the search functionality configuration and the minimum number of optional verifiers for identity verification.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

IdentityVerificationProcDtl components have the suffix `.IdentityVerificationProcDtl` and are stored in the `IdentityVerificationProcDtls` folder.

## Version

Introduced in API version 54.0.

## Special Access Rules

The Health Cloud permission set license is required to use this metadata type.

## Fields

### apexClass

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

### dataSourceType

- **Type:** IdentityVerificationDataSourceType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** The unique developer name of this component. Used as an API reference and must follow Salesforce identifier rules.

### displayRecordFieldName

- **Type:** string
- **Required:** No

### identityVerificationProcFlds

- **Type:** [IdentityVerificationProcFld[]](./metadata-identityverificationprocfld.md)
- **Required:** No
- **Description:** A list of Identity Verification Process Field elements.

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the record is active (`true`) or not (`false`).

### isRetryAllowedAfterLimit

- **Type:** boolean
- **Required:** No

### linkedIdVerfProcessDet

- **Type:** string
- **Required:** No

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### objectName

- **Type:** string
- **Required:** No
- **Description:** The name of the object on which the search is performed and data is verified.

### optionalVerifiersMinVerfCount

- **Type:** int
- **Required:** No
- **Description:** The minimum number of optional verifiers that must be checked.

### retryLimit

- **Type:** int
- **Required:** No

### searchFilter

- **Type:** string
- **Required:** No
- **Description:** Conditions on which to filter the search results.

### searchRecordUniqueIdField

- **Type:** string
- **Required:** No
- **Description:** The field that stores the unique identifier of the records that are displayed in the search results.

### searchResultSortBy

- **Type:** string
- **Required:** No
- **Description:** The values that are used to sort the search results.

### searchSequenceNumber

- **Type:** int
- **Required:** Yes
- **Description:** Required.

### searchType

- **Type:** IdentityVerificationSearchType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

## Declarative Metadata Sample Definition

The following is an example of an identityVerificationProcDtl component.

```
<?xml version="1.0" encoding="UTF-8"?>
<IdentityVerificationProcDtl xmlns="http://soap.sforce.com/2006/04/metadata">
    <dataSourceType>Salesforce</dataSourceType>
    <isActive>true</isActive>    <developerName>Sample93AccountSearch</developerName>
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
    <masterLabel>detail1</masterLabel>
     <fullName>detail1</fullName>
    <objectName>Account</objectName>
    <optionalVerifiersMinVerfCount>11</optionalVerifiersMinVerfCount>
    <searchFilter>asd</searchFilter>
    <searchRecordUniqueIdField>Id</searchRecordUniqueIdField>
    <searchResultSortBy>asd</searchResultSortBy>
    <searchSequenceNumber>1</searchSequenceNumber>
    <searchType>Text-Based</searchType>
</IdentityVerificationProcDtl>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>IdentityVerificationProcDtl</name>
    </types>
    <version>54.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

