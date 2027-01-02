---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4671013724c2012b6ac267e1767e56ba53036b3330b808052e779f345cf21838
title: ContentDocumentLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_contentdocumentlink.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_contentdocumentlink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fdd3edd98d902fb39c075fb451570178f10e52315c60053187e0a0e479eae6a
products:
  - Consumer Goods
---
# ContentDocumentLink

Represents the link between a Salesforce CRM Content document, Salesforce file, or ContentNote and where it's shared. A file can be shared with other users, groups, records, and Salesforce CRM Content libraries.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ContentDocumentId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the document. This is a relationship field.

**Relationship Name:** ContentDocument

**Relationship Type:** Lookup

**Refers To:** ContentDocument

### LinkedEntityId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the linked object. Can include Chatter users, groups, records (any that support Chatter feed tracking including custom objects), Experience Cloud sites, and Salesforce CRM Content libraries. Using the API only, you can relate notes to custom settings. This is a polymorphic relationship field.

**Relationship Name:** LinkedEntity

**Relationship Type:** Lookup

**Refers To:** Account, AccountAccountRelation, AccountFlattenedHierarchy, AccountInternalOrgUnit, AccountProductCategoryClsfn, AccountRole, AccountTeamMemberPeriod, ActionPlan, ActionableList, ActionableListColumn, ActionableListMember, ActnblListKeyPrfmIndAsgnt, ApprovalSubmission, ApprovalSubmissionDetail, ApprovalWorkItem, AsmtTaskDefTemplateIndDef, AsmtTskDefAcct, AsmtTskDefActionableList, AsmtTskDefTmpl, AssessmentIndicatorDefinition, AssessmentTask, AssessmentTaskContentDocument, AssessmentTaskDefinition, AssessmentTaskIndDefinition, AssessmentTaskOrder, Asset, AssetRelationship, Assortment, AssortmentProdtListMdl, AssortmentProduct, AssortmentSpec, AuthorizationFormText, BatchJob, BatchJobPart, BatchJobPartFailedRecord, Case, CommSubscription, CommSubscriptionChannelType, CommSubscriptionConsent, CommSubscriptionTiming, Contact, ContentWorkspace, Contract, CostBook, CostBookEntry, Dashboard, DashboardComponent, DeliveryTask, DevopsActivityLog, DevopsEnvDeployment, DevopsEnvDeploymentMbr, DevopsEnvironment, DevopsPipeline, DevopsPipelineEnvironment, DevopsPipelineStage, DevopsPipelnStgProm, DevopsPipelnStgPromWkItem, DevopsProject, DevopsProjectEnvironment, DevopsProjectPipeline, DevopsRequestInfo, DocChkItemValidatedTarget, DocumentChecklistItem, EmailMessage, EmailTemplate, EngagementAttendee, EngagementChannelType, EngagementInteraction, EngagementTopic, EnhancedLetterhead, Event, Image, InStoreLocation, Lead, ListEmail, Location, LocationAssortment, LocationUserAssignment, MobileDeepLink, OperatingHours, OperatingHoursHoliday, Opportunity, Order, OrderItem, OrderItemSpec, OrderSpec, OrderSpecAssortment, OrderSpecOrderItemSpec, Organization, OtherComponentTask, OutboundEngmtContentRsrc, OutgoingEmail, PartyConsent, PartyRoleRelation, Presentation, PresentationLinkedPage, PresentationPage, PresentationPartyAccess, Product2, ProductAvailabilityProjection, ProductCatalog, ProductCatalogQual, ProductCategory, ProductFulfillmentLocation, ProductInternalOrgUnit, ProductItem, ProductItemTransaction, ProductRequired, ProductTransfer, ProductUnitOfMeasure, ProfileSkill, ProfileSkillEndorsement, ProfileSkillUser, Promotion, PromotionChannel, PromotionPresentation, PromotionProduct, PromotionProductCategory, PromotionTactic, PromotionTacticProduct, PromotionTacticSpec, ReceivedDocument, ReceivedDocumentType, RecordAlert, RecordAlertActionableTarget, Report, RetailListingModule, RetailLocationGroup, RetailStore, RetailStoreGroupAssignment, RetailStoreKpi, RetailVisitKpi, Route, RoutePoint, Shift, Shipment, ShipmentItem, SignatureTask, SignatureTaskLineItem, Site, SocialPost, Solution, SourceCodeRepoProvider, SourceCodeRepository, SourceCodeRepositoryBranch, StoreActionPlanTemplate, StoreAssortment, StoreProduct, Task, Territory2Model, TimeSheet, TimeSheetEntry, TimeSheetEntrySpec, Topic, Tour, TradeDgtSgnSpecSet, TradeDgtSignatureSpec, TradePromSpecTacticSpec, TradePromotion, TradePromotionSpec, TrdeMobPrcKeyAttribute, TrdeMobPrcKeyType, TrdeMobPrcSrchStrategy, TrdeMobPrcSrchStrtgyStp, User, VehicleUserAssignment, Visit, VisitedParty, Visitor, WorkItem, WorkItemComponent, WorkItemComponentList, WorkOrder, WorkOrderLineItem

### ShareType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Required. The permission granted to the user of the shared file in a library. This is determined by the permission the user already has in the library. This field is available in API version 25.0 and later. V Viewer permission. The user can explicitly view but not edit the shared file. C Collaborator permission. The user can explicitly view and edit the shared file. You can retrieve the ShareType for ContentDocumentLink, but you can't create a ContentDocumentLink with a ShareType of C from an Apex trigger. I Inferred permission. The user’s permission is determined by the related record. For shares with a library, this is defined by the permissions the user has in that library. Inferred permission on shares with libraries and file owners is available in API versions 21.0 and later. Inferred permission on shares with standard objects is available in API versions 36.0 and later.

Possible values are:

-   `C`
-   `I`
-   `V`

### Visibility

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies whether this file is available to all users, internal users, or shared users. This field is available in API version 26.0 and later. Visibility can have the following values. AllUsers —The file is available to all users who have permission to see the file. InternalUsers —The file is available only to internal users who have permission to see the file. SharedUsers —The file is available to all users who can see the feed to which the file is posted. SharedUsers is used only for files shared with users, and is available only when an org has private org-wide sharing on by default. The SharedUsers value is available in API version 32.0 and later. Note the following exceptions for Visibility . AllUsers & InternalUsers values apply to files posted on standard and custom object records, but not to users, groups, or content libraries. For posts to a record feed, Visibility is set to InternalUsers for all internal users by default....

Possible values are:

-   `AllUsers`
-   `InternalUsers`
-   `SharedUsers`
