---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af1d57440e8c1d5fcae85378b06437e764bdb32e0938a73e3417e2723cf6b95b
title: EmploymentOfferVettingEval
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-employmentoffervettingeval.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-employmentoffervettingeval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e53a33104b4276d5addb816f29ce3ee3279e7e9b62deab48bc3851908c26624
products:
  - Public Sector
---

# EmploymentOfferVettingEval

Represents a junction between an employment offer and a vetting evaluation of the offer recipient.  This object is available in API version 62.0 and later.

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

### EmploymentOfferId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the employment offer associated with the employment offer vetting evaluation.

    This field is a relationship field.

-   **Relationship Name**: EmploymentOffer
-   **Relationship Type**: Master-detail
-   **Refers To**: EmploymentOffer (the master object)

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
-   **Description**: The name of the employment offer vetting evaluation.

### VettingEvaluationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the vetting evaluation associated with the employment offer vetting evaluation.

    This field is a relationship field.

-   **Relationship Name**: VettingEvaluation
-   **Refers To**: VettingEvaluation

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [EmploymentOfferVettingEvalFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [EmploymentOfferVettingEvalHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





