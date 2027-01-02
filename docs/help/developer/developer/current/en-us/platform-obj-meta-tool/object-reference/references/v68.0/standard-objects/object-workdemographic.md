---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b18c9a8de15865d6535c27032bca29063e3183eeb3be9c16c72eab7f8bc4c45
title: WorkDemographic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-workdemographic.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workdemographic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a099f6679303ffe64f33999decf98f3e14e050bc3661881fe3a00cb0fbbb4f85
products:
  - Salesforce Platform
---
# WorkDemographic

Represents the field values used to specify slices in the workload forecasting and capacity planning.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- The org must have the Workforce Engagement license. To view, create, edit, or delete records, the user must have the Workforce Engagement Analyst permission set.

## Fields

### Channel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The channel value.

### CustomWorkType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Custom dimension value that the user can define other than the channel, region, and skill dimensions.

### GroupIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The group or queue associated to a slice when creating an Omni-based workload.

### JobProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The foreign key to the JobProfile object.

This is a relationship field.
- **Relationship name:** JobProfile
- **Relationship type:** relationship
- **Refers to:** [JobProfile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-jobprofile.html)

### Region

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The region value.

### ServiceChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The foreign key to the ServiceChannel object.

This is a relationship field.
- **Relationship name:** ServiceChannel
- **Relationship type:** relationship
- **Refers to:** [ServiceChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicechannel.html)

### ServiceTerritoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The foreign key to the ServiceTerritory object.

This is a relationship field.
- **Relationship name:** ServiceTerritory
- **Relationship type:** relationship
- **Refers to:** [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html)

### SkillSet

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The skill value.

