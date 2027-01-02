---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c46155913f0b857535ccfa13ad952b4fde8fb903c8f17a4f8e5c51896145e85
title: IdentityVerificationProcFld
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/tooling-api-objects-identityverificationprocfld.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/tooling-api-objects-identityverificationprocfld.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7697d1580e5eb7b88d6fb1ab62a84f44a495f25ad34f67b3a78df94275b95b2
products:
  - Health
---

# IdentityVerificationProcFld

Used to configure the questions or criteria for verifying the identity of a caller. This object is available in API version 54.0 and later.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### DataSourceType

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: Specifies whether source of data for identity verification is external or within Salesforce.
- **Possible values**:

  - `External`
  - `Salesforce`

### DeveloperName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **Record Type Name**. This field is automatically generated, but you can supply your own value if you create the record using the API.

{% include "../../../shared/partials/resource-set-unique-developername.md" %}

### FieldName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The label of the field that contains the verification data based on the selected field type.

### FieldType

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: Specifies the type of the field that contains the verification data.
- **Possible values**:

  - `additionalResultField`—Additional Result Field
  - `optionalVerifier`—Optional Verifier
  - `requiredVerifier`—Required Verifier
  - `resultField`—Result Field
  - `searchField`—Search Field
  - `searchFilter`—Search Filter

### FieldValueFormula

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Stores the formula that's applied to the field value.

  **note:** This field isn’t supported as of API version 54.0

### FullName

- **Type**: string
- **Properties**: Create, Group, Nillable
- **Description**: The full name of the associated IdentityVerificationProcFld type in Metadata API. The full name can include a namespace prefix.

  Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### IdentityVerificationProcDtlId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: The label of the relevant Identity Verification Process Detail record.

  This field is a relationship field.

- **Relationship Name**: IdentityVerificationProcDtl
- **Relationship Type**: Lookup
- **Refers To**: IdentityVerificationProcDtl

### IsActive

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the record is active.
- **Default value**: `false`

### Language

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The language of the IdentityVerificationProcFld.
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

### ManageableState

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Indicates the manageable state of the specified component that is contained in a package.
- **Possible values**:

  - `beta`—Managed-Beta
  - `deleted`—Managed-Proposed-Deleted
  - `deprecated`—Managed-Proposed-Deprecated
  - `deprecatedEditable`—SecondGen-Installed-Deprecated
  - `installed`—Managed-Installed
  - `installedEditable`—SecondGen-Installed-Editable
  - `released`—Managed-Released
  - `unmanaged`—Unmanaged

### MasterLabel

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Label that identifies the IdentityVerificationProcFld throughout the Salesforce user interface.

### Metadata

- **Type**: complexvalue
- **Properties**: Create, Nillable, Update
- **Description**: The IdentityVerificationProcFld’s metadata.

  Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

  The namespace prefix can have one of the following values.

  - In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
  - In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### SequenceNumber

- **Type**: int
- **Properties**: Filter, Group, Sort
- **Description**: The sequence number of the field.
