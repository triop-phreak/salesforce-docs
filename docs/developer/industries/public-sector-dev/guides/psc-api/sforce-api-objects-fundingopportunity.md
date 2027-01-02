---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8d3917812fbbad0a84950a249a00e47fb729c398e40b471e8a37b4a9e7f5b5c
title: FundingOpportunity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-fundingopportunity.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-fundingopportunity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34be9445b8cf6067965b49e23270fc0b1f6f6658d1b740067870334df5ee6859
products:
  - Public Sector
---

# FundingOpportunity

The pool of money available for distribution for a specific purpose. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Funding Awards system permission is assigned to users.

## Fields

### ActionPlanTemplateId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The action plan template that represents the application sections for this funding opportunity.
-   **Relationship Name**: ActionPlanTemplate
-   **Refers To**: ActionPlanTemplate

### ApplicationInstructions

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The instructions on how to apply for the funding opportunity.

### ApplicationTimelineId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The application timeline associated with the opportunity that describes the milestones in the application process.

    This field is a relationship field.

-   **Relationship Name**: ApplicationTimeline
-   **Relationship Type**: Lookup
-   **Refers To**: ApplicationTimeline

### BudgetTemplateId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The budget that's used as a template by the applicants when they apply for the funding opportunity.

    This field is a relationship field.

-   **Relationship Name**: BudgetTemplate
-   **Relationship Type**: Lookup
-   **Refers To**: Budget

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description about the opportunity in terms of the minimum award requirements and expected outcome.

### EndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the acceptance of funding opportunity applications ended.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### MaximumFundingAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The maximum fund amount that's awarded.

### MinimumFundingAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The minimum fund amount that's awarded.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the funding opportunity.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner who owns the record.s

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ParentFundingOpportunityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The associated parent funding opportunity.

    This field is available from API version 59.0 and later.

    This field is a relationship field.

-   **Relationship Name**: ParentFundingOpportunity
-   **Relationship Type**: Lookup
-   **Refers To**: FundingOpportunity

### ProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The program associated with the funding opportunity.

    This field is available from API version 58.0 and later.

    This field is a relationship field.

-   **Relationship Name**: Program
-   **Relationship Type**: Lookup
-   **Refers To**: Program

### StartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the acceptance of funding opportunity applications started.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the funding opportunity.
-   **Possible values**:

    -   `Active`
    -   `Cancelled`
    -   `Completed`
    -   `Planned`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [FundingOpportunityFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [FundingOpportunityHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [FundingOpportunityOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [FundingOpportunityShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

    - : Sharing is available for the object.

