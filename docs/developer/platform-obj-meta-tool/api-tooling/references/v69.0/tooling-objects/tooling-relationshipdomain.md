---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c5a04d535ae5aea39a5ebfa65a8674e7250abf51e24e4ce0b7137bcc1bc17be
title: RelationshipDomain
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-relationshipdomain.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-relationshipdomain.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c91c850de5b33cbd4d474a51717182ec5941cb8e916ed450e3986859f393ca2c
products:
  - Salesforce Platform
---

# RelationshipDomain

Represents the relationship an object has with other objects. RelationshipDomain allows you to write simpler queries. For example, “which objects are the child objects for the object defined in `ParentSobject`” is easier using RelationshipDomain.

## Version

Introduced in API version 34.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`

## Supported REST API Methods

`Query`

## Limitations

SOQL Limitations

SOSL Limitations

## Fields

### ChildSobjectId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the `ChildSobject`.

### DurableId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the field. Always retrieve this value before using it, as the value isn’t guaranteed to stay the same from one release to the next. To simplify queries, use this field.

### FieldId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of `Field`.

### IsCascadeDelete

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If `true`, this object’s parent can’t be deleted until all records for this object are deleted. Corresponds to `Cascade` value for DeleteConstraint in the Metadata API.
- **Default value:** false

### IsDeprecatedAndHidden

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If `true`, this object is unavailable for the current version.
- **Default value:** false

### IsRestrictedDelete

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If `true`, this object can’t be deleted. Corresponds to `Restrict` value for DeleteConstraint in the Metadata API.
- **Default value:** false

### JunctionIdListNames

- **Type:** complexvalue
- **Required:** No
- **Properties:** Nillable
- **Introduced:** API version 37.0
- **Description:** The names of the lists of junction IDs associated with an object. Each ID represents an object that has a relationship with the associated object.

### ParentSobjectId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the `ParentSobject`.

### RelationshipInfoId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of `RelationshipInfo` for this relationship domain.

### RelationshipName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of this relationship.

