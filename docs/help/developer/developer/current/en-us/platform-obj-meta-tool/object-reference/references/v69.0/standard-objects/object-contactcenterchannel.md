---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f065f1076a38e8a0976c34fdab8def6c20d5c105847684d8e27a2e71e1ed433a
title: ContactCenterChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contactcenterchannel.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactcenterchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bba2fc3924725dfb318f7411ea95dce93653895d2c9528557f0e9f89171528c
products:
  - Salesforce Platform
---

# ContactCenterChannel

Represents a junction object that relates a Bring Your Own Channel for Contact Center as a Service (CCaaS) messaging channel to a CallCenter object for Bring Your Own Channel for CCaaS. This object also represents the routing details for a voicemail configuration and routing information for callback requests.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, Salesforce Voice with Amazon Connect, Salesforce Voice with Partner Telephony, Salesforce Voice with Partner Telephony from Amazon Connect, or Bring Your Own Channel for Contact Center as a Service (CCaaS) must be enabled. To access this object, you must be a SysAdmin user or have ViewSetup user permissions.

## Fields

### ChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 60.0
- **Description:** For Bring Your Own Channel for CCaaS, this field represents the unique ID of the Bring Your Own Channel messaging channel (MessagingChannel) that’s associated with the contact center (CallCenterId).

This field is a relationship field.
- **Relationship name:** Channel
- **Relationship type:** relationship
- **Refers to:** [MessagingChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannel.html)

### ContactCenterId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 60.0
- **Description:** This field is a relationship field. For Bring Your Own Channel for CCaaS, this field represents the unique ID of the contact center (CallCenterId) that’s associated with the Bring Your Own Channel messaging channel (MessagingChannel).

This field is a relationship field.
- **Relationship name:** ContactCenter
- **Relationship type:** masterdetail
- **Refers to:** [CallCenter](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-callcenter.html)

### OmniCallbackFallbackQueueId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** If callbacks are configured for the contact center and the contact center uses Omni-Channel Unified Routing, this field represents the unique ID of the fallback queue to use if contact request routing through an Omni-Channel flow fails. Don't change the value in this field. Instead, configure contact request routing in Lightning Experience.

This field is a relationship field.
- **Relationship name:** OmniCallbackFallbackQueue
- **Relationship type:** relationship
- **Refers to:** Queue

### OmniCallbackHandler

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0
- **Description:** If callbacks are configured for the contact center and the contact center uses Omni-Channel Unified Routing, this field represents the unique ID of the flow or queue used to route contact requests. Don't change the value in this field. Instead, configure contact request routing in Lightning Experience.

### VoicemailFallbackQueueId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** If voicemail routing is configured for the contact center, this field represents the unique ID of the fallback queue to use if voicemail routing fails. Don't change the value in this field. Instead, configure voicemail routing in Lightning Experience.

This field is a relationship field.
- **Relationship name:** VoicemailFallbackQueue
- **Relationship type:** relationship
- **Refers to:** Queue

### VoicemailHandler

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 56.0
- **Description:** If voicemail routing is configured for the contact center, this field represents the unique ID of the flow used to route voicemails. Don't change the value in this field. Instead, configure voicemail routing in Lightning Experience.

