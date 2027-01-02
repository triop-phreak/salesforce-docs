---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9fbb564552d6b8e8a18b8a64006babcc134e55678834d0b9fd6b599aef21fc0
title: BenefitDisbursement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-benefitdisbursement.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-benefitdisbursement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b681cdcb747df7bdc31940039125e0ec35028eccf9c204c95cf0c62876949da
products:
  - Public Sector
---

# BenefitDisbursement

Represents the allocation of an enrollee's benefit that can be made as monetary or non-monetary with different frequencies. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available if Program and Benefit Management or Benefit Disbursement is enabled in your org.

## Fields

### ActualCompletionDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Required. The date when the benefit disbursement was completed.

### AdjustmentAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total amount that's adjusted in the benefit disbursement.

### ApprovalStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the disbursement status of the benefit.

### BenefitAssignmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. The benefit assignment that's associated with the disbursement.

    This field is a relationship field.

-   **Relationship Name**: BenefitAssignment
-   **Relationship Type**: Lookup
-   **Refers To**: BenefitAssignment

### BenefitCategory

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The category of the benefit that's allocated to the enrollee or the recipient.
-   **Possible values**:

    -   `Goods`
    -   `Monetary`
    -   `Services`

### BenefitSessionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The benefit session that's associated with the benefit disbursement. This field is accessible if you enabled Data Protection and Privacy in Setup.

    This field is a relationship field.

    Available in API version 58.0 and later.

-   **Relationship Name**: BenefitSession
-   **Relationship Type**: Lookup
-   **Refers To**: BenefitSession

### CodeSetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The code set associated with the benefit disbursement record. This field is accessible if you enabled Data Protection and Privacy in Setup.

    This field is a relationship field.

    This field is available if Provider Management is enabled in your org.

    Available in API version 66.0 and later.

-   **Relationship Name**: CodeSet
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSetBundle

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A description about the benefit that is disbursed. This field is accessible if you enabled Data Protection and Privacy in Setup.

### DisbursedQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The quantity of the benefit that's disbursed. This field is accessible if you enabled Data Protection and Privacy in Setup.

### DisbursementMethod

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the method for benefit disbursement.

    Available in API version 66.0 and later.


### DisbursementStatus

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the benefit disbursement.

    This field is accessible if you enabled Data Protection and Privacy in Setup.

-   **Default value**: `Enrolled`
-   **Possible values**:

    -   `Absent`
    -   `Completed`
    -   `Enrolled`
    -   `Excused`

### EndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The end date of the benefit period in every payment cycle.

### EntitlementAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The benefit amount that an enrollee is eligible for.

### ExternalPaymentReference

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the payment on an external system.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the benefit disbursement.

### PaymentDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the benefit disbursement payment is made.

    Available in API version 66.0 and later.


### PaymentInstructionStatus

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Payment status from the associated PaymentInstruction. This field is auto-populated.
-   **Possible values**:

    -   `NotPaid`
    -   `Overpaid`
    -   `Paid`
    -   `Partial`

### PaymentStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the disbursement payment.
-   **Possible values**:

    -   `Completed`
    -   `Failed`
    -   `Not Applicable`
    -   `Pending`
    -   `Processing`

### PayoutAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The payout amount after adjustment that is to be paid to the enrollee or the recipient.

### PractitionerFacilityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The practitioner facility associated with the benefit disbursement record. This field is accessible if you enabled Data Protection and Privacy in Setup.

    This field is a relationship field.

    This field is available if Provider Management is enabled in your org.

    Available in API version 66.0 and later.

-   **Relationship Name**: PractitionerFacility
-   **Relationship Type**: Lookup
-   **Refers To**: HealthcarePractitionerFacility

### ProgramEnrollmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The program enrollment that is associated with the benefit disbursement. This field is accessible if you enabled Data Protection and Privacy in Setup.

    This field is a relationship field.

-   **Relationship Name**: ProgramEnrollment
-   **Relationship Type**: Lookup
-   **Refers To**: ProgramEnrollment

### ProviderFacilitySpecialtyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The provider facility specialty associated with the benefit disbursement record. This field is accessible if you enabled Data Protection and Privacy in Setup.

    This field is a relationship field.

    This field is available if Provider Management is enabled in your org.

    Available in API version 64.0 and later.

-   **Relationship Name**: ProviderFacilitySpecialty
-   **Relationship Type**: Lookup
-   **Refers To**: CareProviderFacilitySpecialty

### RecipientCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The count of recipients who received the benefit. This field is accessible if you enabled Data Protection and Privacy in Setup.

### RecipientId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Required. The participant who receives a benefit.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Recipient
-   **Relationship Type**: Lookup
-   **Refers To**: Account, Contact

### RecipientType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the recipient type of the benefit that's disbursed.

    This field is accessible if you enabled Data Protection and Privacy in Setup.

-   **Default value**: `ProgramEnrollment`
-   **Possible values**:

    -   `Anonymous`
    -   `ProgramEnrollment`
    -   `Walk-in`

### StartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The start date of the benefit period in every payment cycle.

### UnitOfMeasureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier of the unit of measure that's used to calculate the benefit type. This field is accessible if you enabled Data Protection and Privacy in Setup.

    This field is a relationship field.

-   **Relationship Name**: UnitOfMeasure
-   **Relationship Type**: Lookup
-   **Refers To**: UnitOfMeasure

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [BenefitDisbursementFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [BenefitDisbursementHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [BenefitDisbursementOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [BenefitDisbursementShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

