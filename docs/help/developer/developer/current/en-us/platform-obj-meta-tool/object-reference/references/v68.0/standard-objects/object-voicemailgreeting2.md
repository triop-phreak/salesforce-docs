---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95030d6e3bb02a4ba895ae7153fa718b980670f29876f1a6f3f9e8cb9ffa9cf4
title: VoiceMailGreeting2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-voicemailgreeting2.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicemailgreeting2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdcf3402c71e03292578403665f7dae44d906158c9d704b055d3f3c5921e673a
products:
  - Salesforce Platform
---
# VoiceMailGreeting2

Represents information about a voicemail message that reps can drop during outbound customer calls, or set to play when they're unable to take calls from customers.

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Duration

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update

### GreetingUrl

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The URL of the audio file for the voicemail message.

### Language

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The combined language and locale ISO code, which controls the language of the Voice Mail Greeting.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the voicemail message.

### ReferenceGreetingResourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Description:** ID of the content document that contains the voicemail message.

This is a relationship field.
- **Relationship name:** ReferenceGreetingResource
- **Relationship type:** relationship
- **Refers to:** [ContentDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocument.html)

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of voicemail message.
- **Possible values:**
  - **Greeting** — Greeting
  - **VoicemailDrop** — VoicemailDrop

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [VoiceMailGreeting2OwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [VoiceMailGreeting2Share](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

