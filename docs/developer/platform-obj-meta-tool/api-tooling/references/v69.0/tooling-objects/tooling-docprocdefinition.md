---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9afff67159e799c4ba5c1d63d11416727628d96778e191e02ec159c1a3b18b3b
title: DocProcDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-docprocdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-docprocdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36c6f393ff10995547704fcd28c2243018b3b53a2b99a540045032b60931a03b
products:
  - Salesforce Platform
---
# DocProcDefinition

Represents an Intelligent Document Processing (IDP) definition, which holds the identity and type of the definition. The versioned processing payload is stored on the child DocProcDefinitionVer object.

## Version

Introduced in API version 68.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- This object is available only if your org has one of these:

- The `FlowDocumentProcessing` platform license
- The `FlowDocumentProcessingAddOn` add-on license

## Fields

### Description

- **Type:** stringplusclob
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The description of the document processing definition.

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique name of the document processing definition in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### Language

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The language of the DocProcDefinition.

### LastUsedVersionNumber

- **Type:** integer
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The highest version number ever allocated for this definition. Used to allocate the next version number.

### ManageableState

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package.
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label for the document processing definition.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation.
The namespace prefix can have one of the following values:
- In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition organization of the package developer.
- In organizations that are not Developer Edition organizations, NamespacePrefix is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

### Type

- **Type:** staticenum
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The definition type: data extraction or classification.

