---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5494c61db5bc76fbfefa8c5094194b573a36f955f5f75d56925e5314baf99d4
title: GenOpPlanReferenceRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-genopplanreferencerecord.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-genopplanreferencerecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d339374e4d5328cbb3b1f18de5b9a3899a1abc72e4a835b09d6c442bfa5de19
products:
  - Salesforce Platform
---
# GenOpPlanReferenceRecord

Represents a reference record, such as a similar case, associated with a generated operation plan.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available when at least one of these requirements is met:

- Service Planner is enabled for the org.
- Einstein Copilot for Sales: Close Plan is enabled for the org.

## Fields

### DisplayName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** The display name of the similar record only if it is configured in the Custom Retriever. If it isn’t configured, this field is blank.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The autonumber name of the generated operation plan reference record.

### PlanId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the related GenOpPlan. This field is a relationship field. Relationship Name: Plan. Refers To: GenOpPlan.

This field is a relationship field.
- **Relationship name:** Plan
- **Relationship type:** relationship
- **Refers to:** GenOpPlan

### Ranking

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The relevance order of this reference record relative to other references associated with the same plan, with lower numbers indicating higher relevance.

### ReferenceRecord

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The ID or identifier of the record being referenced, such as a similar case, that grounds the content of the generated operation plan.

### Url

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** The URL prefix of the similar record only if it is configured in the custom retriever. If it isn’t configured, this field is blank.

## Usage

Use this object to store and retrieve the reference records, such as similar cases, associated with a generated operation plan. Each GenOpPlanReferenceRecord is linked to its parent plan through PlanId and provides the display label, ranking, and URL used to surface citations for the plan's generated content. The DisplayName and Url fields are populated only when a custom retriever is configured for the reference source. If no custom retriever is set up, these fields remain blank.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- **GenOpPlanReferenceRecordChangeEvent.**: Change events are available for the object.
- **GenOpPlanReferenceRecordFeed.**: Feed tracking is available for the object.
- **GenOpPlanReferenceRecordHistory.**: History is available for tracked fields of the object.
- **GenOpPlanReferenceRecordOwnerSharingRule.**: Sharing rules are available for the object.
- **GenOpPlanReferenceRecordShare.**: Sharing is available for the object.

