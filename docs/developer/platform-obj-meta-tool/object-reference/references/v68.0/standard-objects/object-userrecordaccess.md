---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0314207fdead5380d12d9a2eb17ddd995228a3cf2f04bbce6cfa15c2a037ac79
title: UserRecordAccess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-userrecordaccess.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userrecordaccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 402a52ea5063b346244a6170b2c495a69d23f351356acb9c4bac435d7a789d80
products:
  - Salesforce Platform
---
# UserRecordAccess

Represents a user’s access to a set of records.

## Version

Introduced in API version 24.0.

This object is read only and is available in API version 24.0 and later. This object doesn’t consider whether a user’s access is blocked by a restriction rule.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### HasAllAccess

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether a user can share the record.
- **Default value:** false

### HasDeleteAccess

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether a user has delete access to the record (`true`) or not (`false`).
- **Default value:** false

### HasEditAccess

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether a user has edit access to the record (`true`) or not (`false`).
- **Default value:** false

### HasReadAccess

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether a user has read access to the record (`true`) or not (`false`).
- **Default value:** false

### HasTransferAccess

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether a user has transfer access to the record (`true`) or not (`false`).
- **Default value:** false

### MaxAccessLevel

- **Type:** picklist
- **Properties:** Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates a user’s maximum level of access to a record.
- **Possible values:**
  - **None** — None
  - **Read** — Read
  - **Edit** — Edit
  - **Delete** — Delete
  - **Transfer** — Transfer
  - **All** — All

### RecordId

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** ID of the record.

### UserId

- **Type:** reference
- **Properties:** Filter, Group
- **Description:** ID of the user.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

Use this object to query a user’s access to records. You can only query records of objects listed on the Sharing Settings Setup page. You can’t create, delete, or update any records using this object.

**note:** UserRecordAccess doesn’t consider whether a user’s access is blocked due to a [restriction rule](https://developer.salesforce.com/docs/atlas.en-us.restriction_rules.meta/restriction_rules/restriction_rules_about.htm). If a user’s access is blocked even though query results state that they should have access, check to see if a restriction rule on the object prevents the user’s access.

Up to 200 record IDs can be queried. You can include an `ORDER BY` clause for any field that is being selected in the query.

The following sample query returns the records, whether the queried user has read and transfer access to each record, and the user’s maximum access level to each record.

```
SELECT RecordId, HasReadAccess, HasTransferAccess, MaxAccessLevel
     FROM UserRecordAccess
     WHERE UserId = [single ID]
     AND RecordId = [single ID]      //or Record IN [list of IDs]
```

The following query returns the records to which a queried user has read access.

```
SELECT RecordId
     FROM UserRecordAccess
     WHERE UserId = [single ID]
     AND RecordId = [single ID]      //or Record IN [list of IDs]
     AND HasReadAccess = true
```

Using API version 30.0 and later, UserRecordAccess is a foreign key on the records. You can’t filter by or provide the `UserId` or `RecordId` fields when using this object as a lookup or foreign key. The previous sample queries can be run as:

```
SELECT Id, Name, UserRecordAccess.HasReadAccess, UserRecordAccess.HasTransferAccess, UserRecordAccess.MaxAccessLevel 
      FROM Account
```

```
SELECT Id, Name, UserRecordAccess.HasReadAccess 
      FROM Account
```

SOQL restrictions:

- When the running user is querying a user's access to a set of records, records that the running user doesn’t have read access to are filtered out of the results.
- When filtering by `UserId` and `RecordId` only, you must use `SELECT RecordId` and optionally one or more of the access level fields:`HasReadAccess`, `HasEditAccess`, `HasDeleteAccess`, `HasTransferAccess`, and `HasAllAccess`. You can include `MaxAccessLevel`.
- When filtering by `UserId`, `RecordId`, and an access level field, you must use `SELECT RecordId` only.

