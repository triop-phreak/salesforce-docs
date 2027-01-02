---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27e3a5031076a782e45795d53d6c0db601ac31095037129cd56ccc37e4a10a0d
title: SkillRequirement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-skillrequirement.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-skillrequirement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff6a4ace724e2bc85f041ced9111fe67becf00953ee1eb2e9b3104f07980d27c
products:
  - Automotive
---

# SkillRequirement

Represents a skill that is required to complete a particular work type. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules

Automotive and Automotive Scheduler must be enabled.

## Fields

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### `RelatedRecordId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The record that the skill is required for. The related record is a work type in Automotive Cloud. This field is a polymorphic relationship field.
-   **Relationship Name**: RelatedRecord
-   **Relationship Type**: Lookup
-   **Refers To**: WorkOrder, WorkOrderLineItem, WorkType

### `SkillId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The skill that is required. This field is a relationship field.
-   **Relationship Name**: Skill
-   **Relationship Type**: Lookup
-   **Refers To**: Skill

### `SkillLevel`

-   **Type**: double
-   **Properties**: Create, Defaulted on create, Filter, Nillable, Sort, Update
-   **Description**: he level of the skill required. Skill levels can range from zero to 99.99.

### `SkillNumber`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An auto-generated number identifying the skill requirement.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [SkillRequirementChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [SkillRequirementFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [SkillRequirementHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

