---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36fe05a6bb0d1ca97acbead1d8e7c5725c88f2be25f1a85cb6d228ff3daf1874
title: ContractContactRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contractcontactrole.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contractcontactrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 192335bf8fa69651509482ecab22ffb46db9075315c0cc5d1f913c165d90c4b6
products:
  - Salesforce Platform
---

# ContractContactRole

Represents the role that a Contact plays on a Contract.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the Contact associated with this Contract.

This is a relationship field.
- **Relationship name:** Contact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### ContractId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the Contract.

This is a relationship field.
- **Relationship name:** Contract
- **Relationship type:** relationship
- **Refers to:** [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html)

### IsPrimary

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Specifies whether this Contact plays the primary role on this Contract (`true`) or not (`false`). Each contract has one primary contact role. Default is `false`. Labels is **Primary**.
- **Default value:** false

### Role

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Name of the role played by the Contact on this Contract, such as Decision Maker, Approver, Buyer, and so on. Must be unique—there can't be multiple records in which the `ContractId`, `ContactId`, and `Role` values are identical. Different contacts can play the same role on the same contract. A contact can play different roles on the same contract.

