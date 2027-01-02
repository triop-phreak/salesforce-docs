---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef073b281954930b898b64a87090e72192b927047e9e7f3d0cbe5f23744b1c45
title: InvocableActionExtension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects-general/tooling-api-objects-invocableactionextension.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-api-objects-invocableactionextension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1b0d09c43bd8a8199eb8171de3edfd581e3640f8f7ef2cf9682c50cc3d31547
products:
  - Salesforce Platform
---

# InvocableActionExtension

Represents an extension to an invocable action in Salesforce. This object is available in API version 65.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

### DeveloperName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The unique name of the InvocableActionExtension object.The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **Record Type Name**. This field is automatically generated, but you can supply your own value if you create the record using the API.

  **note:** When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance slows down while Salesforce generates one for each record.

### Language

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The language for the package. The picklist values match the [Fully Supported Languages](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&type=5) listed in Salesforce Help.

  If no language is specified, the language defaults to the language of the Dev Hub user who created the package. This field is available in API version 65.0 and later.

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
- **Description**: Label for the InvocableActionExtension. In the UI, this field is InvocableActionExtension.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `NAMESPACE_PREFIX__COMPONENT_NAME` notation.

### ReferenceObjectId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Reference to the Apex Class that contains the Invocable Action being extended by this InvocableActionExtension. Only one InvocableActionExtension can exist for a given Apex Class, making this field a unique value among InvocableActionExtension records in this object.

  This field is a relationship field.

- **Relationship Name**: ReferenceObject
- **Refers To**: ApexClass
