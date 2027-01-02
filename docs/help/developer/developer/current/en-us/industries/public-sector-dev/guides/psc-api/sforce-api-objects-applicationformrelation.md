---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52b12d2cdc258191f30b837391dc8efa8cabdb1c7f7defdec8a3f44deadd1e8c
title: ApplicationFormRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-applicationformrelation.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-applicationformrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff8ac0ee27ed568537d2d876a793e3a78c8cce7910922759afc8770740825ded
products:
  - Public Sector
---



# ApplicationFormRelation

Represents the relationship between an application and the context in which it’s held. For example, a application form related to recruitment requisition. This object is available in API version 62.0 and later.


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

### ApplicationFormId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of application form associated with the application form relation.

    This field is a relationship field.

-   **Relationship Name**: ApplicationForm
-   **Relationship Type**: Master-detail
-   **Refers To**: ApplicationForm (the master object)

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
-   **Description**: The name of the application form relation.

### ReferenceObjectName

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The API name of the object that the referenced record belongs to, such as JobPosition or RecruitmentRequisition. This field identifies the object type of the record in ReferenceRecordId.

### ReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the reference record associated with the application form relation.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ReferenceRecord
-   **Refers To**: JobPosition, RecruitmentRequisition

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [ApplicationFormRelationFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ApplicationFormRelationHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





