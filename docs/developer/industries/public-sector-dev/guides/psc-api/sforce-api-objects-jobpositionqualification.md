---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c72251031664a869eecd883ac19da59ee0387237b56a3bd3646e124e2751884
title: JobPositionQualification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-jobpositionqualification.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-jobpositionqualification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd1866b60eb3dace82790ea7e68856c473effe0a9dc7eb6a9266b03fb6b16a45
products:
  - Public Sector
---

# JobPositionQualification

Represents qualification required for a specific job position. For example, Data Visualization for a Program and Management Analyst position. This object is available in API version 64.0 and later.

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

### JobPositionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The job position that's related to the job position qualification.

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
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the job position qualification.

### QualificationReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: A lookup to the record that confirms the qualification.

    This field is a polymorphic relationship field.

-   **Relationship Name**: QualificationReferenceRecord
-   **Refers To**: Competency, Examination
