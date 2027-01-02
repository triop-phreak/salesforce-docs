---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48a3fbb53d1f07f0aea2524d392ccc03b70afdde29fb9794a8a426aef91f30bb
title: DataWeaveResource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-dataweaveresource.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dataweaveresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cffaf2097ed3b8b615627f9e72b280337370c13e3e4af354d00cab12fdca2529
products:
  - Salesforce Platform
---
# DataWeaveResource

Represents the DataWeaveScriptResource class that is generated for all DataWeave scripts.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 59.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Fields

### ApiVersion

- **Type:** double
- **Properties:** Filter, Sort
- **Description:** The API version of this component.

### BodyLength

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** Size of the DataWeave script (in bytes).

### ContentType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Possible value:
- **Possible values:**
  - **dwl** — dwl

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique name of the object in the API.

### IsGlobal

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 58.0
- **Description:** When set to true, the generated`DataWeaveScriptResource` class is global. The default value is `false`.

### IsProtected

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Not used

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the MasterLabel.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Required. The name of the resource.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that aren’t Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

## Usage

Although the `DataWeaveResource` object supports the create and update field properties, a runtime exception occurs if you try to create, update, or delete using the API. Instead, use the Salesforce Extensions for Visual Studio Code.

