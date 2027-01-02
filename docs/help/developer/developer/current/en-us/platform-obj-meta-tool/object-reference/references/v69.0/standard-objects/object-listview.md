---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acd7340d1bad46168011ea6b69e3c0bfb37abe618e02ae9142266f5679c8dddc
title: ListView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-listview.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e34a5d483c3eae4f8967dafd2e63df69b82b8c5ce9f672ed4688181c41e72be1
products:
  - Salesforce Platform
---
# ListView

Represents a list view. A list view shows a set of records for an object, based on specific criteria.

## Version

Introduced in API version 29.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`, `search()`

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique name of the object in the API. The name:
- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores
In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### IsSoqlCompatible

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the List View.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values. In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer. In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### SobjectType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

## Usage

Use this object to retrieve the metadata for a pipeline inspection view.

