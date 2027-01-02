---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63cedc64f57b933d00fd362d33b1d55309833822bc462caa49e3f2d0c03ca6b4
title: MsgChannelAvailability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-msgchannelavailability.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-msgchannelavailability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf95ad0e93675ab2c031ca277f5fbec8722d8cedf285bf2783d8570d92c77f57
products:
  - Salesforce Platform
---
# MsgChannelAvailability

Represents the availability of a Messaging channel for a specific country.

**note:** This object is available for Einstein Conversation Insights customers whose data is stored natively on the Salesforce Platform. If you turned on Einstein Conversation Insights for the first time starting in Spring ’26, this object is available to query and access using Salesforce tools. For existing ECI customers, data migration and access to related Salesforce Platform objects is scheduled to begin in Summer ’26.

## Version

Introduced in API version 63.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### CountryCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The ISO country code for which the Messaging channel is available. There are 81 possible values for this field.

### MessagingChannelId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the Messaging channel associated with this availability.

This field is a relationship field.
- **Relationship name:** MessagingChannel
- **Relationship type:** masterdetail
- **Refers to:** [MessagingChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannel.html)

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of availability. Valid value is:
- **Possible values:**
  - **Country** — Country

