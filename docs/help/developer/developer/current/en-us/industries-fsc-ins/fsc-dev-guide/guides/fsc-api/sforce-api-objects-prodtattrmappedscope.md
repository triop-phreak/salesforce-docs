---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e84b21de36ef87611bccb718a36efb3e4b8bc17e7dcd7eb1425a94463b18168
title: ProdtAttrMappedScope
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-prodtattrmappedscope.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-prodtattrmappedscope.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b1c32af8f60d5c711b58cd07020e3fd4e282969149317dc8c1ec6ac47fa3d7e
products:
  - Financial Services
---

# ProdtAttrMappedScope

Represents a junction between the product attribute scope and the product classification attribute. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssocProdtAttrId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The product classification attribute or product attribute definition that's associated with the product attribute mapped scope.

### IsSubcoverage

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the product attribute is associated with the subcoverage level.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### ParentMappedScopeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The product attribute mapped scope that's associated with the product attribute to define the parent child relationship.

### ProdtAttrScopeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The product attribute scope that's associated with the product attribute.

### BenefitName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Benefit name that's associated with the product attribute mapped scope as a subcoverage.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProdtAttrMappedScopeHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [ProdtAttrMappedScopeShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
