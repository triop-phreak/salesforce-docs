---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b1c1cb8c72478e1ad3549a0d3af35e03fbf5f72c08fb33b8b3cb780a0e75a22
title: ApexComponent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-apexcomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexcomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44b444a475c4988a7f7771ecd9a9333a13356c5db0173bd603a3d29697b6a0b8
products:
  - Salesforce Platform
---
# ApexComponent

Represents a definition for a custom component that can be used in a Visualforce page alongside standard components such as `<apex:relatedList>` and `<apex:dataTable>`

Represents a definition for a custom component that can be used in a Visualforce page alongside standard components such as `<apex:relatedList>` and `<apex:dataTable>`. For information, see the [Visualforce Developers Guide](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/).

## Version

Introduced in API version 12.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### ApiVersion

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** The API version for this custom component. Every custom component has an API version specified at creation. If the API version is less than 15.0 and `ApiVersion` is not specified, `ApiVersion` defaults to 15.0.

### ControllerKey

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The identifier for the controller associated with this custom component:

- If the `ControllerType` parameter is set to `Standard` or `StandardSet`, this value is the name of the sObject that defines the controller.
- If the `ControllerType` parameter is set to `Custom`, this value is the name of the Apex class that defines the controller.

### ControllerType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of controller associated with this Visualforce custom component. Possible values include:
- **Possible values:**
  - **Not Specified** — Not Specified
  - **Standard** — Standard
  - **StandardSet** — StandardSet
  - **Custom** — Custom

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Description of the Visualforce custom component.

### Markup

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** The Visualforce markup, HTML, Javascript, and any other Web-enabled code that defines the content of the custom component.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The text used to identify the Visualforce custom component in the Setup area of Salesforce. The Label for this field is **Label**.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Name of this Visualforce custom component.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

## Usage

Use custom components to encapsulate a common design pattern and then reuse that pattern several times in one or more Visualforce pages. All users who can view Visualforce pages can view custom components, but the “Customize Application” permission is required to create or update custom components.

