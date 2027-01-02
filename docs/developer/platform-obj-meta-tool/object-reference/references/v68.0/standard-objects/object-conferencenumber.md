---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffb65ff84a9c9ab0769403bb5471769f800daa37ef1eb928bd2816a1d8bd89fe
title: ConferenceNumber
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-conferencenumber.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conferencenumber.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6213bcd0fb0d00047782f936764685ffab897d266b340d708d35498abe5f0b3e
products:
  - Salesforce Platform
---
# ConferenceNumber

Holds the telephone number for an external event shown in the Salesforce Today feature in the Salesforce mobile app.

## Version

Introduced in API version 29.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The Salesforce Today app is available in Salesforce for Android and Salesforce for iOS. It’s not available in the Salesforce desktop site. Access to Today is available only if you grant Calendar permission to the Salesforce mobile app.

## Fields

### AccessCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Specifies the access code to enter in order to validate identity and join the call.

### ExternalEventId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the external event associated with the conference number.

This field is a relationship field.
- **Relationship name:** ExternalEvent
- **Relationship type:** relationship
- **Refers to:** [ExternalEvent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalevent.html)

### Label

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the conference number.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the conference call’s organizer.

### Number

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The phone number used to connect to the conference call.

### Vendor

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The vendor or company associated with the conference number.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ConferenceNumberChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

