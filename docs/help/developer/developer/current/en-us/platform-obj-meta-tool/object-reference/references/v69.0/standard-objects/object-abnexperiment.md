---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b54265fe8f4f34caa00f5a03d4b18385fb3d2df4d2b85969cdf02aaba6753e2c
title: AbnExperiment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-abnexperiment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-abnexperiment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b034ece7c0b4d81550ba14c0429078b27fd34b5498b457fefdd61e5292ec0c0
products:
  - Salesforce Platform
---

# AbnExperiment

Represents an A/B/n experiment that's used with Marketing Cloud Next content, Experience Cloud websites, and platform automations.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### AbnExperimentDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** AbnExperimentDef
- **Relationship type:** relationship
- **Refers to:** AbnExperimentDef

### ChanceToWinThreshold

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 64.0

### DataSpaceId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Unique identifier that refers to the data space where an experiment's resources originate. Required.

This field is a relationship field.
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Text description of the experiment. Optional.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** System or user-generated API name for the experiment. Required.

### IsRemote

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 65.0
- **Default value:** false

### LastAnalyzed

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 64.0
- **Description:** Time and date of last analysis.

### MaximumDurationInMinutes

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0

### MinimumDurationInMinutes

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0

### MinimumRequiredParticipants

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Text label that identifies the experiment. Required.

### PersonalizationSchemaEnum

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Picklist value that indicates the type of personalization schema, which is related to where a personalization decision is created.
- **Possible values:**
  - **DecisionDefined** — DecisionDefined
  - **ExperienceVariation** — ExperienceVariation
  - **FlowPath** — FlowPath

### PersonalizationSchemaId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier that refers to the schema that’s related to the experiment.

This field is a relationship field.
- **Relationship name:** PersonalizationSchema
- **Relationship type:** relationship
- **Refers to:** [PersonalizationSchema](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationschema.html)

### PrimaryMetricId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** Unique identifier that refers to engagement signal metrics, which are used to measure an experiment.

This field is a polymorphic relationship field.
- **Relationship name:** PrimaryMetric
- **Relationship type:** polymorphic
- **Refers to:** [EngagementSignalMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignalmetric.html), [EngagementSignalCmpndMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignalcmpndmetric.html)

### ProfileDataGraphId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier that refers to the profile data graph that’s used.

This field is a relationship field.
- **Relationship name:** ProfileDataGraph
- **Relationship type:** relationship
- **Refers to:** DataGraph

### ScheduleFrequencyInMinutes

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0
- **Description:** Number of minutes that defines when personalized content can be made available.

### Source

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates where the experiment was created.
- **Possible values:**
  - **BlockBuilder** — BlockBuilder — CMS content editors
  - **ExperienceBuilder** — ExperienceBuilder — Experience Site Builder
  - **FlowBuilder** — FlowBuilder
  - **PersonalizationApp** — PersonalizationApp

### SourceRecordId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** Unique identifier that refers to the specific record that contains the experiment.

This field is a polymorphic relationship field.
- **Relationship name:** SourceRecord
- **Relationship type:** polymorphic
- **Refers to:** [FlowRecordElement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecordelement.html), [ManagedContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontent.html)

### StartedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp that indicates when the experiment began or is scheduled to begin.

### State

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Picklist value that indicates the current state of the experiment.

The default value is `Created`.
- **Possible values:**
  - **Archived** — Archived
  - **Created** — Created (default)
  - **Started** — Started
  - **Stopped** — Stopped
- **Default value:** Created

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Picklist value that indicates the current status of the experiment while an action is being performed.

The default value is `Processing`.
- **Possible values:**
  - **Active** — Active
  - **CreateError** — CreateError
  - **DeleteError** — DeleteError
  - **Deleting** — Deleting
  - **EditError** — EditError
  - **Processing** — Processing (default)
- **Default value:** Processing

### StoppedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp that indicates when the experiment ended or is scheduled to end.

### WinnerSelectionMode

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 64.0
- **Description:** The default value is `Manual`.
- **Possible values:**
  - **Automatic** — Automatic
  - **Manual** — Manual (default)
- **Default value:** Manual

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AbnExperimentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [AbnExperimentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [AbnExperimentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [AbnExperimentOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AbnExperimentShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

