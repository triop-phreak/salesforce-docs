---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6c68c574486c7cdc8d0c81fd74eccc83645128da838655f21e0d7b6946c62b5
title: EmailMessageRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-emailmessagerelation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessagerelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 046b27b1bcb2f7357ace12d2b10189056c75c4da3368ca2a6ccbe39a2290209c
products:
  - Salesforce Platform
---
# EmailMessageRelation

Represents the relationship between an email and contacts, leads, and users.

## Version

Introduced in API version 37.0.

## Special Access Rules
- EmailMessageRelation is only available for organizations that use Email-to-Case or Enhanced Email, which is automatically enabled for most customers.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DeliveryResponse

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The delivery response from the email recipient.
- **Possible values:**
  - **SoftBounce** — SoftBounce
  - **HardBounce** — HardBounce
  - **OutOfOffice** — OutOfOffice

### EmailMessageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the `EmailMessage` record.

This is a relationship field.
- **Relationship name:** EmailMessage
- **Relationship type:** relationship
- **Refers to:** [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html)

### RelationAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The email address of the sender or recipient.

  **note:** If a record relates an email to an existing contact, lead, or user record in Salesforce, the value of `RelationAddress` is the current value of the email address. If the value is not set, it is auto-populated from `RelationId`.

### RelationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The `RecordId` of the sender or recipient.

This is a polymorphic relationship field.
- **Relationship name:** Relation
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

  **note:** If a record relates an email to an email address that’s not associated with an existing contact, lead, or user record in Salesforce, the value of `RelationId` is null.

### RelationObjectType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API name of the object type of the `RecordId` in the `RelationId` field. It can be a contact, lead, or user.

### RelationType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The type of relationship the contact, lead, or user has with the email message. Possible values include:

- `ToAddress`
- `CcAddress`
- `BccAddress`
- `FromAddress`
- `OtherAddress`

For an Experience Cloud site user who is not the sender of the email, no `BccAddress` relations are returned.

## Usage

EmailMessageRelation allows an email to be related to contacts, leads, and users.

