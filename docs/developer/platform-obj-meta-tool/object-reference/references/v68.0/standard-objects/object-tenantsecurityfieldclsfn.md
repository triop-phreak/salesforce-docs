---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e6d4b24d08708790b7c60e3a751ddc0c7fd8a755759ea8f102fa85cc55164ea
title: TenantSecurityFieldClsfn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecurityfieldclsfn.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityfieldclsfn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10df1afcda775a5904a6e34a377aa90ef4f373273749349c2ce3c3f38ac3fbbd
products:
  - Salesforce Platform
---
# TenantSecurityFieldClsfn

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ClassifiedBy

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ClassifiedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### ComplianceCategorization

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DataClassification

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DataOwner

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DurableIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### FieldApiName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update

### FieldDataType

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### FieldDescription

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### FieldLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### FieldUsage

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### FillRate

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update

### FilledRecordsCount

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### HelpText

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### LastFillRateDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Security Center Field Classification.

### NamespacePrefix

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values. In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer. In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### ObjectApiName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update

### ObjectLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### PackageName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### SyncDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### TotalRecordsCount

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

