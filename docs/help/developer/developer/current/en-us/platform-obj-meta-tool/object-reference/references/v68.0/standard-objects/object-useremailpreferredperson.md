---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 980190de72f5201c50741abcba57cde802a54159c8967b5ecd92bccdb799f6b5
title: UserEmailPreferredPerson
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-useremailpreferredperson.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-useremailpreferredperson.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4944ff125d34698187c3bf03be6e048de413cf86352666575d221875e542b9dd
products:
  - Salesforce Platform
---
# UserEmailPreferredPerson

Represents a mapping for a user’s preferred record for an email address when multiple records match an email field.

## Version

Introduced in API version 44.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- As of Summer ‘20 and later, only authenticated internal and external users can access this object.

## Fields

### Email

- **Type:** email
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The unique email the mapping applies to. This field is unique for each user.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Read-only. Auto-generated field.

### PersonRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The recordId of a contact, lead, or user that represents the preferred record for the email address. Use cascade delete for contact and lead, and delete if the personId is a deactivated user record.

This is a polymorphic relationship field.
- **Relationship name:** PersonRecord
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [UserEmailPreferredPersonChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [UserEmailPreferredPersonShare](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-useremailpreferredpersonshare.md)

