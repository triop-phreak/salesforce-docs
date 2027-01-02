---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c16bf6024450914008eecc717d2ae524f8b95644070d28bd611325073967ffb
title: ExternalEventMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-externaleventmapping.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externaleventmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a80225d5c8bdcb05b291e92b6f7b602d1aacf384f21f82fd7a588b8fcb0881b4
products:
  - Salesforce Platform
---
# ExternalEventMapping

Holds native iOS or Android calendar event details for the Salesforce Today feature in the Salesforce mobile app.

## Version

Introduced in API version 31.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The Salesforce Today app is available in Salesforce for Android and Salesforce for iOS. It’s not available in the Salesforce desktop site. Access to Today is available only if you grant Calendar permission to the Salesforce mobile app.

## Fields

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date the external event ends.

### EventId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the Salesforce event created by the external event.

This field is a relationship field.
- **Relationship name:** Event
- **Relationship type:** relationship
- **Refers to:** [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html)

### ExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The ID of the external event.

### IsRecurring

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the external event is recurring (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the external event’s organizer.

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date the external event begins.

