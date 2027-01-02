---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01de1bdcb8710d86f846320b68bd468c77dd47fbea849e24d82cc9fded9fcd4f
title: UndecidedEventRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-undecidedeventrelation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-undecidedeventrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a76cfe099496b60207041908ccd912ebbf7bcebdb918032a2357db55fae68c4
products:
  - Salesforce Platform
---
# UndecidedEventRelation

Represents event participants (invitees or attendees) with the status `Not Responded` for a given event.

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
- **Description:** This field is always `null`.

### Response

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates the content of the response field. Label is `Comment`.

### Type

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates whether the invitee is a user, lead or contact, or resource.

## Usage

- **Query invitees who have not responded to an invitation to an event**: ```
SELECT eventId, type, response FROM UndecidedEventRelation WHERE eventid='00UTD000000ZH5LA'
```

