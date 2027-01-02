---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae8220d761289bae4c47fb40f248f45507cdb8be86e239b1ae898bfc4d4b241c
title: SchedulingAdherenceSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-schedulingadherencesummary.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-schedulingadherencesummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8d33222dc1cd42b7dfc02676e3545a359cdcd33c217cf19a99c7d7ba69a2da6
products:
  - Salesforce Platform
---
# SchedulingAdherenceSummary

Represents daily shift adherence data for a service resource in a service territory and job profile on a specific date.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The org requires a Workforce Engagement license, and both Workforce Engagement and Omni-Channel must be enabled. The user requires the Workforce Engagement Planner or Workforce Engagement Admin permission set.

## Fields

### AdherencePercentage

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Percentage of time that the agent was present during the scheduled shift time.

This is a calculated field.

### ConformancePercentage

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Percentage of time when the agent was present versus the duration of scheduled shifts. The time that the agent is present can extend beyond the scheduled shift.

This is a calculated field.

### Date

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Date for which the adherence data is calculated.

### JobProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the job profile.

This is a relationship field.
- **Relationship name:** JobProfile
- **Relationship type:** relationship
- **Refers to:** [JobProfile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-jobprofile.html)

### JobProfileName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the job profile.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A number that identifies this summary record.

### ServiceResourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the service resource.

This is a relationship field.
- **Relationship name:** ServiceResource
- **Relationship type:** relationship
- **Refers to:** [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html)

### ServiceResourceName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the service resource.

### ServiceTerritoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the service territory.

This is a relationship field.
- **Relationship name:** ServiceTerritory
- **Relationship type:** relationship
- **Refers to:** [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html)

### ServiceTerritoryName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the service territory.

### ShrinkagePercentage

- **Type:** double
- **Properties:** Filter, Nillable, Sort

### TotalAdherenceMinutes

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Total minutes that the agent was present during a shift.
- **Default value:** 0

### TotalInteractionMinutes

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Total minutes that the agent was actively receiving work.
- **Default value:** 0

### TotalPlannedAdherenceMinutes

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** 0

### TotalPlannedShrinkageMinutes

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** 0

### TotalPresenceMinutes

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Total minutes of agent presence time.

This is a calculated field.

### TotalScheduledMinutes

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Total minutes of scheduled shift time for the agent.

### TotalShrinkageMinutes

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Total minutes that the agent was present but not receiving work, such as break times.
- **Default value:** 0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SchedulingAdherenceSummaryOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [SchedulingAdherenceSummaryShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

