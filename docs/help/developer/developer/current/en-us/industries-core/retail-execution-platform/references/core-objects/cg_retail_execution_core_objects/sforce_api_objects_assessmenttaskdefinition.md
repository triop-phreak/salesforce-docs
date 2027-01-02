---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b7167d36e6ffc9cde89f6e6b19b30772e93f409e03655c6314a5f672bfc25c2
title: AssessmentTaskDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_assessmenttaskdefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assessmenttaskdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 250f50df87015d7bde323c83a0768b9e097a1796d52f99518a08ca9cd219e5ae
products:
  - Consumer Goods
---
# AssessmentTaskDefinition

Associate an assessment task with an assessment indicator definition.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AsmtTskDefTmplId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The assessment task definition template that is used to create the assessment task definition

This is a relationship field.

**Relationship Name:** AsmtTskDefTmpl

**Relationship Type:** Lookup

**Refers To:** AsmtTskDefTmpl

### BusinessFunction

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the business function to use for creating the assessment task definition.

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Description of the assessment task definition.

### FulfilledThresholdPercent

**Type:** percent

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The minimum percentage required for an activity to be considered fully fulfilled. When the actual activity score meets or exceeds this threshold, the activity achieves Fulfilled status. For example, if set to 80%, any activity scoring 80% or higher will be marked as fully complete. This value represents the upper performance benchmark and should be set higher than the Partially Fulfilled threshold.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The Internal Organization Unit of the assessment task definition

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the task definition is active

### IsBrcdScanRequired

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether barcode scanning for asset registration and management is required (true) or not (false)

### IsConcealedMode

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether assets without a current sighting are hidden from field representatives during visits (true) or not (false)

### IsScoreRelevant

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether an activity is score-relevant. The default value is No.

### IsStandardTask

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this is a standard task definition

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### MaximumActivityScore

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The maximum score for this activity, representing 100% performance. This value serves as the denominator when calculating activity performance percentages. For score-relevant activities, this must be greater than zero. Actual performance is measured by comparing the sum of question scores against this maximum value.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Unique identification of the task.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the assessment Indicator definition record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PartialFulfilledThldPercent

**Type:** percent

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The minimum percentage required for an activity to be considered partially fulfilled. When the actual activity score meets or exceeds this threshold but falls below the fulfilled threshold, the activity achieves Partially Fulfilled status. This value represents the lower performance benchmark and must be set lower than the Fulfilled threshold.

### PromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The promotion related to the task definition

This is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Lookup

**Refers To:** Promotion

### ReferencedApprovalStatus

**Type:** multipicklist

**Properties:** Create, Filter, Nillable, Update

**Description:** Assessment task status values that represent an approval required phase and when a task created from this template enters one of these statuses the system treats it as awaiting supervisor action.

### ShouldIncludeAssortments

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether to include the listed products when creating surveys

### ShouldIncludeHistPrdct

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether to include historical products for creating surveys

### ShouldIncludePlnPrdct

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the assessment has planned products

### ShouldIncludeSpecAcct

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the standard task definition is created with specific accounts or account sets

### TaskType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Type of a task that the sales rep can perform during the visit.

Possible values are:

-   `AccountTask`
-   `AssetAudit`
-   `ConductInStoreSurveys`
-   `InventoryCheck`
-   `Other`
-   `PictureAudit`
-   `PlaceOrder`
-   `PlanogramCheck`
-   `PromotionCheck`
-   `SafetyCheck`
-   `VehicleCheck`

### UserRoles

**Type:** multipicklist

**Properties:** Create, Filter, Nillable, Update

**Description:** Defines the user roles authorized to use this visit specification for creating a visit.

Possible values are:

-   `HybridUser`
-   `RetailUser`
-   `SalesRep`
-   `Supervisor`
-   `TourUser`

### UserSelectionType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Allows user to select based on the user's role.

Possible values are:

-   `AllUsers`
-   `PrimaryManager`
-   `PrimaryManagerWithFallback`

### ValidFrom

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date from which the validity of the task definition starts

### ValidTo

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date up to which the validity of the task definition lasts

### VisitSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The visit specification related to the task definition

This is a relationship field.

**Relationship Name:** VisitSpec

**Relationship Type:** Lookup

**Refers To:** VisitSpec

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AssessmentTaskDefinitionHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[AssessmentTaskDefinitionOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[AssessmentTaskDefinitionShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
