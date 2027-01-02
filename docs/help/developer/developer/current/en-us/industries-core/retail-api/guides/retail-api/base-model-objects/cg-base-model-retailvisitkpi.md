---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f89b605089342d603461eb831489af8797059eb28546eec1fd7fe9ceb69e137f
title: RetailVisitKpi
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-retailvisitkpi.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-retailvisitkpi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0b7d31a0d9931fc8047d0452574a46735c9e5b774a5e584b76363f1e68dbdc2
products:
  - Consumer Goods
---

# RetailVisitKpi

Capture the actual information during a visit against the defined assessment indicator definition and target values. This object is available in API version 47.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### ActualBooleanValue

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The actual one of two possible values for an assessment indicator definition that the sales rep can capture during the store visit audit.

Possible values are:

-   `True`
-   `False`

### ActualDateTimeValue

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The actual date and time for an assessment indicator definition that the sales rep can capture during the store visit audit.

### ActualDecimalValue

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The actual fractional value for an assessment indicator definition that the sales rep can capture during the store visit audit.

### ActualIntegerValue

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The actual whole number value for an assessment indicator definition that the sales rep can capture during the store visit audit.

### ActualStringValue

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The actual sequence of characters for an assessment indicator definition that the sales rep can capture during the store visit audit.

### AssessmentIndDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The assessment indicator definition ID that indicates the kind of parameter that is audited. Values can include: Inventory, Facings, Competitor Facings, Share of Shelf.

This is a relationship field.

**Relationship Name:** AssessmentIndDefinition

**Relationship Type:** Lookup

**Refers To:** AssessmentIndicatorDefinition

### AssessmentTaskId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the assessment task against which the actual data is captured.

This is a relationship field.

**Relationship Name:** AssessmentTask

**Relationship Type:** Master-Detail

**Refers To:** AssessmentTask

### CustomContextId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the custom object if the assessment indicator definition is associated for a custom task.

This is a polymorphic relationship field.

**Relationship Name:** CustomContext

**Relationship Type:** Lookup

**Refers To:** Account, ApprovalSubmission, ApprovalSubmissionDetail, ApprovalWorkItem, AssessmentIndicatorDefinition, AssessmentTaskContentDocument, AssessmentTaskDefinition, AssessmentTaskOrder, Asset, AssetRelationship, Assortment, AssortmentProduct, Case, CommSubscriptionConsent, Contact, ContactRequest, Contract, CostBook, CostBookEntry, DeliveryTask, DevopsActivityLog, DevopsEnvDeployment, DevopsEnvDeploymentMbr, DevopsEnvironment, DevopsPipeline, DevopsPipelineEnvironment, DevopsPipelineStage, DevopsPipelnStgProm, DevopsPipelnStgPromWkItem, DevopsProject, DevopsProjectEnvironment, DevopsProjectPipeline, DevopsRequestInfo, DocChkItemValidatedTarget, DocumentChecklistItem, InStoreLocation, Lead, ListEmail, LiveAgentSession, LiveChatTranscript, Location, OperatingHoursHoliday, Opportunity, Organization, OtherComponentTask, PartyConsent, ProcessException, Product2, ProductCatalog, ProductCategory, ProductItem, ProductTransfer, PromotionChannel, PromotionProduct, PromotionProductCategory, ReceivedDocument, ReceivedDocumentType, RetailLocationGroup, RetailStore, RetailStoreGroupAssignment, RetailStoreKpi, RetailVisitKpi, SfdcPartnerSbscrOffer, Shift, Shipment, ShipmentItem, SignatureTask, SignatureTaskLineItem, Solution, SourceCodeRepoProvider, SourceCodeRepository, SourceCodeRepositoryBranch, StoreActionPlanTemplate, StoreAssortment, StoreProduct, TimeSheet, TimeSheetEntry, VehicleUserAssignment, VisitedParty, WorkItem, WorkItemComponent, WorkItemComponentList, WorkOrder, WorkOrderLineItem

### CustomContextRecordName

**Type:** string

**Properties:** Filter, Group, Nillable, Sort



### DisplayOrder

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Sequence in which the retail visit KPI must be displayed. This field is available in API version 51.0 and later.

### InStoreLocationId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the in-store location that is associated with the assessment indicator definition.

This is a relationship field.

**Relationship Name:** InStoreLocation

**Relationship Type:** Lookup

**Refers To:** InStoreLocation

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Unique identifier for the visit KPI.

### PlanogramId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the planogram.

This is a relationship field.

**Relationship Name:** Planogram

**Relationship Type:** Lookup

**Refers To:** Image

### PrimaryDisplayOrder

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Sequence in which products, product categories, promotions, or other contexts are displayed for an assessment task. This field is available in API version 53.0 and later.

### ProductCategoryId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the product category for which audit is done.

This is a relationship field.

**Relationship Name:** ProductCategory

**Relationship Type:** Lookup

**Refers To:** ProductCategory

### ProductId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the product for which the assessment indicator definition is tracked.

This is a relationship field.

**Relationship Name:** Product

**Relationship Type:** Lookup

**Refers To:** Product2

### PromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the promotion if the assessment task is a promotion check.

This is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Lookup

**Refers To:** Promotion

### RetailStoreKpiId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update



This is a relationship field.

**Relationship Name:** RetailStoreKpi

**Relationship Type:** Lookup

**Refers To:** RetailStoreKpi

### TargetBooleanValue

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The expected value among the two possible ones for an assessment indicator definition against which the actual value is captured.

Possible values are:

-   `True`
-   `False`

### TargetDateTimeValue

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The expected date and time for an assessment indicator definition against which the actual value is captured.

### TargetDecimalValue

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The expected fractional for an assessment indicator definition against which the actual value is captured.

### TargetIntegerValue

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The expected whole number value for an assessment indicator definition against which the actual value is captured.

### TargetStringValue

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The expected sequence of characters for an assessment indicator definition against which the actual value is captured.

### Type

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Type of the assessment indicator definition.

Possible values are:

-   `Facing`
-   `ShareOfShelf`
-   `OutOfStock`
-   `Revenue`
-   `Price`
-   `Inventory`

### UnitOfMeasure

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The unit of measure for the combination of assessment indicator definition type and target value.

Possible values are:

-   `Unit`
-   `Kilogram`
-   `Litre`
-   `Pack`

### VisitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the associated visit.

This is a relationship field.

**Relationship Name:** Visit

**Relationship Type:** Lookup

**Refers To:** Visit
