---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a66201341236aae27daaa96cc3831543d2649517544c7048b3864f6de9704861
title: CallCoachingMediaProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-callcoachingmediaprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-callcoachingmediaprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e36603897e7fcfd989cfb90c984544d6e927a0d148e1c3141523a51ccae8c636
products:
  - Salesforce Platform
---

# CallCoachingMediaProvider

Represents the media provider for call recordings.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ConversationVendorInfoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Relationship name:** ConversationVendorInfo
- **Relationship type:** relationship
- **Refers to:** [ConversationVendorInfo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationvendorinfo.html)

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Whether the connection with the provider is active or not.

### ProviderDescription

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the media provider.

### ProviderName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort
- **Description:** The name of the media provider.

