---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 824c375a84ea5a0139cbea3bbaace29455386ac49958ec8c9d683b2035d77d37
title: RecruitmentPostingCntntSect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-recruitmentpostingcntntsect.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-recruitmentpostingcntntsect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1eaec48af0c3e5ab0ca3e5c521e239049915360153ea3794d4cb6a3e24747b7e
products:
  - Public Sector
---



# RecruitmentPostingCntntSect

Represents a junction between a recruitment posting and a recruitment content section. This object is available in API version 62.0 and later.


**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.


## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available if Talent Recruitment Management is enabled in your org. To access the object, you need one of these permission sets.

|User Type|Permission Set|
|---------|--------------|
|Internal Users|Talent Recruitment Management Specialist Access|
|Salesforce Platform Users|Talent Recruitment Management Hiring Manager Access<br/> OR<br/> Talent Recruitment Management Employee Access|
|Customer and Partner Community Users|Talent Recruitment Management Applicant Access|

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the recruitment posting content section.

### RecruitmentContentSectionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the recruitment content section associated with the recruitment posting content section.

    This field is a relationship field.

-   **Relationship Name**: RecruitmentContentSection
-   **Refers To**: RecruitmentContentSection

### RecruitmentPostingId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the recruitment posting associated with the recruitment posting content section.

    This field is a relationship field.

-   **Relationship Name**: RecruitmentPosting
-   **Relationship Type**: Master-detail
-   **Refers To**: RecruitmentPosting (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [RecruitmentPostingCntntSectFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [RecruitmentPostingCntntSectHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





