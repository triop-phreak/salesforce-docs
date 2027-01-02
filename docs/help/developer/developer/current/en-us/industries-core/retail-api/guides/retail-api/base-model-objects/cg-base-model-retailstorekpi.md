---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bd134e75f2f9da4411c5c8452c2b0a939e9ec872bb12b6147a5b79893699d07
title: RetailStoreKpi
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-retailstorekpi.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-retailstorekpi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bcc767bb223f3f999bf5fb4f89bd4a94d4671b475855a023c63aa94d0b0283e
products:
  - Consumer Goods
---

# RetailStoreKpi

Map store groups to assessment indicator definition, products, and in-store location categories and define targets. Targets are the expected compliance values for each assessment indicator definition, which is a parameter based on which markers of compliance are decided for a task. This object is available in API version 47.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### AssessmentIndDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** ID of the assessment indicator definition to track, such as inventory or facings.

This is a relationship field.

**Relationship Name:** AssessmentIndDefinition

**Relationship Type:** Lookup

**Refers To:** AssessmentIndicatorDefinition

### CustomContextId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the custom object if the assessment indicator definition is associated for a custom task.

This is a polymorphic relationship field.

**Relationship Name:** CustomContext

**Relationship Type:** Lookup

**Refers To:** Account, ApprovalSubmission, ApprovalSubmissionDetail, ApprovalWorkItem, AssessmentIndicatorDefinition, AssessmentTaskContentDocument, AssessmentTaskDefinition, AssessmentTaskOrder, Asset, AssetRelationship, Assortment, AssortmentProduct, Case, CommSubscriptionConsent, Contact, ContactRequest, Contract, CostBook, CostBookEntry, DeliveryTask, DevopsActivityLog, DevopsEnvDeployment, DevopsEnvDeploymentMbr, DevopsEnvironment, DevopsPipeline, DevopsPipelineEnvironment, DevopsPipelineStage, DevopsPipelnStgProm, DevopsPipelnStgPromWkItem, DevopsProject, DevopsProjectEnvironment, DevopsProjectPipeline, DevopsRequestInfo, DocChkItemValidatedTarget, DocumentChecklistItem, InStoreLocation, Lead, ListEmail, LiveAgentSession, LiveChatTranscript, Location, OperatingHoursHoliday, Opportunity, Organization, OtherComponentTask, PartyConsent, ProcessException, Product2, ProductCatalog, ProductCategory, ProductItem, ProductTransfer, PromotionChannel, PromotionProduct, PromotionProductCategory, ReceivedDocument, ReceivedDocumentType, RetailLocationGroup, RetailStore, RetailStoreGroupAssignment, RetailStoreKpi, RetailVisitKpi, SfdcPartnerSbscrOffer, Shift, Shipment, ShipmentItem, SignatureTask, SignatureTaskLineItem, Solution, SourceCodeRepoProvider, SourceCodeRepository, SourceCodeRepositoryBranch, StoreActionPlanTemplate, StoreAssortment, StoreProduct, TimeSheet, TimeSheetEntry, VehicleUserAssignment, VisitedParty, WorkItem, WorkItemComponent, WorkItemComponentList, WorkOrder, WorkOrderLineItem

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Final date of the association between a store group and the assessment indicator definitions.

### InStoreLocationCategory

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the in-store location category.

### KpiType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Type of assessment indicator definition.

Possible values are:

-   `Facing`
-   `ShareOfShelf`
-   `OutOfStock`
-   `Revenue`
-   `Price`
-   `Inventory`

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

**Description:** Unique identifier for this association.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the retail store assessment indicator definition record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PlanogramId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the planogram if the assessment task is planogram check.

This is a relationship field.

**Relationship Name:** Planogram

**Relationship Type:** Lookup

**Refers To:** Image

### ProductCategoryId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the product category, if the promotion level is for a product category and the assessment task is a promotion check.

This is a relationship field.

**Relationship Name:** ProductCategory

**Relationship Type:** Lookup

**Refers To:** ProductCategory

### ProductId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Product for which the assessment indicator definition is tracked.

This is a relationship field.

**Relationship Name:** Product

**Relationship Type:** Lookup

**Refers To:** Product2

### PromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the promotion if the assessment indicator definition is for a promotion check.

This is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Lookup

**Refers To:** Promotion

### RetailStoreGroupId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the retail store group for which the assessment indicator definition is defined.

This is a relationship field.

**Relationship Name:** RetailStoreGroup

**Relationship Type:** Lookup

**Refers To:** RetailLocationGroup

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Start date of the association between a store group and the assessment indicator definitions.

### TargetBooleanValue

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The expected value among the two possible ones for the measuring parameter.

Possible values are:

-   `True`
-   `False`

### TargetDateTimeValue

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The expected date and time for the measuring parameter.

### TargetDecimalValue

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The expected fractional value for the measuring parameter.

### TargetIntegerValue

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The target whole number value for the measuring parameter.

### TargetStringValue

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The expected sequence of characters for the measuring parameter.

### UnitOfMeasure

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The unit used to measure the assessment indicator definition.

Possible values are:

-   `Unit`
-   `Kilogram`
-   `Litre`
-   `Pack`
