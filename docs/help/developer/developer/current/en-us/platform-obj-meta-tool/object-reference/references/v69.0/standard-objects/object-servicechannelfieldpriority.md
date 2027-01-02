---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5c9f138774b31988073b78b1918129ed02af50c71216c286c92e2a9f834c48d
title: ServiceChannelFieldPriority
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-servicechannelfieldpriority.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicechannelfieldpriority.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 693c55382d09437a9708b059072bfc5a1aa04c998efeb968f6af2217c173d602
products:
  - Salesforce Platform
---
# ServiceChannelFieldPriority

Represents a secondary routing priority field-value mapping.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.

## Fields

### Priority

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The priority number assigned to the mapped field value.

### ServiceChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the service channel.
- **Relationship name:** ServiceChannel
- **Relationship type:** masterdetail
- **Refers to:** [ServiceChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicechannel.html)

### Value

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The value of the SecRoutingPriorityField field defined in parent ServiceChannel.

