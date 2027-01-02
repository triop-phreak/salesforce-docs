---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc27f5f55d341ec58f5488df40f509870f6d9f253f8924da78dd2afd500629dd
title: RetailVisitKpi
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_retailvisitkpi.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_retailvisitkpi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 122e4703009ce27f1866f431b07c8bb749a44d585ab5eeab0125325eab8ac2e2
products:
  - Consumer Goods
---
# RetailVisitKpi

Capture the actual information during a visit against the defined assessment indicator definition and target values.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActualBooleanValue

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The actual one of two possible values for an assessment indicator definition that the sales rep can capture during the store visit audit. Possible values are: False True

Possible values are:

-   `False`
-   `True`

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

### ActualPrice

**Type:** currency

**Properties:** Create, Filter, Group, Nillable, Sort, Update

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

### AssessmentTimeSlotType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the time slot of the assessment

Possible values are:

-   `EndOfDay`
-   `StartOfDay`

### ContextId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The record that defines origin of RVKPI

This is a relationship field.

**Relationship Name:** Context

**Relationship Type:** Lookup

### CustomContextId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the custom object if the assessment indicator definition is associated for a custom task.

This is a polymorphic relationship field.

**Relationship Name:** CustomContext

**Relationship Type:** Lookup

**Refers To:** Account, AccountAccountRelation, AccountFlattenedHierarchy, AccountInternalOrgUnit, AccountProductCategoryClsfn, AccountRole, AccountTeamMemberPeriod, ApprovalSubmission, ApprovalSubmissionDetail, ApprovalWorkItem, AssessmentIndicatorDefinition, AssessmentTaskContentDocument, AssessmentTaskDefinition, AssessmentTaskOrder, Asset, AssetRelationship, Assortment, AssortmentProduct, AssortmentSpec, Case, CommSubscriptionConsent, Contact, ContactRequest, Contract, CostBook, CostBookEntry, DeliveryTask, DevopsActivityLog, DevopsEnvDeployment, DevopsEnvDeploymentMbr, DevopsEnvironment, DevopsPipeline, DevopsPipelineEnvironment, DevopsPipelineStage, DevopsPipelnStgProm, DevopsPipelnStgPromWkItem, DevopsProject, DevopsProjectEnvironment, DevopsProjectPipeline, DevopsRequestInfo, DocChkItemValidatedTarget, DocumentChecklistItem, EngagementAttendee, EngagementInteraction, EngagementTopic, InStoreLocation, Lead, ListEmail, Location, MerchandisingSection, OperatingHoursHoliday, Opportunity, OrderItemSpec, OrderSpec, OrderSpecAssortment, OrderSpecOrderItemSpec, Organization, OtherComponentTask, PartyConsent, PartyRoleRelation, Presentation, PresentationLinkedPage, PresentationPage, PresentationPageDependency, PresentationPartyAccess, ProcessException, Product2, ProductCatalog, ProductCatalogQual, ProductCategory, ProductItem, ProductTransfer, ProductUnitOfMeasure, PromotionChannel, PromotionPresentation, PromotionProduct, PromotionProductCategory, ReceivedDocument, ReceivedDocumentType, RecordAlert, RecordAlertActionableTarget, RetailLocationGroup, RetailStore, RetailStoreGroupAssignment, RetailStoreKpi, RetailVisitKpi, Route, Shift, Shipment, ShipmentItem, SignatureTask, SignatureTaskLineItem, Solution, SourceCodeRepoProvider, SourceCodeRepository, SourceCodeRepositoryBranch, StoreActionPlanTemplate, StoreAssortment, StoreProduct, TimeSheet, TimeSheetEntry, Tour, TradeDgtSgnSpecSet, TrdeMobPrcCalcSchm, TrdeMobPrcCalcSchmDter, TrdeMobPrcCalcSchmStep, TrdeMobPrcKeyAttribute, TrdeMobPrcKeyType, TrdeMobPrcSpec, TrdeMobPrcSrchStrategy, TrdeMobPrcSrchStrtgyStp, VehicleUserAssignment, VisitedParty, WorkItem, WorkItemComponent, WorkItemComponentList, WorkOrder, WorkOrderLineItem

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

### MerchandisingSectionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The merchandising section associated with this KPI.

This is a relationship field.

**Relationship Name:** MerchandisingSection

**Relationship Type:** Lookup

**Refers To:** MerchandisingSection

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

### ResponseType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the type of response for the assessment

Possible values are:

-   `Manual`
-   `Preset`

### RetailStoreKpiId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** RetailStoreKpi

**Relationship Type:** Lookup

**Refers To:** RetailStoreKpi

### TargetBooleanValue

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The expected value among the two possible ones for an assessment indicator definition against which the actual value is captured. Possible values are: False True

Possible values are:

-   `False`
-   `True`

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

### TargetPrice

**Type:** currency

**Properties:** Create, Filter, Group, Nillable, Sort, Update

### TargetStringValue

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The expected sequence of characters for an assessment indicator definition against which the actual value is captured.

### TrackingNumber

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The serial number of the asset

### Type

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Type of the assessment indicator definition. Possible values are: Facing Inventory OutOfStock Price Revenue ShareOfShelf

Possible values are:

-   `AssetCondition`
-   `AssetLocation`
-   `AssetPlacement`
-   `AssetRating`
-   `AssetUsage`
-   `AssetVisibility`
-   `Facing`
-   `Inventory`
-   `OutOfStock`
-   `Price`
-   `Revenue`
-   `ShareOfShelf`

### UnitOfMeasure

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The unit of measure for the combination of assessment indicator definition type and target value. Possible values are: Kilogram Litre Pack Unit

### VisitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the associated visit.

This is a relationship field.

**Relationship Name:** Visit

**Relationship Type:** Lookup

**Refers To:** Visit

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[RetailVisitKpiHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
