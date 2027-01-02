---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc59cca0739d1dc6bfba96423e6b795988806aaa026feb587adedba5760fbe5f
title: ContentVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_contentversion.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_contentversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88a1eca9ed8da03d2f298f608ae190c569cc43a9667a759b72bcf9fb13dc640e
products:
  - Consumer Goods
---
# ContentVersion

Represents a specific version of a document in Salesforce CRM content or Salesforce Files.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### Checksum

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** MD5 checksum for the file.

### ContentBodyId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** This is a relationship field.

**Relationship Name:** ContentBody

**Relationship Type:** Lookup

**Refers To:** ContentBody

### ContentDocumentId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort

**Description:** This is a relationship field.

**Relationship Name:** ContentDocument

**Relationship Type:** Lookup

**Refers To:** ContentDocument

### ContentLocation

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort

**Description:** Possible values are: E —External L —Social Customer Service S —Salesforce. The default value is 'S'.

Possible values are:

-   `E`
-   `L`
-   `S`
-   `SCS`
-   `SfDrive`

### ContentModifiedById

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** This is a relationship field.

**Relationship Name:** ContentModifiedBy

**Relationship Type:** Lookup

**Refers To:** User

### ContentModifiedDate

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort

**Description:** Date the document was modified. ContentModifiedDate updates when, for example, the document is renamed or a new document version is uploaded. When uploading the first version of a document, ContentModifiedDate can be set to the current time or any time in the past.

### ContentSize

**Type:** int

**Properties:** Filter, Group, Nillable, Sort

**Description:** The size of the document in bytes for documents smaller than 2 GB. The value is zero for links. In API version 66.0 and later, we recommend that you use the ContentSizeLong field even for documents smaller than 2 GB.

### ContentSizeLong

**Type:** long

**Properties:** Filter, Group, Nillable, Sort

**Description:** The size of the document in bytes up to 10 GB. The value is zero for links.

### ContentUrl

**Type:** url

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** URL for links. This is only set for links. One of the fields that determines the FileType. The character limit in API versions 33.0 and later is 1,300. The character limit in API versions 32.0 and earlier was 255.

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Description of the content version.

### ExternalDataSourceId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** ExternalDataSource

**Relationship Type:** Lookup

**Refers To:** ExternalDataSource

### ExternalDocumentInfo1

**Type:** string

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Stores the URL of the file in the external content repository. The integration from the external source determines the content for this string. After the reference or copy is created, the URL of the external file is updated when you: Republish a file reference in Lightning Experience Open the document Create a file reference in the Connect REST API with reuseReference set to true. When the file is updated, the shared link is updated to the most current version.

### ExternalDocumentInfo2

**Type:** string

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Contains the external file ID. Salesforce determines the content for this string, which is private. The content can change without notice, depending on the external system. After the file reference is created, this field isn't updated, even if the file path changes.

### FeaturedContentBoost

**Type:** int

**Properties:** Filter, Group, Nillable, Sort

**Description:** Read only. Designates a document as featured.

### FeaturedContentDate

**Type:** date

**Properties:** Filter, Group, Nillable, Sort

**Description:** Date the document was featured.

### FileExtension

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** File extension of the document.

### FileType

**Type:** string

**Properties:** Filter, Group, Sort

**Description:** Type of content determined by ContentUrl for links or PathOnClient for documents.

### FirstPublishLocationId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** This is a polymorphic relationship field.

**Relationship Name:** FirstPublishLocation

**Relationship Type:** Lookup

