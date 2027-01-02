---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e50ada7bcb280853051fc4bb6f2ee5e758f28a08c00c25e3e0f9e0361996f95
title: PositionQualification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-positionqualification.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-positionqualification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 462937b79ba0b229df129a25457de749e4cafb581b50d4beea60218fdf622987
products:
  - Public Sector
---

# PositionQualification

Represents a position-based qualification. For example, Communication Skills for a Program and Management Analyst position. This object is available in API version 64.0 and later.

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
-   **Description**: The name of the position qualification.

### PositionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. The position that's related to the position qualification.

    This field is a relationship field.

-   **Relationship Name**: Position
-   **Relationship Type**: Master-detail
-   **Refers To**: Position (the master object)

### QualificationReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. A lookup to the record that confirms the qualification.

    This field is a polymorphic relationship field.

-   **Relationship Name**: QualificationReferenceRecord
-   **Refers To**: Competency, Certification, Examination, Education, Disability
