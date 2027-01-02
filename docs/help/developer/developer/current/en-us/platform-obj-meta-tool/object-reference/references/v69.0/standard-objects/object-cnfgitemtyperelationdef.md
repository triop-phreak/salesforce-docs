---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7820deeae6418500bba8dbd9ee3f80e1e3038c3f68006f3ebbf2d1549fafef1d
title: CnfgItemTypeRelationDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-cnfgitemtyperelationdef.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cnfgitemtyperelationdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56bac22c936b9d391a08e8851384ba40ff40022fbd2dbaa9bb4ff5de696f297b
products:
  - Salesforce Platform
---

# CnfgItemTypeRelationDef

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

### CnfgMgmtRelationTypeDefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** CnfgMgmtRelationTypeDef
- **Relationship type:** relationship
- **Refers to:** [CnfgMgmtRelationTypeDef](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cnfgmgmtrelationtypedef.html)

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

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The combined language and locale ISO code, which controls the language of the Configuration Item Type Relationship Definition.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for this Configuration Item Type Relationship Definition value. This display value is the internal label that doesn't get translated.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values. In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer. In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### SourceConfigurationItemTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** SourceConfigurationItemType
- **Relationship type:** relationship
- **Refers to:** CnfgItemTypeDef

### TargetConfigurationItemTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** TargetConfigurationItemType
- **Relationship type:** relationship
- **Refers to:** CnfgItemTypeDef

