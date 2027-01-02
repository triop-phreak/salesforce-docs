---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee23bb9a8ac1710247bdbb558e3e29352a14c45354bd115bf2b552cb749ff963
title: IdentityVerificationProcDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/tooling-api-objects-identityverificationprocdef.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/tooling-api-objects-identityverificationprocdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fa6a48dc922b701cda557e9eeb5f0fd700e4298c3df5e6fc0c2099ae58f659c
products:
  - Health
---

# IdentityVerificationProcDef

Represents the definition of the identity verification process. This object is available in API version 54.0 and later.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### DeveloperName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **Record Type Name**. This field is automatically generated, but you can supply your own value if you create the record using the API.

{% include "../../../shared/partials/resource-set-unique-developername.md" %}

### FullName

- **Type**: string
- **Properties**: Create, Group, Nillable
- **Description**: The full name of the associated IdentityVerificationProcDef type in Metadata API. The full name can include a namespace prefix.

  Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### Language

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The language of IdentityVerificationProcDef.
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
- **Description**: ndicates the manageable state of the specified component that is contained in a package:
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
- **Description**: Label that identifies the IdentityVerificationProcDef throughout the Salesforce user interface.

### Metadata

- **Type**: complexvalue
- **Properties**: Create, Nillable, Update
- **Description**: The IdentityVerificationProcDef’s metadata.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

  - In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
  - In organizations that are not Developer Edition organizations, NamespacePrefix is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

### SearchLayoutType

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The display layout of the search component

  **note:** As of API version 54.0, Tab isn't supported.

- **Possible values**:

  - `Stack`
  - `Tab`
