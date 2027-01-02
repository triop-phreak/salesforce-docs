---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f8c1adb6537ef9237dd71f97ea398acced708d1abd60221ced236125bf13dc4
title: MedicationTherapyStmtReview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-medicationtherapystmtreview.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-medicationtherapystmtreview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3160c032b1bc3739fbdf42c912ed29753acc7360506b06ce74214af1bb2c2041
products:
  - Health
---

# MedicationTherapyStmtReview

Represents a junction object between the Medication Therapy Review and Medication Statement objects. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Comment

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Additional information about the medication therapy review related to the medication statement.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### MedicationStatementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The medication statement associated with the medication therapy statement review.

    This field is a relationship field.

-   **Relationship Name**: MedicationStatement
-   **Relationship Type**: Lookup
-   **Refers To**: MedicationStatement

### MedicationTherapyReviewId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The medication therapy review associated with the medication therapy statement review.

    This field is a relationship field.

-   **Relationship Name**: MedicationTherapyReview
-   **Relationship Type**: Master-Detail
-   **Refers To**: MedicationTherapyReview

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the medication therapy statement review.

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

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the medication therapy statement review.
-   **Possible values**:

    -   `Complete`
    -   `Pending`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MedicationTherapyStmtReviewFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [MedicationTherapyStmtReviewHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

