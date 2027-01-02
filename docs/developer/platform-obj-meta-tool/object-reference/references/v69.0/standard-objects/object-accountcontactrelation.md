---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9e10e24d8f11b242a851197136fa2e3535270e8fcb8b841163215a5f60a7f39
title: AccountContactRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-accountcontactrelation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountcontactrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13cfb7aa8a06451c416e47921d61b703167ad95a63f2d30e41e8e6598ab790b8
products:
  - Salesforce Platform
---

# AccountContactRelation

Represents a relationship between a contact and one or more accounts.

This object is available in API version 37.0. The AccountContactRelation object supports person accounts. That means that a person account can be either a related contact on a business account or a related account on a contact. A person account can also be related to another person account as either a related contact or related account.

## Version

Introduced in API version 33.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the account that is related to the contact. Field can't be modified when updating existing account-contact relationship records.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the contact that is related to the account. Field can't be modified when updating existing account-contact relationship records.
- **Relationship name:** Contact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 34.0
- **Description:** The date a relationship between a contact and account ended. Use with the `Start Date` to keep a history of the relationship.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 34.0
- **Description:** Indicates whether relationship is active (`true`) or not (`false`).
- **Default value:** false

### IsDirect

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the account associated with the contact is the contact's primary account (`true`) or not (`false`).
- **Default value:** false

### IsPrimaryMember

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 56.0
- **Default value:** false

### Roles

- **Type:** multipicklist
- **Properties:** Create, Filter, Nillable, Update
- **Description:** The contact’s participating role in the account. Values are `Business User`, `Decision Maker`, `Economic Buyer`, `Economic Decision Maker`, `Evaluator`, `Executive Sponsor`, `Influencer`, `Technical Buyer`, and `Other`.

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 34.0
- **Description:** The date a relationship between a contact and account began. Use with the `End Date` to keep a history of the relationship.

## Usage

Use this object to associate a single contact record to multiple account records so you can easily track the relationships between the people and businesses they work with.

When you insert a non-private contact in your org that associates a contact to multiple accounts, an AccountContactRelation is created and its validation rules, database insertion, and triggers are executed immediately after the contact is saved to the database. When you change a contact's primary account, an AccountContactRelation may be created or edited, and the AccountContactRelation validation rules, database changes, and triggers are executed immediately after the contact is saved to the database. See [Order of Execution](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_order_of_execution.htm).

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AccountContactRelationChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 59.0.

