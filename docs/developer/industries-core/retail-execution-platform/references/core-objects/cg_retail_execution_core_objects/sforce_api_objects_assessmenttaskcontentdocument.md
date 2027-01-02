---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51ffba6d907130572c60ab27e00f8fb37a00988617c2d350dde20219322aaf12
title: AssessmentTaskContentDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_assessmenttaskcontentdocument.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assessmenttaskcontentdocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b28676e6c00597654b9906bf800a7953cb4bc8c7f965564029dd3966a5e6e9f8
products:
  - Consumer Goods
---
# AssessmentTaskContentDocument

Associate content documents to visits, tasks, promotions, or planograms.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentTaskId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the assessment task.

This is a relationship field.

**Relationship Name:** AssessmentTask

**Relationship Type:** Master-Detail

**Refers To:** AssessmentTask

### ContentArea

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the area of the image.

### ContentContextId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the attachment or file used as the content document for a custom object that is associated with a task. The IDs are validated against ActionPlanTemplateType.

This is a polymorphic relationship field.

**Relationship Name:** ContentContext

**Relationship Type:** Lookup

**Refers To:** Account, AccountAccountRelation, AccountFlattenedHierarchy, AccountInternalOrgUnit, AccountProductCategoryClsfn, AccountRole, AccountTeamMemberPeriod, ApprovalSubmission, ApprovalSubmissionDetail, ApprovalWorkItem, AssessmentIndicatorDefinition, AssessmentTask, AssessmentTaskContentDocument, AssessmentTaskDefinition, AssessmentTaskOrder, Asset, AssetRelationship, Assortment, AssortmentProduct, AssortmentSpec, Case, CommSubscriptionConsent, Contact, ContactRequest, Contract, CostBook, CostBookEntry, DeliveryTask, DevopsActivityLog, DevopsEnvDeployment, DevopsEnvDeploymentMbr, DevopsEnvironment, DevopsPipeline, DevopsPipelineEnvironment, DevopsPipelineStage, DevopsPipelnStgProm, DevopsPipelnStgPromWkItem, DevopsProject, DevopsProjectEnvironment, DevopsProjectPipeline, DevopsRequestInfo, DocChkItemValidatedTarget, DocumentChecklistItem, EngagementAttendee, EngagementInteraction, EngagementTopic, Image, InStoreLocation, Lead, ListEmail, Location, MerchandisingSection, OperatingHoursHoliday, Opportunity, Order, OrderItemSpec, OrderSpec, OrderSpecAssortment, OrderSpecOrderItemSpec, Organization, OtherComponentTask, PartyConsent, PartyRoleRelation, Presentation, PresentationLinkedPage, PresentationPage, PresentationPageDependency, PresentationPartyAccess, ProcessException, Product2, ProductCatalog, ProductCatalogQual, ProductCategory, ProductItem, ProductTransfer, ProductUnitOfMeasure, Promotion, PromotionChannel, PromotionPresentation, PromotionProduct, PromotionProductCategory, ReceivedDocument, ReceivedDocumentType, RecordAlert, RecordAlertActionableTarget, RetailLocationGroup, RetailStore, RetailStoreGroupAssignment, RetailStoreKpi, RetailVisitKpi, Route, Shift, Shipment, ShipmentItem, SignatureTask, SignatureTaskLineItem, Solution, SourceCodeRepoProvider, SourceCodeRepository, SourceCodeRepositoryBranch, StoreActionPlanTemplate, StoreAssortment, StoreProduct, TimeSheet, TimeSheetEntry, Tour, TradeDgtSgnSpecSet, TrdeMobPrcCalcSchm, TrdeMobPrcCalcSchmDter, TrdeMobPrcCalcSchmStep, TrdeMobPrcKeyAttribute, TrdeMobPrcKeyType, TrdeMobPrcSpec, TrdeMobPrcSrchStrategy, TrdeMobPrcSrchStrtgyStp, VehicleUserAssignment, Visit, VisitedParty, WorkItem, WorkItemComponent, WorkItemComponentList, WorkOrder, WorkOrderLineItem

### ContentDocumentId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** ID of the attachment or file used as the content document.

This is a relationship field.

**Relationship Name:** ContentDocument

**Relationship Type:** Lookup

**Refers To:** ContentDocument

### Geolocation

**Type:** location

**Properties:** Nillable

**Description:** Captures the geolocation of where the image was taken.

### GeolocationLatitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

### GeolocationLongitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

### IsCompetitorContent

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the content is of a competitor product.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### MerchandisingSectCategory

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A Merchandising Section Category is a classification attribute that a rep selects when uploading a picture during a visit.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Unique identifier of the content document.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AssessmentTaskContentDocumentHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
