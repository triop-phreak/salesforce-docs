---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99e9660ad17a1f9db36a5444d46ac8266c033d361ce20f2c512cac380e9c613f
title: IdentityVerificationProcDtl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/identity-verification/tooling-api-objects-identityverificationprocdtl.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-identityverificationprocdtl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0abd728e95729133222e9d45318a8cca63f27e5c35af31d05615e5e715bbffe2
products:
  - Industry Solutions
---

# IdentityVerificationProcDtl

Used to configure the search function as well as the minimum number of verifiers for the identity verification process. This object is available in API version 54.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ApexClass

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Reserved for future use.

### DataSourceType

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The source type of the data.
- **Possible values**:

  - `External`—Reserved for future use.
  - `Salesforce`

### DeveloperName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. This field is automatically generated, but you can supply your own value if you create the record using the API.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

### DisplayRecordFieldName

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The name of the field that contains information about the record that's shown to the user after identity verification is successful.

  This field is available in API version 58.0 and later.

### FullName

- **Type**: string
- **Properties**: Create, Group, Nillable
- **Description**: The full name of the associated IdentityVerificationProcDtl in Metadata API. The full name can include a namespaceprefix.

  Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### IdentityVerificationProcDefId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: The label of the relevant Identity Verification Process Definition record.

  This field is a relationship field.

- **Relationship Name**: IdentityVerificationProcDef
- **Relationship Type**: Lookup
- **Refers To**: IdentityVerificationProcDef

### IsActive

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the record is active (`true`) or not (`false`).
- **Default value**: `false`

### IsRetryAllowedAfterLimit

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the user can retry the identity verification after reaching the retry limit (`true`) or not (`false`).

### Language

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The languages of the IdentityVerificationProcDtl.
- **Possible values**:

  - `da`—Danish
  - `de`—German
  - `en_US`—English
  - `es`—Spanish
  - `es_MX`—Spanish (Mexico)
  - `fi`—Finnish
  - `fr`—French
  - `it`—Italian
  - `ja`—Japanese
  - `ko`—Korean
  - `nl_NL`—Dutch
  - `no`—Norwegian
  - `pt_BR`—Portuguese (Brazil)
  - `ru`—Russian
  - `sv`—Swedish
  - `th`—Thai
  - `zh_CN`—Chinese (Simplified)
  - `zh_TW`—Chinese (Traditional)

### LinkedIdVerfProcessDetId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Configure multiple levels of identity verification. For example, suppose you have two process detail records, Contact Process Detail and Account Process Detail, and Account Process Detail is linked to the contact process detail record. In this case, the contact process detail record is used for primary verification and the account process detail record is used for secondary verification. Then, if your business requirement is to configure a third-level verification process, create another process detail record and set the value of the `LinkedIdVerfProcessDetId` field in the account process detail record to the third process detail record.

  This field is available in API version 55.0 and later.

  This field is a relationship field.

- **Relationship Name**: LinkedIdVerfProcessDet
- **Relationship Type**: Lookup
- **Refers To**: IdentityVerificationProcDtl

### ManageableState

- **Type**: ManageableState enumerated list
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Indicates the manageable state of the specified component that is contained in a package:

  - `beta`
  - `deleted`
  - `deprecated`
  - `deprecatedEditable`
  - `installed`
  - `installedEditable`
  - `released`
  - `unmanaged`

### MasterLabel

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The label for IdentityVerificationProcDtl.

### Metadata

- **Type**: complexvalue
- **Properties**: Create, Nillable, Update
- **Description**: The IdentityVerificationProcDtl’s metadata.

  Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation. The namespace prefix can have one of the following values:

  - In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
  - In organizations that are not Developer Edition organizations, `NamespacePrefix` is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

### ObjectName

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The name of the object on which the search is performed and data is verified.

### OptionalVerifiersMinVerfCount

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The minimum number of optional verifiers that must be checked.

### RetryLimit

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The maximum number of times a user can retry the identity verification.

### SearchFilter

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Conditions to filter the search results. For example, if you want to perform the search only on Person Account records, enter `isPersonAccount = true`.

  **note:** Use the `AND` operator to enter multiple conditions. The `OR` operator isn’t supported.

### SearchRecordUniqueIdField

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The field storing the unique identifier of records displayed in the search results.

### SearchResultSortBy

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The values that are used to sort the search results.

  For example, if you want to sort the results by policy date, enter `PolicyDate__c Desc`.

### SearchSequenceNumber

- **Type**: int
- **Properties**: Filter, Group, Sort
- **Description**: The sequence in which the search is performed and the search result is displayed. This field is reserved for future use, and the value you enter doesn't affect sequencing.

### SearchType

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The type of search being performed.

  Text-based search enables users to enter search keywords in the search field.

- **Possible values**:

  - `Object-Based`—Reserved for future use.
  - `Text-Based`

## Usage

This object is used to build the verification context for the Verify Customer Identity and the Verify Customer Identity Base flows.
