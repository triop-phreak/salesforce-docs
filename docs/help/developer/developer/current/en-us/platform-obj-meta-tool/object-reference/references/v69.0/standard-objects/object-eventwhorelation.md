---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7aae882bb2ecdbf219ce08279653f3e46da1f9c88665ef42441fd1e35ebcca2c
title: EventWhoRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-eventwhorelation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventwhorelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9370842340a910c642ea1d7e3a19c63e32aa1b482b4cae3e3cee54ae6f596979
products:
  - Salesforce Platform
---
# EventWhoRelation

Represents the relationship between an event and a lead or contacts. This derived object is a filtered version of the [EventRelation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventrelation.md) object; that is, IsParent is `true` and IsWhat is `false`. It doesn’t represent relationships to invitees or to accounts, opportunities, or other objects.

EventWhoRelation allows a variable number of relationships: one lead or up to 50 contacts. Available only if you’ve enabled Shared Activities for your organization.

## Version

Introduced in API version 29.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### EventId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates the ID of the event.
- **Relationship name:** Event
- **Relationship type:** relationship
- **Refers to:** [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html)

### RelationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates the ID of the contacts or lead related to the event.
- **Relationship name:** Relation
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### Type

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates whether the person related to the event is a contact or lead.

## Usage

- **Apex example that queries relations to a contact or lead**: ```
List<EventWhoRelation> whoRelations = [SELECT Id, Relation.Name FROM 
EventWhoRelation WHERE EventId = '00UD0000005zijD'];
```