**Refers To:** Account, AccountAccountRelation, AccountFlattenedHierarchy, AccountInternalOrgUnit, AccountProductCategoryClsfn, AccountRole, AccountTeamMemberPeriod, ActionPlan, ActionableList, ActionableListColumn, ActionableListMember, ActivationTarget, ActivationTrgtIntOrgAccess, ActnblListKeyPrfmIndAsgnt, ApprovalSubmission, ApprovalSubmissionDetail, ApprovalWorkItem, AsmtTaskDefTemplateIndDef, AsmtTskDefAcct, AsmtTskDefActionableList, AsmtTskDefTmpl, AssessmentIndicatorDefinition, AssessmentTask, AssessmentTaskContentDocument, AssessmentTaskDefinition, AssessmentTaskIndDefinition, AssessmentTaskOrder, Asset, AssetRelationship, Assortment, AssortmentProdtListMdl, AssortmentProduct, AssortmentSpec, AuthorizationFormText, BatchJob, BatchJobPart, BatchJobPartFailedRecord, Case, CommSubscription, CommSubscriptionChannelType, CommSubscriptionConsent, CommSubscriptionTiming, Contact, ContentWorkspace, Contract, CostBook, CostBookEntry, Dashboard, DashboardComponent, DataAction, DataActionJobSummary, DataActionTarget, DataContentLensSource, DataLakeObjectInstance, DataObjSecondaryIndex, DataQueryWorkspace, DataQuickAttribute, DataSemanticSearch, DataSpace, DataStream, DeliveryTask, DevopsActivityLog, DevopsEnvDeployment, DevopsEnvDeploymentMbr, DevopsEnvironment, DevopsPipeline, DevopsPipelineEnvironment, DevopsPipelineStage, DevopsPipelnStgProm, DevopsPipelnStgPromWkItem, DevopsProject, DevopsProjectEnvironment, DevopsProjectPipeline, DevopsRequestInfo, DocChkItemValidatedTarget, DocumentChecklistItem, EmailMessage, EmailTemplate, EngagementAttendee, EngagementChannelType, EngagementInteraction, EngagementSignal, EngagementTopic, EnhancedLetterhead, Event, ExtDataShare, ExtDataShareTarget, IdentityResolution, Image, InStoreLocation, Lead, ListEmail, LiveChatTranscript, Location, LocationAssortment, LocationUserAssignment, MarketSegment, MarketSegmentActivation, MktCalculatedInsight, MktDataTransform, MktMLModel, MktMLPredictionJob, MobileDeepLink, OperatingHours, OperatingHoursHoliday, Opportunity, Order, OrderAdjustmentGroup, OrderItem, OrderItemAdjustmentLineItem, OrderItemSpec, OrderSpec, OrderSpecAssortment, OrderSpecOrderItemSpec, Organization, OtherComponentTask, OutboundEngmtContentRsrc, OutgoingEmail, PartyConsent, PartyRoleRelation, Presentation, PresentationLinkedPage, PresentationPage, PresentationPartyAccess, Product2, ProductAvailabilityProjection, ProductCatalog, ProductCatalogQual, ProductCategory, ProductFulfillmentLocation, ProductInternalOrgUnit, ProductItem, ProductItemTransaction, ProductRequired, ProductTransfer, ProductUnitOfMeasure, ProfileSkill, ProfileSkillEndorsement, ProfileSkillUser, Promotion, PromotionChannel, PromotionPresentation, PromotionProduct, PromotionProductCategory, PromotionTactic, PromotionTacticProduct, PromotionTacticSpec, ReceivedDocument, ReceivedDocumentType, RecordAlert, RecordAlertActionableTarget, Report, RetailListingModule, RetailLocationGroup, RetailStore, RetailStoreGroupAssignment, RetailStoreKpi, RetailVisitKpi, Route, RoutePoint, Shift, Shipment, ShipmentItem, SignatureTask, SignatureTaskLineItem, Site, SocialPost, Solution, SourceCodeRepoProvider, SourceCodeRepository, SourceCodeRepositoryBranch, StoreActionPlanTemplate, StoreAssortment, StoreProduct, Task, Territory2Model, TimeSheet, TimeSheetEntry, TimeSheetEntrySpec, Topic, Tour, TradeDgtSgnSpecSet, TradeDgtSignatureSpec, TradePromSpecTacticSpec, TradePromotion, TradePromotionSpec, User, VehicleUserAssignment, Visit, VisitedParty, Visitor, WorkItem, WorkItemComponent, WorkItemComponentList, WorkOrder, WorkOrderLineItem

### IsAssetEnabled

**Type:** boolean

**Properties:** Create, Defaulted on create, Group

**Description:** The default value is 'false'.

### IsLatest

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether this is the latest version of the document (`true`) or not (`false`).

### IsMajorVersion

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort

**Description:** The default value is 'false'.

### MalwareScanDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The date the document was scanned for malware.

### MalwareScanStatus

**Type:** picklist

**Properties:** Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Indicates whether the document was scanned for malware and whether it's safe or malicious. Valid values are: `NotScanned`—The file hasn't yet been scanned for malware. This is the default value. `Scheduled`—The file scan is in progress. `Clean`—The file was scanned and doesn't contain malware. `Malicious`—The file was scanned and it contains malware. `Skipped`—The file can't be scanned because it's either larger than 100 MB or it's a Salesforce-generated file, such as a Content Note. `Failed`—The file wasn't scanned because of an error.

