---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc67ea38b5f7b4c64ce3f8d04cc1508d607832594be3b1c5ff2180745c95d540
title: CaseContactRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-casecontactrole.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-casecontactrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9b221af1f66d2a41ac5aa91135ef15cbd38b4dbf93fdce1dd317503cafe9dbd
products:
  - Salesforce Platform
---
# CaseContactRole

Represents the role that a given Contact plays on a Case.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### CasesId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the cases associated with this contact.

This is a relationship field.
- **Relationship name:** Cases
- **Relationship type:** relationship
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. ID of the contact.

This is a relationship field.
- **Relationship name:** Contact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### Role

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Name of the role played by the contact on this case, such as Technical Contact, Business Contact, Decision Maker, and so on. Must be unique—there can't be multiple records in which the `CaseId`, `ContactId` , and `Role` values are identical. Different contacts can play the same role on the same case. A contact can play different roles on the same case.

## Usage

Use this object to define the role that a given Case plays on a given Contact. For example, you can use this object to be able to see all contacts who are associated to a case, or, given a contact, be able to query all cases that they are associated with, even if they are not the primary contact on the case.

