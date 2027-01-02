---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d5c299378b2ded9cc28e39ce16e41b6ed3f0b02d081c89f9c25cbbaf4bc8292
title: AcceptedEventRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-acceptedeventrelation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-acceptedeventrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e18fb158e72e4abf141e3c1b6c01ae34c5627d5110def710c0636e5907c86297
products:
  - Salesforce Platform
---
# AcceptedEventRelation

Represents event participants (invitees or attendees) with the status `Accepted` for a given event.

This object is available in API versions 29.0 and later.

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
- **Description:** Indicates the most recent date and time when the invitee accepted an invitation to the event.

### Response

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates the content of the response field. Label is `Comment`.

### Type

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates whether the invitee is a user, lead or contact, or resource.

## Usage

- **Query invitees who have accepted an invitation to an event**: ```
SELECT eventId, type, response FROM AcceptedEventRelation WHERE eventid='00UTD000000ZH5LA'
```

