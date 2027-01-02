---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75e70c01b96c4e11e9e258ebf8f43063527e2dfa5635660256e75700fb9053ae
title: EngagementChannelTypeChangeEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-engagementchanneltypechangeevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementchanneltypechangeevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81f56067df14ffb0af51ad5c59fa58708a2e4510d20c81d2889ae5b30bbe1d45
products:
  - Salesforce Platform
---
# EngagementChannelTypeChangeEvent

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `retrieve()`

## Fields

### ChangeEventHeader

- **Type:** complexvalue

### ChannelTypeCode

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Introduced:** API version 68.0

### ContactPointType

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist

### Delivery

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create
- **Introduced:** API version 56.0

### Name

- **Type:** string
- **Properties:** Nillable
- **Description:** The name of the EngagementChannelTypeChangeEvent.

### ReplayId

- **Type:** string
- **Properties:** Nillable

### UnifiedSchedulingUsageType

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Introduced:** API version 66.0

### UsageType

- **Type:** multipicklist
- **Properties:** Nillable
- **Introduced:** API version 56.0

