---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53ef4804bfb259853048400e1350a4b2ec65609e9743b645d5b871472e1cd11d
title: ScorecardAssociation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-scorecardassociation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-scorecardassociation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7de023d8c6d481a5b7ed8586874d05411b33f607756589c8695f031cccabc026
products:
  - Salesforce Platform
---
# ScorecardAssociation

Represents a connection between a specific scorecard and the associated account, channel program, or channel program level.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Scorecard Association.

### ScorecardId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 42.0
- **Description:** The ID of the scorecard that the association is related to. Several metrics can be tied to a single scorecard.

This is a relationship field.
- **Relationship name:** Scorecard
- **Relationship type:** masterdetail
- **Refers to:** [Scorecard](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-scorecard.html)

### TargetEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 42.0
- **Description:** The associated object that a specific scorecard is associated with.

This is a polymorphic relationship field.
- **Relationship name:** TargetEntity
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [ChannelProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-channelprogram.html), [ChannelProgramLevel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-channelprogramlevel.html)

