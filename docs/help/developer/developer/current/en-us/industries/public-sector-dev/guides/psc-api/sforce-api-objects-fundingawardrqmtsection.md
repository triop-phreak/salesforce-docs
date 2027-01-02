---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8e885214d96d856b0faa1322bc4ab5a82f5d1dda63fe8d4cb79ef43b70925c2
title: FundingAwardRqmtSection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-fundingawardrqmtsection.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-fundingawardrqmtsection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 765661bec00dd6e67a0e37d51b607978019daa674fcf32262cb5de01d799d229
products:
  - Public Sector
---



# FundingAwardRqmtSection

Represents a part of a funding award requirement to be completed or reviewed. This object is available in API version 62.0 and later.


**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.


## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Funding Awards system permission is assigned to users.

## Fields

### ApplicationStageDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The application stage definition associated with the funding award requirement section.

    This field is a relationship field.

-   **Relationship Name**: ApplicationStageDefinition
-   **Relationship Type**: Lookup
-   **Refers To**: ApplicationStageDefinition

### AssignedUserId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user assigned to complete the funding award requirement section.

    This field is a relationship field.

-   **Relationship Name**: AssignedUser
-   **Relationship Type**: Lookup
-   **Refers To**: User

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the funding award requirement section.

### DisplayOrder

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The order in which the funding award requirement section shows on the form.

### DueDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the funding award requirement section is due.

### EndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the funding award requirement section ends.

### FundingAwardRequirementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent funding award requirement associated with the funding award requirement section.

    This field is a relationship field.

-   **Relationship Name**: FundingAwardRequirement
-   **Relationship Type**: Master-detail
-   **Refers To**: FundingAwardRequirement (the master object)

### IsAssignedToMe

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the requirement section is assigned to the logged in user (true) or not (false). This field can be used to filter the sections assigned to the user.

    This field is a calculated field.

-   **Default value**: `false`

### IsRequired

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the funding award requirement section is required (true) or not (false).
-   **Default value**: `false`

### IsSubmitted

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the funding award requirement section has been submitted (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the funding award requirement section

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this object.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### StartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the funding award requirement section starts.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the funding award requirement section.
-   **Possible values**:

    -   `Canceled`
    -   `Completed`
    -   `In Progress`
    -   `Not Started`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [FundingAwardRqmtSectionHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [FundingAwardRequirementFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [FundingAwardRqmtSectionOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [FundingAwardRqmtSectionShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

    - : Sharing is available for the object.

