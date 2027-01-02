---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a31e432f42402834a9b91a9656cbd5220435a6572aaeca4f09603df77493d6e
title: Appraisal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/automotive-cloud/sforce-api-objects-appraisal.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-appraisal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06e78b1fadbb9784ce7ecf845d698cd6ef577ae703f1d88d87b37673e1b7591d
products:
  - Financial Services
---

# Appraisal

Represents the appraisal for one or more items. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Automotive and Appraisal Management must be enabled.

## Fields

### `AppraisedById`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The contact or the user who performs an appraisal. This field is a polymorphic relationship field.
-   **Relationship Name**: AppraisedBy
-   **Refers To**: Contact, User

### `Comment`

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The dealer or customer provides a comment for the appraisal, such as instructions or context.

### `Fee`

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The fee for the appraisal.

### `FinalAppraisalValue`

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The final appraisal value that sums up the total item final value and the total adjustment value of an appraisal. This field is a calculated field.

### `InitiatedById`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account, contact, or user who initiates an appraisal. This field is a polymorphic relationship field.
-   **Relationship Name**: InitiatedBy
-   **Refers To**: Account, Contact, User

### `IsActive`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the appraisal is active (true) or not (false). The default value is `false`.

### `OwnerId`

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the appraisal record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### `PurposeType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the purpose of the appraisal, such as sales, trade-in, or valuation of an asset. Possible values are: `Sale`, or `Trade-In`.

### `ReferenceRecordId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The record of an object, such as lead, account, opportunity, or application form product that serves as the context for the appraisal. This field is a polymorphic relationship field.
-   **Relationship Name**: ReferenceRecord
-   **Refers To**: Account, Case, Lead, Opportunity

### `Status`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the appraisal.

### `TotalAdjustmentValue`

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The cumulative value based on all appraisal adjustments that refer to an appraisal. This field is a calculated field.

### `TotalItemFinalValue`

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The cumulative value based on all the final values of all items related to the appraisal. This field is a calculated field.

### `UsageType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The usage type of the appraisal. Possible values are:

-   `Automotive`

### `ValidityEndDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until which the appraisal is valid.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [AppraisalChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [AppraisalHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

