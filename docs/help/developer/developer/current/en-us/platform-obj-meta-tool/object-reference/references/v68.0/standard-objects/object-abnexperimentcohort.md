---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02c667fd8352ecf3489a422095c1419e48a942583bb9fed2c1fe982659eb7a79
title: AbnExperimentCohort
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-abnexperimentcohort.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-abnexperimentcohort.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f93b64ff6cf565b6162a0c0d195a7655a1b07d493b95e3453db96eda476b28a
products:
  - Salesforce Platform
---
# AbnExperimentCohort

Represents the specified audience that's participating in an A/B/n experiment.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### AbnExperimentCohortDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** AbnExperimentCohortDef
- **Relationship type:** relationship
- **Refers to:** AbnExperimentCohortDef

### AbnExperimentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Unique identifier that refers to a related experiment.

This field is a relationship field.
- **Relationship name:** AbnExperiment
- **Relationship type:** masterdetail
- **Refers to:** [AbnExperiment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-abnexperiment.html)

### AllocationWeight

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Percentage of an audience to experience the selected part of the experiment.

### DataSpaceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier that refers to the data space where an experiment cohort's resources originate. Required.

This field is a relationship field.
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Text description of the experiment.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** System or user-generated API name for the experiment. Required.

### IsControl

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Whether the cohort is used as the control group that performance is checked against.

The default value is `false`.
- **Default value:** false

### IsFallThrough

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 64.0
- **Description:** Indicates whether this cohort captures users who don't meet the criteria for other cohorts in the experiment. When `true`, this cohort serves as the fallback option. When `false`, users must explicitly qualify for this cohort. The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Text label that identifies the experiment cohort. Required.

### PersonalizerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier that refers to the personalizer that’s related to the experiment cohort.

This field is a relationship field.
- **Relationship name:** Personalizer
- **Relationship type:** relationship
- **Refers to:** [PersonalizationRecommender](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationrecommender.html)

## Usage

Use this object to describe experiment cohorts or to change allocation weights.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AbnExperimentCohortChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [AbnExperimentCohortFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [AbnExperimentCohortHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [AbnExperimentCohortOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AbnExperimentCohortShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

