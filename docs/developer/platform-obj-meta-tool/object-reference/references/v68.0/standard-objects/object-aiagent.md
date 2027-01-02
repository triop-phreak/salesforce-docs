---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 200e253167ff5c3cb0786f99490cf8dbee7eb5ac1de02bf840ba0c1bfff54826
title: AiAgent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-aiagent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiagent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4927e9600ce605da139c010203da95d50623c4e4254b2e4a782a240f56e8fedf
products:
  - Salesforce Platform
---
# AiAgent

## Version

Introduced in API version 65.0.

## Supported Calls

`delete()`, `describeSObjects()`, `retrieve()`

## Fields

### AgentType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 67.0

### Capabilities

- **Type:** textarea
- **Properties:** Nillable

### Definition

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### Description

- **Type:** textarea
- **Properties:** Nillable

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

### ExternalName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The combined language and locale ISO code, which controls the language of the AI Agent.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The label for this AI Agent value. This display value is the internal label that doesn't get translated.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values. In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer. In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### Provider

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### Skills

- **Type:** textarea
- **Properties:** Nillable

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### Url

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort

