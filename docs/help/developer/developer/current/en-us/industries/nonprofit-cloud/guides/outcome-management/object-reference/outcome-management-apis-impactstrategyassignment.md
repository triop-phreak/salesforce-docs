---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c18fd72c8921f7b0b1d63f8340e2838763be8a06e678ab3daaac845f554992c
title: ImpactStrategyAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/outcome-management/object-reference/outcome-management-apis-impactstrategyassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/outcome-management-apis-impactstrategyassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb8f5cd437e17ffe393852fc2bb4cc740e5fcc4f06680925082d97797e77f176
products:
  - Nonprofit
---

# ImpactStrategyAssignment

Represents the connection between the impact strategy and the outcome or other object related to the impact strategy. This object is available in API version 59.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in products that include the Outcome Management license where Outcome Management is enabled and the Manage Outcomes system permission is assigned to users.

## Fields

### ImpactStrategyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The impact strategy associated with this impact strategy assignment.

  This field is a relationship field.

- **Relationship Name**: ImpactStrategy
- **Relationship Type**: Master-Detail
- **Refers To**: ImpactStrategy

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Date and time when a user last referenced this impact strategy assignment.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Date and time when a user last viewed this impact strategy assignment.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The unique number of the impact strategy assignment.

### OutcomeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The outcome associated with this impact strategy assignment.

  This field is a relationship field.

- **Relationship Name**: Outcome
- **Relationship Type**: Lookup
- **Refers To**: Outcome

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ImpactStrategyAssignmentFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ImpactStrategyAssignmentHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
