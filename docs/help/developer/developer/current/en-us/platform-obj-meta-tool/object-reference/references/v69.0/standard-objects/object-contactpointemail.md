---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbe564f57cf8b2e2b598b04898190ea3153685fc2f5e4f98c1e9f8881bea2ba1
title: ContactPointEmail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contactpointemail.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointemail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e48acbb225d10822dde3a2b991ad6bd585125c0a6b136974c871c105efb6933c
products:
  - Salesforce Platform
---

# ContactPointEmail

Represents a contact’s email, which is associated with an individual or person account.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActiveFromDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date when the contact’s email became active.

### ActiveToDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date when the contact’s email is no longer active.

### BestTimeToContactEndTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The latest time to contact the individual.

### BestTimeToContactStartTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The earliest time to contact the individual.

### BestTimeToContactTimezone

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The timezone applied to the best time to contact the individual.

### EmailAddress

- **Type:** email
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The email address of the contact.

### EmailDomain

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The domain of the contact’s email, which is everything after the @ sign.

### EmailLatestBounceDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when an email failed to reach its recipient.

### EmailLatestBounceReasonText

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The reason why the email didn’t reach its recipient.

### EmailMailBox

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A subset of the contact’s email, which is everything before the @ sign.

### IsPrimary

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether a contact’s email is their primary email (`true`) or not (`false`).
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** Required. The name of the contact point email record.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the contact’s parent. Only an individual or account can be a contact’s parent.

This is a polymorphic relationship field.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Individual](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individual.html)

### PreferenceRank

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 50.0

### UsageType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** Specify the usage type of this email. For instance, whether it’s a work email or a temporary email.
- **Possible values:**
  - **Home** — Home
  - **Temp** — Temp
  - **Work** — Work

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ContactPointConsentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [ContactPointEmailHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ContactPointEmailOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ContactPointEmailShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

