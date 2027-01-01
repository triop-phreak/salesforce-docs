---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac2bbc39b5e034571e105788ac282577695a920423ddc0ecde722f6f055f84d2
title: Object Support for CRM Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crm_unsupported_objects_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crm_unsupported_objects_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 459d487af7c26de59bff471f33aa3bcebe232aaa67dfe99d43bff647270e4a8d
description: When you create a Salesforce CRM data stream, the CRM connector doesn’t support the ingestion of all objects or object types from the connected CRM orgs. Use only supported objects and object types for your data stream.
products:
  - Data 360
release: "264"
---
# Object Support for CRM Data Streams

When you create a Salesforce CRM data stream, the CRM connector doesn’t support the ingestion of all objects or object types from the connected CRM orgs. Use only supported objects and object types for your data stream.

## Supported Objects

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Additional considerations can affect whether Data 360 can stream Salesforce CRM objects. See [CRM Connector Streaming](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_connector_streaming.htm&release=264.0.0&type=5 "Batch and stream processing handle data differently. Batch mode checks the data once at scheduled intervals of 10-15 minutes, and then processes and stores it in a Data Lake Object (DLO) that you can access. Streaming mode processes data with minimal latency, and reflects changes as soon as they're made in the org.") and [Troubleshooting CRM Connections](https://help.salesforce.com/s/articleView?id=data.c360_a_refresh_history.htm&release=264.0.0&type=5 "If you have trouble with creating, refreshing, or disconnecting a Salesforce CRM data stream, see these common issues.").

- Account
- AccountContactRelation
- Asset
- AuthorizationFormConsent
- AuthorizationFormText
- BriefcaseAssignment
- Campaign
- CareBarrier
- CareBarrierDeterminant
- CareBarrierType
- CareDeterminant
- CareDeterminantType
- CareDiagnosis
- CareObservation
- CareObservationComponent
- CarePerformer
- CarePreauth
- CarePreauthItem
- CareProgram
- CareProgramEligibilityRule
- CareProgramEnrolleeProduct
- CareProgramEnrollmentCard
- CareProgramProduct
- CareProgramProvider
- CareProgramTeamMember
- CareProviderFacilitySpecialty
- CareRegisteredDevice
- CareRequestDrug
- CareRequestItem
- CareSpecialty
- Case
- CaseHistory2
- ClinicalAlert
- ClinicalEncounter
- ClinicalEncounterFacility
- ClinicalEncounterIdentifier
- ClinicalEncounterProvider
- ClinicalEncounterReason
- ClinicalEncounterSvcRequest
- ClinicalServiceRequest
- CodeSetBundle
- CommSubscription
- CommSubscriptionChannelType
- CommSubscriptionConsent
- Contact
- ContactPointAddress
- ContactPointConsent
- ContactPointEmail
- ContactPointTypeConsent
- ContentDocument
- ContentDocumentLink
- ContentVersion
- Contract CoverageBenefit
- CoverageBenefitItem
- CoverageBenefitItemLimit
- DiagnosticSummary
- EmailMessage
- EngagementChannelType
- EnrollmentEligibilityCriteria
- Entitlement EventRelation
- HealthCareDiagnosis
- HealthcareFacility
- HealthCareProcedure
- HealthcareProvider
- HealthcareProviderSpecialty
- HealthCondition
- HealthConditionDetail
- Identifier Incident
- IncidentRelatedItem
- Individual
- IndividualApplication
- Lead
- Medication
- MedicationDispense
- MemberPlan
- OperatingHours
- Opportunity
- OpportunityContactRole
- OpportunityLineItem
- Order
- OrderItem
- PartyConsent
- PatientHealthReaction
- PatientImmunization
- PatientMedicalProcedure
- PatientMedicationDosage
- PersonLanguage
- PersonName
- PlanBenefit
- PlanBenefitItem
- Pricebook2
- Problem
- ProblemIncident
- Product2
- ProductAttribute
- ProductCategory
- PurchaserPlan
- PurchaserPlanAssn
- QuickText
- Quote
- QuoteLineItem
- Recommendation
- ReturnOrder
- ReturnOrderLineItem
- ServiceAppointment
- ServiceContract
- ServiceResource
- ServiceResourceSkill
- Skill Survey
- SurveyPage
- SurveyQuestion
- SurveyQuestionChoice
- SurveyQuestionResponse
- SurveyResponse
- SurveyVersion
- Task
- TaskRelation
- TimeSlot
- User
- WebStore
- WebStoreCatalog
- WorkOrder
- WorkOrderLineItem
- WorkType

## Unsupported Objects

- AcceptedEventRelation
- ApiEvent
- Attachment
- AuthProvider
- Announcement
- ApexPageInfo
- AppDefinition
- AppTabMember
- AuthSession
- BackgroundOperationResult
- BrandTemplate
- BulkApiResultEventStore
- CampaignMember
- CaseStatus
- CategoryNode
- ClientBrowser
- ColorDefinition
- ConnectedApplication
- ContentFolderItem
- ContentFolderMember
- ContentNote
- ContentWorkspace
- ContentWorkspaceDoc
- ContractStatus
- CorsWhitelistEntry
- CustomBrand
- CustomBrandAsset
- DashboardComponent
- DatacloudCompany
- DatacloudAddress
- DatacloudContact
- DatacloudDandBCompany
- DatamodelTaxonomy
- Datatype DataobjectCategory
- DocumentAttachmentMap
- EltExternalFile
- EltWorkflow
- EltWorkflowNode
- EltWorkflowJobHistory
- EdgeMartDatafile
- EmailDomainKey
- EmailServicesAddress
- EmailServicesFunction
- EmailTemplate
- EmailServicesAddress
- EnvironmentHub
- EnvironmentHubInvitation
- EnvironmentHubMember
- EmbeddedServiceDetail
- EmbeddedServiceLabel
- EntityDefinition
- EntityParticle
- EntitySubscription
- EventBusSubscriber
- EventWhoRelation
- ExternalSocialAccount
- ExpressionSetview
- ExternalEncryptionRootKey
- FeedAttachment
- FeedComment
- FeedItem
- FeedRevision
- FeedPollChoice
- FeedPollVote
- FieldDefinition
- FileAction
- FileEventStore
- FlowDefinitionView
- FlowVariableView
- FlowVersionView
- FormulaFunction
- FormulaFunctionAllowedType
- FormulaFunctionCategory
- IdeaComment
- IdentityProviderEventStore
- IdentityVerificationEvent
- IconDefinition
- JournalReason
- KnowledgeArticle (use Knowledge\_\_ka)
- KnowledgeArticleVersion (use Knowledge\_\_kav)
- LightningUriEvent
- ListViewChartInstance
- ListViewEvent
- LoginAsEvent
- LoginEvent
- LoginIp
- LogoutEvent
- MktDatamodelObject
- OauthToken
- OrderItemType
- OrderStatus
- OrgWideEmailAddress
- OutboundField
- OwnerChangeOptionInfo
- PackageLicense
- PartnerNetworkSyncLog
- PartnerRole
- PermissionSetEventStore
- PicklistValueInfo
- PlatformAction
- PlatformEventUsageMetric
- Publisher
- PromotionRuleTemplate
- QuoteLineItemAttribute
- RecentChangeSignal
- RecentlyViewed
- RelatedListColumnDefinition
- RelatedListDefinition
- ReportEvent
- SelfServiceUser
- ServiceAppointmentStatus
- SocialPersona
- SocialPost
- SocialPostFeed
- SolutionStatus
- SsoUserMapping
- SvcCatalogFilterCriteria
- TabDefinition
- TaskPriority
- TaskStatus
- TaskWhoRelation
- ThirdPartyAccountLink
- TopicAssignment
- UnifiedActivity
- UriEvent
- UserAppMenuItem
- UserLogin
- UserPackageLicense
- UserPermissionAccess
- UserRecordAccess
- UserSetupEntityAccess
- Vote
- WebLink
- WebLinkLocalization
- WorkOrderLineItemStatus
- WorkOrderStatus

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note The [TenantEnrichedUsageEvent data lake object (DLO)](https://help.salesforce.com/s/articleView?id=xcloud.wallet_teue_reference.htm&language=en_US) is available in sandbox orgs. Because consumption cards are tied strictly to production orgs, you can view the consumption data for both sandbox and production orgs only in a production org, on the Digital Wallet **Consumption Cards** tab.

These object types and derived fields aren't supported.

## Unsupported Object Types

- Big Objects — `__b`
- Setup Objects
- Current CDP Objects — `__dll`, `__dlm`
- External Objects — `__x`
- History Objects

## Unsupported History Objects

You can ingest into Data 360 history objects representing historical information about a CRM object changes, see instructions in [Create a Salesforce CRM Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&language=en_US). Data 360 can’t ingest these history objects.

- ActivityFieldHistory
- CrossOrgLimitUsageHistory
- DeviceHistory
- EngagementHistory
- ForecastItemHistory
- KnowledgeEventHistory
- KnowledgeKeywordSearchEventHistory
- KnowledgeKeywordSearchHistory
- KnowledgeSearchEventHistory
- KnowledgeViewEventHistory
- KnowledgeVoteEventHistory
- LocationTrackingHistory
- NetworkUserHistory
- OrganizationExportHistory
- OrganizationHistory
- OrganizationStatusHistory
- ReadOnlyLoginHistory
- RecordActionHistory
- SandboxHistory
- SearchTermHistory

## Unsupported Derived Fields

You can ingest these derived fields in batch mode only, not in streaming mode.

 
| Object | Derived Fields |
| --- | --- |
| Account | ActivityMetric, ActivityMetricRollup, ActivityMetricRollup, ChannelProgramLevelName, ChannelProgramName, CompareName, CompareSite, ConnectionReceived, ConnectionReceivedDate, ConnectionSent, ConnectionSentDate, CssLastLoginDate, HasPrivacyHold, IsBuyer, IsCssEnabled, IsCustomerPortal, IsPartner, IsPersonAccount, OrgAdjustedTodaysDate, OrgId, OrgNumLicenses, OrgStatus, OrgTimeZoneSidKey, OwnerAlias, PersonActionCadence, PersonActionCadenceAssignee, PersonActionCadenceState, PersonActiveTrackerCount PersonFirstCallDateTime, PersonFirstEmailDateTime, PersonScheduledResumeDateTime, PhotoUrl, Territories Tier |
| AccountContactRelation | Division, Name |
| AccountContactRole | AccIdConIdFormula, AccIdIsPrimIdFormula |
| ActionCadence | FolderNameIsWaitAllowedBeforeDaisyChain, NameLower,TotalSteps |
| ActionCadenceStep | AllEmailsBouncedCount, AllEmailsDeliveredCount, AllEmailsSentCount, AllTotalCallsCount, HasVariant, IsOrphan, IsScreenFlowActive, IsStepAutomationActive, ScreenFlowReference, StepAutomationReference, TypeDetail, DayGroup, SubCadenceName |
| ActionCadenceStepTracker | IsActionTaken, SecondsOverdue, StateStepTypeFormula, UniquenessCheck |
| ActionCadenceTracker | IsTrackerActive, UniquenessCheck |
| AppExtension | ManageableState |
| Asset | AssetLevel, Availability, ProductCode, ProductDescription, ProductFamily, ProductIsArchived, Reliability, StockKeepingUnit |
| AuthorizationFormConsent | Party |
| BriefcaseDefinition | FullName, ManageableState, Metadata |
| CallTemplate | NameLower, TotalCalls |
| Campaign | ShowCampMembChart, Tenant |
| CampaignMember | City, CompanyOrAccount, Country, Description, DoNotCall, Email, Fax, FirstName, HasOptedOutOfEmail, HasOptedOutOfFax, LastName, LeadOrContact, LeadOrContactOwner, LeadSource, MilestoneStatus, MilestoneStatusIcon, MobilePhone, Name, Phone, PostalCode, RecordType, Salutation, State Street, Title, Type |
| CampaignMemberStatus | Label |
| CandidateAnswer | CandidateAnswerIndexFormula |
| CartDeliveryGroup | CartDeliveryGroupIdOrIsDefault, GrandTotalAmount, TotalAdjustmentAmount, TotalAdjustmentTaxAmount, TotalAmount, TotalChargeAmount, TotalChargeTaxAmount, TotalProductAmount TotalProductTaxAmount, TotalTaxAmount |
| CartItem | BasisTransactionItem, CartItemByDeliveryGroupAndType, DerivedNetUnitPrice, EndDate, GrossAdjustmentAmount, NetAdjustmentAmount, ObligatedAmount, ParentSalesTransactionItem, PeriodBoundary, PeriodBoundaryDay, PeriodBoundaryStartMonth, PricebookEntry, PricingTransactionType, ProFormaBillingPeriodAmount, ProrationPolicy, StartDate, StartingPriceTotal, StartingUnitPriceSource, StockKeepingUnit, TotalAdjustmentDistAmount, TotalAmount, TotalLineGrossAmount, TotalLineNetAmount, TotalPriceTaxAmount, TotalPromoAdjustmentTaxAmount, TotalTaxAmount |
| CaseMilestone | StartDate, SlaProcess, IsCompleted, IsViolated, IsPaused, TimeRemainingInMins, TimeRemainingInHrs, TimeRemainingInDays, ElapsedTimeInMins, ElapsedTimeInHrs, ElapsedTimeInDays, TimeSinceTargetInMins, TimeSinceTargetInHrs, TimeSinceTargetInDays, StoppedTimeInMins, StoppedTimeInHrs, StoppedTimeInDays, ActualElapsedTimeInMins, ActualElapsedTimeInHrs, ActualElapsedTimeInDays |
| CartItemPriceAdjustment | TotalGrossAmount, TotalNetAmount, TotalTax |
| CartValidationOutput | TypeLevel |
| Case | ClosedOnCreate, Comments, ConnectionReceived, ConnectionReceivedDate, ConnectionSent, ConnectionSentDate, ContactEmail, ContactFax, ContactMobile, ContactPhone, CreatedByAlias, CreatorFullPhotoUrl, CreatorName, CreatorSmallPhotoUrl, EscalationDateTime, HasCssComments IsSelfClosed, IsVisibleInCss, LastModifiedByAlias, MilestoneStatus, MilestoneStatusIcon, RuleFilter |
| ChangeRequest | StatusCode |
| CommSubscriptionConsent | Party |
| Contact | AccountName, ActionCadence, ActionCadenceAssignee, ActionCadenceState, ActiveTrackerCount, ActivityMetric, ActivityMetricRollup, ConnectionReceived, ConnectionReceivedDate, ConnectionSent, ConnectionSentDate, EngagementMap, EngagementScore, FirstCallDateTime, FirstEmailDateTime, HasPrivacyHold, IsEmailBounced, IsPriorityRecord, LastActivityDate, PhotoUrl, ReportsToName, ScheduledResumeDateTime |
| ContactPointConsent | Party |
| ContentDocument | ContentSize, Description, FileExtension, FileType, Name, SharingOption, SharingPrivacy |
| ContentVersion | Checksum, FileExtension, IsAssetEnabled, IsEncrypted, Name, TagCsv, VersionData, VersionDataUrl, VersioningPolicy |
| Contract | ActivityMetric, ActivityMetricRollup, CustomerExpirationNoticeDate, HasPurchaseRule, OwnerExpirationNoticeDate, TotalPaid |
| ContractLineItem | ListPrice, Product2, Status, StatusIndicator, Subtotal, TotalPrice |
| CryptoTransactionEnvelope | SignaturesCompleted |
| CustomEntityDataTemplate | Comments, ConnectionReceived, ConnectionReceivedDate, ConnectionSent, ConnectionSentDate |
| DocumentFeature | DocumentFeatureIndexFormula |
| EinsteinAnswerFeedback | AnswerTypeFormula |
| EmailMessage | AttachmentIds, From, IsOpened, LargeBody, Name, ValidatedFromAddress |
| EmailTemplate | B2bmkSpamComplaintRate, B2bmktClickThroughRate, B2bmktClickToOpenRatio, B2bmktDeliveryRate, B2bmktOpenRate, B2bmktOptOutRate, B2bmktTotalDelivered, B2bmktUniqueClickThroughRate, ControllerKey, ControllerType, DeliveryRate, EntityType, FolderName, FullName, HasSalesforceFiles, IsBuilderContent, ManageableState, Metadata, NameNorm, TotalDelivered, TotalSent |
| EngagementInteraction | MappedState |
| Entitlement | Status, StatusIndicator |
| Event | ArchivedDate, Attendees, DueDate, Email, EndDate, EndDateTime, EventSubtype, IsArchived, IsRecurrence2, IsRecurrence2Exception, MasterEvent, Organizer, Phone, Recurrence2PatternStartDate, Recurrence2PatternTimeZone, StartDateTime |
| EventRelayConfig | FullName, ManageableState, Metadata |
| Expense | Subtotal, TotalPrice |
| ExternalDataSource | ApiKey, FullName, ManageableState, Metadata |
| FieldServiceMobileSettings | ManageableState |
| FtestGrandChild | EffectiveDate |
| FtestMain | DerivedField192, DerivedFieldPre192, DerivedText, Formula, FormulaWithIdRef, LeadUnique |
| Incident | MilestoneStatus, StatusCode |
| IncidentRelatedItem | UniqueKeyIndex |
| Individual | HasPrivacyHold, PartyType |
| IndividualApplication | AcademicTerm, ApplicantEmail, ApplicantPhone, DecisionReleaseDate, DueDate, LearningProgram |
| LandingPage | FormErrorRate, FormSubmissionRate |
| Lead | ActionCadence, ActionCadenceAssignee, ActionCadenceState, ActiveTrackerCount, ActivityMetric, ActivityMetricRollup, Campaign, CampaignMemberStatus, ConnectionReceived, ConnectionReceivedDate, ConnectionSent, ConnectionSentDate, CreatedByID, EngagementMap, EngagementScore, FirstCallDateTime, FirstEmailDateTime, HasPrivacyHold, InternalSource, IqScore, IsPriorityRecord, LastModifiedByID, PhotoUrl, ScheduledResumeDateTime, ScoreIntelligence |
| LearningItemProgress | DaysInProgress, OutcomeProgressPercent, OverallStatus, ProgressStatus |
| ListEmail | ClickThroughRate, ClickToOpenRatio, DeliveryRate, OpenRate, OptOutRate, SpamComplaintRate, TotalDelivered, UniqueClickThroughRate |
| LiveChatTranscript | Abandoned, ChannelType, ChatDuration, WaitTime |
| LoanApplicantEmployment | MonthlyTotalIncomeAmount |
| LoanApplicationFinancial | CashFromOrToBorrowerAmt, LoanAmount, TotalCashDueFromBorrower, TotalCredit, TotalEstPaymentAmt, TotalMortgageLoanAndCreditAmt, TotalMortgageLoansAmount |
| Macro | FolderName |
| ManagedContentVariant | HasLocks, IsPrimary, IsPublished, VersionNumber |
| MarketSegment | MarketSegmentType |
| MarketingForm | ErrorRate, SubmissionRate |
| Opportunity | ActivityMetric, ActivityMetricRollup, AgeInDays, ConnectionReceived, ConnectionReceivedDate, ConnectionSent, ConnectionSentDate, Fiscal, HasOpenActivity, HasOverdueTask, HasUnlikelyToCloseInsight, IqScore, IsPriorityRecord, LastActivityInDays, LastStageChangeInDays, OpportunityScore, Pricebook, PushCount, TopInsight |
| OpportunityContactRole | IsPrimary |
| OpportunitySplit | EffectiveDate, SplitAmount, UserUniqueToSplitType |
| Order | AccountNumber, ContractEndDate, ContractName, GrandTotalAmount, TotalAdjDeliveryAmtWithTax, TotalAdjProductAmtWithTax, TotalAdjustmentAmount, TotalAdjustmentDistAmount, TotalDeliveryAdjDistAmtWithTax, TotalListAmount, TotalProductAdjDistAmtWithTax, TotalProductAmount |
| OrderItem | AdjustedLineAmtWithTax, BillingFrequency, Contract, IsReductionOrder, OriginalOrder, OriginalOrderActivatedDate, OriginalOrderItemQuantity, OriginalOrderShippingAddress, ParentOrderItem, ProductCode, RoundedLineAmtWithTax, StockKeepingUnit, SubscriptionTerm, TotalAdjustmentAmtWithTax, TotalAdjustmentDistAmtWithTax, TotalAmtWithTax, TotalLineAdjustmentAmtWithTax, TotalPrice |
| PricebookEntry | ActivePriceAdjustmentQuantity, Name, ProductCode, StandardPrice |
| Problem | StatusCode |
| ProcessInstance | ElapsedTimeInDays, ElapsedTimeInHours, ElapsedTimeInMinutes |
| ProcessInstanceStep | ElapsedTimeInHours, ElapsedTimeInMinutes |
| Product2 | ConnectionReceived, ConnectionReceivedDate, ConnectionSent, ConnectionSentDate, SpecificationType |
| ProductConsumed | IsProduct2Serialized, ListPrice, Product2, ProductName, QuantityUnitOfMeasure, Subtotal, TotalPrice |
| ProductItem | IsProduct2Serialized, ProductName, UniqueConstraint |
| ProductRequired | ParentRecordType, ProductName |
| ProductTransfer | CanUpdateIsReceived, IsProduct2Serialized, Product2TransferRecordMode, ProductRequest, ReturnOrder, ShipmentExpectedDeliveryDate, ShipmentStatus, ShipmentTrackingNumber, ShipmentTrackingUrl |
| QuickText | FolderName |
| Quote | Account, CanCreateQuoteLineItems, Discount, EffectiveDate, GrandTotal, TotalAdjustmentAmount, TotalAdjustmentDistAmount, TotalListAmount, TotalPriceWithTax, TotalProductAmount |
| QuoteLineItem | EffectiveDate, HasSchedule, ListPrice, ObligatedAmount, ParentQuoteLineItem, PricingTerm, PricingTermUnit, ProFormaBillingPeriodAmount, ProductCode, SalesItemType, SellingModelType, StockKeepingUnit, SubscriptionTermUnit, Subtotal, TotalAdjustmentDistAmount, TotalPrice, TotalPriceWithTax |
| Recommendation | ActionReference, IsActionActive |
| RecommendationReaction | ContextRecordIdStr, ContextRecordType, OnBehalfOfIdStr, OnBehalfOfType, TargetActionIdStr, TargetActionType, TargetIdStr, TargetType |
| RegulatoryCode | IsActive |
| RegulatoryCodeViolation | DaysOpen |
| ReturnOrder | GrandTotalAmount, TotalDeliveryAdjustAmtWithTax, TotalDeliveryAmtWithTax, TotalFeeAdjustAmtWithTax, TotalFeeAmtWithTax, TotalProductAdjustAmtWithTax, TotalProductAmtWithTax |
| ReturnOrderLineItem | TotalAdjustmentAmountWithTax, TotalAmount, TotalLineAmountWithTax, TotalPrice, TotalTaxAmount |
| ServiceAppointment | ParentRecordStatusCategory, ParentRecordType |
| ServiceContract | Discount, GrandTotal, Status, StatusIndicator |
| ServiceReport | Date, FooterHeight, HeaderHeight, Type |
| ServiceReportLayout | ManageableState |
| SkillRequirement | MandatorySkillRequirement |
| SocialPost | TruncatedContent |
| Task | ArchivedDate, ConnectionReceived, ConnectionReceivedDate, ConnectionSent, ConnectionSentDate, DueDate, Email, IsArchived, IsHighPriority, IsRecurrence2, IsRecurrence2Exception, Phone, PrioritySortOrder, Recurrence2PatternStartDate, Recurrence2PatternTimeZone, TaskSubtype |
| Territory2AlignmentLog | StatusT2Formula |
| TimeSheet | TotalDurationInHours |
| TransactionJournal | CreditAmount, DebitAmount |
| User | BadgeText BannerPhoto, BannerPhotoUrl, CurrentStatus, DataStorageUsage, FileStorageUsage, FullPhotoUrl, HasAccessCoreServiceProtection, HasActivateMultiCurrency, HasActivateSkinnyTables, HasAdvancedDevDiagnostics, HasApexDiagnostics, HasAppRouter, HasBulkSignup, HasCreateAnalyticsMasterApp, HasDeepSeaTokenizerAccess, HasDefenseIntegration, HasDeleteCleanupOrg, HasDevDiagnostics, HasEditApiPermission, HasEditLicenses, HasEditLoginMessages, HasEditOrgStatus, HasEditPartnerIdentifier, HasEditPartnerInfo, HasEditTrialUserRestricted, HasEditUserFields, HasEditUserRestricted, HasEnableDots, HasGridforceOps, HasHeapDumpGenerator, HasHideSetup, HasHttpTracesViewer, HasInspectOm, HasLockUsersAndKillSessions, HasLoginAsUsers, HasMakeBtUsersUber, HasManageAnalyticsBlacktab, HasManageBtUsers, HasManageCoreServiceProtection, HasManageCustomIndexes, HasManageDataExportScheduling, HasManageImportQueue, HasManageOrgDomains, HasManagePackaging, HasManagePerfDiagnostics, HasManagePods, HasManageProvisioning, HasManageSearch, HasManageServiceCloudRealtime, HasManageSites, HasMassUpdateOrgPerms, HasMobileLoginAs, HasMultiNodeDiagnostics, HasOrgMigration, HasOrgSplit, HasOverrideConfiguration, HasOverrideSecuritySettings, HasPremierAdministrator, HasProductManagerRestricted, HasQaDiagnostics, HasRollups, HasRunPhysicalDelete, HasRunSqlInBlackTab, HasSecurityOps, HasSignupInstanceMapping, HasSplunkTokenizerAccess, HasSupportDiagnostics, HasUiDiagnostics, HasViewProvisioningResults, IsBadged, IsCheckoutEnabled, IsExtIndicatorVisible, IsPartner, IsPortalEnabled, IsPrmSuperUser, IsSelfServiceUser, LockoutDate, MediumBannerPhotoUrl, MediumPhotoUrl, NeedsNewPassword, OutOfOfficeMessage, PasswordAnswer, PasswordExpirationDate, PasswordMd5, PasswordQuestion, PasswordQuestionType, PasswordResetAttempt, PasswordResetLockoutDate, PasswordResetType, PasswordSha256, PortalRole, ProfileLicenseType, ProfilePhoto, SfdcAdminUser, SmallBannerPhotoUrl, SmallPhotoUrl, StorageUsage, WirelessTrialExpirationNotifyDate, YubiKeySerialNumber, YubiKeyStatus |
| WebCart | CartByAccountStatusAndStore, CartByStoreAccountOwner, CartByStoreAndAccount, CartByStoreAndOwner, GrandTotalAmount, TotalAdjustmentDistAmount, TotalAmount, TotalAmountAfterAllAdjustments, TotalTaxAmount, UniqueCartByStatus |
| WebCartAdjustmentGroup | TotalAmountWithTax |
| WorkOrder | Discount, GrandTotal, MilestoneStatus, MilestoneStatusIcon, ReturnOrder, ServiceAppointmentCount |
| WorkOrderLineItem | ListPrice ReturnOrder, ServiceAppointmentCount, Subtotal, TotalPrice |
| WorkPlan | ParentRecordType |
| WorkStep | ParentRecordType, WorkPlanExecutionOrder |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Refer to the [list of standard objects for the Salesforce Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm). The values in Salesforce CRM objects and object fields may not always match the standard values in Data 360. This is because in Salesforce CRM, special user-specific fields, such as [Account.LastViewedDate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm) and [Account.LastViewedDate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_case.htm), vary between users.