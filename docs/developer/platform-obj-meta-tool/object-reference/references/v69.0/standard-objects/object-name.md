---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9af074dcca005fa07044573498fb370c0d68ed221581557031d36e7f242b7a4
title: Name
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-name.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-name.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f64cf2b8d1ca35f30454f3162baa884d135d5b7c2ae101e1ce986b9abf798bd
products:
  - Salesforce Platform
---
# Name

Non-queryable object that provides information about foreign key traversals when the foreign key has more than one parent.

This object is used to retrieve information from related records where the related record can be from more than one object type (a polymorphic foreign key). For example, the owner of a case can be either a user or a group (queue). This object allows retrieval of the owner name, whether the owner is a user or a group (queue). You can use a describe call to access the information about parents for an object, or you can use the `who`, `what`, or `owner` fields (depending on the object) in SOQL queries. This object can’t be directly accessed.

## Version

Introduced in API version 8.0.

## Supported Calls

`describeSObjects()`

## Fields

### Alias

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user alias. This field contains a value only if the related record is a user.

### Email

- **Type:** email
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The email address of the user or group (queue).

### FirstName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The first name of the user, contact, or lead.

### InformalName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the related record is an active user (`true`) or not (`false`). This field contains a value only if the related record is a user.
- **Default value:** false

### LastName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The last name of the user, contact, or lead.

### MiddleName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The middle name of the user contact, or lead.

### Name

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the parent of the object queried. If the parent is a user, contact, or lead, the value is a concatenation of the `FirstName`, `MiddleName`, `LastName`, and `Suffix` fields of the related record.

### NameOrAlias

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 39.0

### Phone

- **Type:** phone
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The phone number of the user. This field contains a value only if the related record is a user.

### ProfileId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the user’s Profile. Only populated if the related record is a user.

This field is a relationship field.
- **Relationship name:** Profile
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html)

### Salutation

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort

### Suffix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name suffix of the user, contact, or lead.

### TextName

- **Type:** string

### Title

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The title of the user, for example CFO or CEO.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** A list of the types of sObject that can be an owner of this object. You can use this field to filter on a type of owner, for example, return only the leads owned by a user.

### UserRoleId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user role associated with this object.

This field is a relationship field.
- **Relationship name:** UserRole
- **Relationship type:** relationship
- **Refers to:** [UserRole](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userrole.html)

### Username

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Contains the name that a user enters to log into the API or the user interface. The value for this field is in the form of an email address, and is only populated if the related record is a user.

## Usage

To query on relationships where the parent can be more than one type of object, use `who`, `what`, or `owner` relationship fields.

