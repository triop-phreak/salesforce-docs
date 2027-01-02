---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8ed187c0a1270a2d5c7aceb605308fa0801c5567e30f0c971a64a5376b64888
title: ExternalEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-externalevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef5ae570bcc3469c2b47f379e57ac79eb40e0956b0727618fb3a75858404c8fa
products:
  - Salesforce Platform
---
# ExternalEvent

Holds native iOS or Android calendar event details for the Salesforce Today feature in the Salesforce mobile app.

## Version

Introduced in API version 29.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The Salesforce Today app is available in Salesforce for Android and Salesforce for iOS. It’s not available in the Salesforce desktop site. Access to Today is available only if you grant Calendar permission to the Salesforce mobile app.

## Fields

### ExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the external event.

### Location

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The site where the external event takes place.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the external event’s organizer.

### Notes

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Additional details about the external event.

### Time

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The time the external event is held.

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The title of the external event.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ExternalEventChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

