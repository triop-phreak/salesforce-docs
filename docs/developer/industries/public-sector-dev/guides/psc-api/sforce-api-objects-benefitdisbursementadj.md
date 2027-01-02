---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d181f54a2a1ca5041cb0a6497bc227aab99e387abcf0fc6a509114c54a27b15
title: BenefitDisbursementAdj
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-benefitdisbursementadj.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-benefitdisbursementadj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e295c3817a924e86a7cb5625d680be1c50887b48fd14306041852b92839e276b
products:
  - Public Sector
---

# BenefitDisbursementAdj

Represents the changes of an enrollee's benefit that can be made as monetary or non-monetary with similar units of measure. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdjustmentAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Required. The amount that's adjusted in the benefit disbursement.

### AdjustmentReason

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reason for the adjustment in the disbursement amount.

### BenefitAssignmentAdjustmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The benefit assignment adjustment associated with this disbursement.

    This field is a relationship field.

-   **Relationship Name**: BenefitAssignmentAdjustment
-   **Relationship Type**: Lookup
-   **Refers To**: BenefitAssignmentAdjustment

### BenefitDisbursementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. The benefit disbursement associated with this adjustment.

    This field is a relationship field.

-   **Relationship Name**: BenefitDisbursement
-   **Relationship Type**: Lookup
-   **Refers To**: BenefitDisbursement

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the benefit disbursement adjustment.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [BenefitDisbursementAdjFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [BenefitDisbursementAdjHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [BenefitDisbursementAdjOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [BenefitDisbursementAdjShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

