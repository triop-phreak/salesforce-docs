---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca30b6c7b1b00801382823c971a0eaa29759b7c77c77155ed49a539e81c1899a
title: SkillRequirement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/objects/sforce-api-objects-skillrequirement.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/sforce-api-objects-skillrequirement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aeb26b2cf5a62db2efe804f1cd05244efe88d0c0cd332dcc56b63f7d9d1f6cde
products:
  - Scheduler
---

# SkillRequirement

Represents a skill that is required to complete a particular task in Salesforce Scheduler. Skill requirements can be added to work types Salesforce Scheduler. This object is available in API version 38.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, search(), `update()`, `upsert()`

## Special Access Rules

Salesforce Scheduler must be enabled.

## Usage

Skill requirements help dispatchers assign work to service resources with the proper expertise. You can still assign a service appointment to a service resource that *doesn’t* possess the specified skills, so skill requirements serve more as a suggestion than a rule.

Add skill requirements to work types to save time and keep your processes consistent. When you add a skill requirement to a work type that use that type automatically inherits the skill requirement. For example, if all annual maintenance visits for your Classic Refrigerator product require a Refrigerator Maintenance skill level of at least 50, add that skill requirement to the Annual Maintenance Visit work type. When you create a service appointment for a customer’s annual fridge maintenance, applying that work type adds the skill requirement as well.

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record can only have been referenced (`LastReferencedDate`) and not viewed.

### RelatedRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The record that the skill is required for. The related record can be a work type. This is a polymorphic relationship field.
-   **Relationship Name**: RelatedRecord
-   **Relationship Type**: Lookup
-   **Refers To**: PendingServiceRouting, WorkOrder, WorkOrderLineItem, WorkType

### SkillId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The skill that is required. This is a relationship field.
-   **Relationship Name**: Skill
-   **Relationship Type**: Lookup
-   **Refers To**: Skill

### SkillLevel

-   **Type**: double
-   **Properties**: Create, Defaulted on create, Filter, Nillable, Sort, Update
-   **Description**: The level of the skill required. Skill levels can range from zero to 99.99. Depending on your business needs, you can want the skill level to reflect years of experience, certification levels, or license classes.

### SkillNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An auto-generated number identifying the skill requirement.

## Associated Objects

This object has the following associated objects. Unless noted, they’re available in the same API version as this object.

[ServiceRequirementFeed](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.

[ServiceRequirementHistory](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

