---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81ce1ed1aa86f22dd2005dcf7d5dccbdf8aa844e1711e1c0cb41d7870479c7f0
title: CommSubscriptionChannelType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-commsubscriptionchanneltype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscriptionchanneltype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c99bac8691107bf50f24cd5da58adceef85bf0228d2715e6b44ff9087939834b
products:
  - Salesforce Platform
---

# CommSubscriptionChannelType

Represents the engagement channel through which you can reach a customer for a communication subscription.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CommunicationSubscriptionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the associated communication subscription record.

This is a relationship field.
- **Relationship name:** CommunicationSubscription
- **Relationship type:** relationship
- **Refers to:** [CommSubscription](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscription.html)

### DataUsePurposeId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Relationship name:** DataUsePurpose
- **Relationship type:** relationship
- **Refers to:** [CommSubscription](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-commsubscription.html)

### EngagementChannelTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the associated engagement channel type record.

This is a relationship field.
- **Relationship name:** EngagementChannelType
- **Relationship type:** relationship
- **Refers to:** [EngagementChannelType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementchanneltype.html)

### MessagingChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Relationship name:** MessagingChannel
- **Relationship type:** relationship
- **Refers to:** [MessagingChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannel.html)

### MessagingChannelUsageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The ID of the associated Messaging channel usage record, which is in turn associated with a messaging channel.

This is a relationship field.
- **Relationship name:** MessagingChannelUsage
- **Relationship type:** relationship
- **Refers to:** [MessagingChannelUsage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannelusage.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Name of the communication subscription channel type record.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CommSubscriptionChannelTypeChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 61.0.

- [CommSubscriptionChannelTypeFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [CommSubscriptionChannelTypeHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [CommSubscriptionChannelTypeOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [CommSubscriptionChannelTypeShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

