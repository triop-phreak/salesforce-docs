---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 526f07d00b376f61b5a03c91f40ab006d02fa260be46e58722c9c5546ec10e9c
title: ApplicationFormProductDev
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-applicationformproductdev.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-applicationformproductdev.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7d8050ab218600abd5131d7ba1ca070336bbd298d1b6791ff25ba355f595999
products:
  - Financial Services
---

# ApplicationFormProductDev

Represents a junction between an application form product and a deviation. This object is available in API version 61.0 and later. Available with Digital Lending permission set.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicantId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Applicant who submitted the application.

    This field is a relationship field.

-   **Relationship Name**: Applicant
-   **Refers To**: Applicant

### ApplicationFormId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The application that's submitted for a product request.

    This field is a relationship field.

-   **Relationship Name**: ApplicationForm
-   **Refers To**: ApplicationForm

### ApplicationFormProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The product that's being applied for in the application.

    This field is a relationship field.

-   **Relationship Name**: ApplicationFormProduct
-   **Relationship Type**: Master-detail
-   **Refers To**: ApplicationFormProduct (the master object)

### ApprovalStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The approval status of the deviation.
-   **Possible values**:

    -   `Approved`
    -   `Pending`
    -   `Rejected`

### ApproverComments

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The approver's comments to the deviation.

### ApproverId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The individual or group who approves the deviation.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Approver
-   **Refers To**: Group, User

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the deviation.

### DeviationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The deviation requested for processing the application form.

    This field is a relationship field.

-   **Relationship Name**: Deviation
-   **Refers To**: Deviation

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### MinimumApproverLevel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the minimum level of the approver who can approve the deviation.
-   **Possible values**:

    -   `L1`
    -   `L2`
    -   `L3`

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the application form product deviation record.

### ReviewerComments

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reviewer's comments after assessing the deviation. For example, comments from an Underwriter.

