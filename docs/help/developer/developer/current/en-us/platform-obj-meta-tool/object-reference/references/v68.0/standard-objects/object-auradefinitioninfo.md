---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b4348382ce854ef730f4c87fee5e13c8a22b7ad125d0d0f454527ddbdfaa93a
title: AuraDefinitionInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-auradefinitioninfo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-auradefinitioninfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55da28708a80b1b30e03dd64d18754c5261a2c7072bab936d5297b698a1027b2
products:
  - Salesforce Platform
---
# AuraDefinitionInfo

For internal use only.

## Version

Introduced in API version 37.0.

## Supported Calls

`describeSObjects()`

## Fields

### AuraDefinitionBundleInfoId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### AuraDefinitionId

- **Type:** string
- **Properties:** Filter, Group, Sort

### DefType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique name of the object in the API. The name:
- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores
In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### Format

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values. In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer. In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### Source

- **Type:** textarea
- **Properties:** Filter, Sort