Possible values are:

-   `Clean`
-   `Failed`
-   `Malicious`
-   `NotScanned`
-   `Scheduled`
-   `Skipped`

### NegativeRatingCount

**Type:** int

**Properties:** Filter, Group, Nillable, Sort

**Description:** Read only. The number of times different users have given the document a thumbs down. Rating counts for the latest version are not version-specific. If Version 1 receives 10 thumbs-down votes, and Version 2 receives 2 thumbs-down votes, the NegativeRatingCount on Version 2 is 12. However, rating counts are not retroactive for prior versions. The NegativeRatingCount on Version 1 is 10.

### Origin

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort

**Description:** Possible values are: C —Content H —Chatter. The default value is 'C'.

Possible values are:

-   `C`
-   `H`

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** User

### PathOnClient

**Type:** string

**Properties:** Create, Filter, Nillable, Sort

**Description:** The complete path of the document. One of the fields that determines the FileType. Note Specify a complete path including the file extension in order for the document to be visible in the Preview tab.

### PositiveRatingCount

**Type:** int

**Properties:** Filter, Group, Nillable, Sort

**Description:** Read only. The number of times different users have given the document a thumbs up. Rating counts for the latest version are not version-specific. If Version 1 receives 10 thumbs-up votes, and Version 2 receives 2 thumbs-up votes, the PositiveRatingCount on Version 2 is 12. However, rating counts are not retroactive for prior versions. The PositiveRatingCount on Version 1 is 10.

### PublishStatus

**Type:** picklist

**Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort

**Description:** Possible values are: P —Public R —Private Library U —Upload Interrupted. The default value is 'U'.

Possible values are:

-   `P`
-   `R`
-   `U`

### Purpose

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Possible values are:

-   `FulfilledBadge`
-   `Icon`
-   `InitialBadge`

### RatingCount

**Type:** int

**Properties:** Filter, Group, Nillable, Sort

**Description:** Read only. Total number of positive and negative ratings.

### ReasonForChange

**Type:** string

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The reason why the document was changed. This field can only be set when inserting a new version (revising) a document.

### SharingOption

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Possible values are: A —Freeze Sharing Off R —Freeze Sharing On. The default value is 'A'.

Possible values are:

-   `A`
-   `R`

### SharingPrivacy

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Possible values are: N —Visible to Anyone With Record Access P —Private on Records. The default value is 'N'.

Possible values are:

-   `N`
-   `P`

### TagCsv

**Type:** textarea

**Properties:** Create, Nillable, Sort, Update

**Description:** Text used to apply tags to a content version via the API.

### TextPreview

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** A preview of a document.

### Title

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The title of a document.

### VersionData

**Type:** base64

**Properties:** Create, Nillable, Update

**Description:** The content or body of the note, which can include properly formatted HTML or plain text. When a document is uploaded or downloaded via the API, it should be base64 encoded (for upload) or decoded (for download). Any special characters within plain text in the Content field must be escaped. You can escape special characters by calling `content.escapeHtml4()`. This field can't be set for links. The maximum file size you can upload via the SOAP API is 50 MB. When a document is uploaded or downloaded via the API, it is converted to base64 and stored in VersionData. This conversion increases the document size by approximately 37%. Account for the base64 conversion increase so that the file you plan to upload is less than 50 MB after conversion. If a custom Apex download handler is active, this field is accessed from the API, and the download is not allowed, Salesforce will return a `CONTENT\_CUSTOMIZED\_DOWNLOAD\_EXCEPTION` error.

### VersionDataUrl

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** The URL used to fetch a file from the binary data endpoint. This field is only populated on direct queries to ContentVersion, and not when queried through a related object's foreign key to ContentVersion. If available, access preview images of a file by appending a `thumb` query parameter to this URL. Available `thumb` parameter values are: `THUMB720BY480` — corresponds to the `big-thumbnail` preview format `THUMB240BY180` — corresponds to the `thumbnail` preview format `THUMB120BY90` — corresponds to the `tiny-thumbnail` preview format See File Preview in the Connect REST API Developer Guide for additional details about file previews. This field can't be set for links.

### VersionNumber

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** The version number. The number increments with each version of the document, for example, 1, 2, 3.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[ContentVersionHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
