---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17cf5effd447ed7d965dea661e2983b5aa4275902c16eace5c5f845eb5432146
title: VendorCallCenterStatusMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-vendorcallcenterstatusmap.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-vendorcallcenterstatusmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4300e765bcc3fcad99cd62a5c198ce28785c472a7d5419aef57951dfa013e87a
products:
  - Salesforce Platform
---
# VendorCallCenterStatusMap

Stores a mapping between a call center vendor agent status and a Salesforce presence status for an associated call center.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, Omni-Channel and Salesforce Voice must be enabled.

## Fields

### CallCenterId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Reference to a call center.

This is a relationship field.
- **Relationship name:** CallCenter
- **Relationship type:** relationship
- **Refers to:** [CallCenter](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-callcenter.html)

### ExternalStatus

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Status value to set for the call center vendor agent.

### ServicePresenceStatusId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Reference to a presence status that can be assigned to a service channel.

This is a relationship field.
- **Relationship name:** ServicePresenceStatus
- **Relationship type:** relationship
- **Refers to:** [ServicePresenceStatus](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicepresencestatus.html)

