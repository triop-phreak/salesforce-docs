---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e9f28de7684d5a9f95c3bab24b6d389b94a435233b3cedee62e6f7957669241
title: AccountContactRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-accountcontactrole.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountcontactrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ab79d9dfbafd6db40bdc32c5878ecd67da8ac4bd69bee13ef911e130e7f459d
products:
  - Salesforce Platform
---

# AccountContactRole

Represents the role that a Contact plays on an Account.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Customer Portal users can't access this object.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the Account.

This is a relationship field.
- **Relationship name:** Account
- **Relationship type:** masterdetail
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. ID of the Contact associated with this account.

This is a relationship field.
- **Relationship name:** Contact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### IsPrimary

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Specifies whether the Contact plays the primary role on the Account (`true`) or not (`false`). Note that each account has only one primary contact role. Label is **Primary**. Default value is `false`.
- **Default value:** false

### Role

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Name of the role played by the Contact on this Account, such as Decision Maker, Approver, Buyer, and so on. Must be unique—there can't be multiple records in which the `AccountId`, `ContactId`, and `Role` values are identical. Different contacts can play the same role on the same account. A contact can play different roles on the same account.

## Usage

Use this object to define the role that a Contact plays on a given Account within the context of a specific Opportunity.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AccountContactRoleChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 44.0.

