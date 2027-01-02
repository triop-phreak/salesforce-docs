---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5dfbf9b308f0c93429cf7022fc0126c24075a2b6c8395e1f58d381cb351dd3b
title: VoiceLocalPresenceNumber
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-voicelocalpresencenumber.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicelocalpresencenumber.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05893d08d929f32f85dd6b09351d0dc477090a1d13b4e025b886357df92e203b
products:
  - Salesforce Platform
---
# VoiceLocalPresenceNumber

Represents a phone number with the same area code as the person who’s being called.

## Supported Calls

`query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### CountryCode

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The country code of the phone number.

### LastUsedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date the phone number was last used.

### PhoneNumber

- **Type:** phone
- **Properties:** Filter, Group, Sort
- **Description:** The local presence phone number.

### Prefix

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The area code of the phone number.

