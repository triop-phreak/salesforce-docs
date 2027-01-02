---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4fd7c95654dd116a997295328f3ac16085760466e9d896e06ba5deb952c9b13
title: MedTherapyStmtReviewIssue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-medtherapystmtreviewissue.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-medtherapystmtreviewissue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a910c01365bda55c3c7f5a2ef86f535734674ffe0e4d6f1c823cd3fcd3c756fb
products:
  - Health
---

# MedTherapyStmtReviewIssue

Represents a junction object between the Medication Therapy Statement Review and Clinical Detected Issue objects. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ClinicalDetectedIssueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The clinical detected issue associated with the medication therapy statement review.

    This field is a relationship field.

-   **Relationship Name**: ClinicalDetectedIssue
-   **Relationship Type**: Lookup
-   **Refers To**: ClinicalDetectedIssue

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### MedicationTherapyStmtReviewId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The medication therapy statement review associated with the clinical detected issue.

    This field is a relationship field.

-   **Relationship Name**: MedicationTherapyStmtReview
-   **Relationship Type**: Master-Detail
-   **Refers To**: MedicationTherapyStmtReview

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The system-generated name of the medication therapy statement review issue record.

### SourceSysModifiedDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the record was last modified in its source system.

### SourceSystem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The source system from where the record was brought into Salesforce.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier of the record in its source system.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MedTherapyStmtReviewIssueFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [MedTherapyStmtReviewIssueHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

