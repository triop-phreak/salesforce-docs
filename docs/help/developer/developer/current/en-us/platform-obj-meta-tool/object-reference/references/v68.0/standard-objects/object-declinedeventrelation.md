---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 143adaff07d26df75f8b12ead629e0cd4f1a8065e191c494a1b0c414569999ee
title: DeclinedEventRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-declinedeventrelation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-declinedeventrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97e0529b21f9b93cf22ff7040ae8ae04bd70f99cc419f38091eb4457c6a22900
products:
  - Salesforce Platform
---
# DeclinedEventRelation

Represents event participants (invitees or attendees) with the status `Declined` for a given event.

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

This is a relationship field.
- **Relationship name:** Event
- **Relationship type:** relationship
- **Refers to:** [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html)

### RelationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates the ID of the invitee.

This is a polymorphic relationship field.
- **Relationship name:** Relation
- **Relationship type:** polymorphic
- **Refers to:** [Calendar](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calendar.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### RespondedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Indicates the most recent date and time when the invitee declined an invitation to the event.

### Response

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates the content of the response field. Label is `Comment`.

### Type

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates whether the invitee is a user, lead or contact, or resource.

## Usage

- **Query invitees who have declined an invitation to an event**: ```
SELECT eventId, type, response FROM DeclinedEventRelation WHERE eventid='00UTD000000ZH5LA'
```

