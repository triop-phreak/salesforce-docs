---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a6ca7f224ea9e5839b7dbf859af2eef55883024f068ffd256cd13d8b39b5a09
title: CommSubscriptionTiming
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-commsubscriptiontiming.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscriptiontiming.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd3d27ccb4feb910fa201058e7d17df0b0d62da9997400589a548da510466f28
products:
  - Salesforce Platform
---

# CommSubscriptionTiming

Represents a customer's timing preferences for receiving a communication subscription.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CommSubscriptionConsentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the associated communication subscription consent record.

This is a relationship field.
- **Relationship name:** CommSubscriptionConsent
- **Relationship type:** masterdetail
- **Refers to:** [CommSubscriptionConsent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscriptionconsent.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Required. Name of the communication subscription timing record.

### Offset

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### PreferredTimeEnd

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update

### PreferredTimeStart

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update

### PreferredTimeZone

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### Unit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The unit of time for the communication timing
- **Possible values:**
  - **Day** — Day
  - **DayOfWeek** — DayOfWeek
  - **Hour** — Hour
  - **Month** — Month
  - **Week** — Week

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CommSubscriptionTimingChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [CommSubscriptionTimingFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [CommSubscriptionTimingHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

