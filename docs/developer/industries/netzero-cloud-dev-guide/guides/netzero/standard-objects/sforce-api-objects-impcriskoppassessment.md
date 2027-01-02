---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6e50ac26663c43c642471abe81e31066db9174eb4dfb6330b2fc4d4495726e3
title: ImpcRiskOppAssessment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-impcriskoppassessment.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-impcriskoppassessment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6ba136d333d515c5457640c52c48da8c922a872d327264fb511db92bf24655d
products:
  - Net Zero
---

# ImpcRiskOppAssessment

Represents an assessment of ESG-related impacts, risks, and opportunities for an organization.  This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the impact risk opportunity assessment.

### DisclosureReportingPeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The disclosure reporting period record associated with the impact risk opportunity assessment. This field is a relationship field.
-   **Relationship Name**: DisclosureReportingPeriod
-   **Refers To**: DisclsReportingPeriod

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the impact risk opportunity assessment.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the impact risk opportunity assessment.
-   **Possible values**:

    -   `Cancelled`
    -   `Completed`
    -   `In Progress`
    -   `New`

## Usage

Reserved for future usage information.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [ImpcRiskOppAssessmentFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ImpcRiskOppAssessmentHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [ImpcRiskOppAssessmentShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

