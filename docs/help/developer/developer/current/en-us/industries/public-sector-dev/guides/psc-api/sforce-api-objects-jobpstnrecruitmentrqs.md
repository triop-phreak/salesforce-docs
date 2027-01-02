---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aabcc9b2ade02a23796a00b29236c8d626a4868609b5fb628867793cef912408
title: JobPstnRecruitmentRqs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-jobpstnrecruitmentrqs.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-jobpstnrecruitmentrqs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd90de0fcb01c613b64543f888c4267d7ea23d2cdc56db50362a721faceddc70
products:
  - Public Sector
---

# JobPstnRecruitmentRqs

Represents a junction between a job position and a recruitment requisition. This object is available in API version 62.0 and later.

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

### EffectiveFromDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the job position recruitment requisition is effective.

### EffectiveToDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the job position recruitment requisition is no longer effective.

### JobPositionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the job position associated with the job position recruitment requisition.

    This field is a relationship field.

-   **Relationship Name**: JobPosition
-   **Relationship Type**: Master-detail
-   **Refers To**: JobPosition (the master object)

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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the job position recruitment requisition.

### RecruitmentRequisitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the recruitment requisition associated with the job position recruitment requisition.

    This field is a relationship field.

-   **Relationship Name**: RecruitmentRequisition
-   **Refers To**: RecruitmentRequisition

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [JobPstnRecruitmentRqsFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [JobPstnRecruitmentRqsHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





