---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d87544b1fecfce33829e3b8c7f1afc1bcc40bab1da34dbd9b64d8b5df4eddf92
title: CnfgMgmtRelationTypeDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-cnfgmgmtrelationtypedef.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cnfgmgmtrelationtypedef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d221d75ae2ae19c6e177a38c16bf020c004ca7b4b588ead60fa967a98e23ebd0
products:
  - Salesforce Platform
---

# CnfgMgmtRelationTypeDef

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `retrieve()`, `update()`, `upsert()`

## Fields

### CnfgMgmtDataBndlId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** CnfgMgmtDataBndl
- **Relationship type:** relationship
- **Refers to:** CnfgMgmtDataBndl

### ColorCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. The name:
- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores
In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### DirectRelationshipName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### InverseRelationshipName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### IsCustom

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### IsInternal

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The combined language and locale ISO code, which controls the language of the Configuration Management Relationship Type Definition.

### LineStrokeSpecification

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for this Configuration Management Relationship Type Definition value. This display value is the internal label that doesn't get translated.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values. In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer. In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### UsageStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

