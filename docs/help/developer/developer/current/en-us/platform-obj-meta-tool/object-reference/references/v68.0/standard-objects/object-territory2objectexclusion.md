---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06ff18007e592fe5d267ca0c3e82f24eaa99bc5357f5d5e3d1663cd0b516139f
title: Territory2ObjectExclusion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-territory2objectexclusion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2objectexclusion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc62b02b8e9fff54cc7552bd2924623e8a7e8e0e2076ea6fddfd17dc5176011c
products:
  - Salesforce Platform
---
# Territory2ObjectExclusion

Represents the objects that aren’t included in territory assignment rule runs, even when they meet assignment rule criteria.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Available if Sales Territories has been enabled.
- Standard and partner users can access this object. If a territory model is in `Active` state, any standard or partner user can view that model, including its territories and assignment rules. For territories in an active model, any standard or partner user can view assigned records and assigned users subject to your org’s sharing settings. Users can’t view territory models in other states (such as `Planning` or `Archived`).

## Fields

### Note

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ObjectId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the Account object to exclude from the territory assignment rule.

This is a polymorphic relationship field.
- **Relationship name:** Object
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), FtestMain

### Territory2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the territory to exclude from the territory model assignment rule.

This is a relationship field.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

