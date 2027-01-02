---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e48ca4c3b6615e23e8fe06f0dfaeb75c98bf9a381c4d3825567883dffa1b015
title: DocProcDefinitionVer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-docprocdefinitionver.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-docprocdefinitionver.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bd56933a0e15d4404f374a8a1f9e6b4f09379ed713095e0b137c25712058733
products:
  - Salesforce Platform
---
# DocProcDefinitionVer

Represents an immutable version of an Intelligent Document Processing (IDP) definition (DocProcDefinition). Multiple versions of the same definition can be active at the same time. A version is identified by its parent definition and VersionNumber.

## Version

Introduced in API version 68.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- This object is available only if your org has one of these:

- The `FlowDocumentProcessing` platform license
- The `FlowDocumentProcessingAddOn` add-on license

## Fields

### DocProcDefinitionId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The parent document processing definition that owns this version.

This field is a relationship field.

### ExternalServiceRegistrationId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The External Service Registration that backs this definition version.

This field is a relationship field.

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

### Metadata

- **Type:** stringplusclob
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A map of custom key-value pairs serialized as JSON.

### MlModelName

- **Type:** text
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The IDP model identifier used for this version. Maps to an LLM Gateway model through the supported-models mapping.

### SchemaDefinition

- **Type:** stringplusclob
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The schema definition in JSON format.

### Status

- **Type:** staticenum
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The lifecycle status of the version: draft, active, or inactive.

### VersionNumber

- **Type:** integer
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The version number, unique within a definition.

