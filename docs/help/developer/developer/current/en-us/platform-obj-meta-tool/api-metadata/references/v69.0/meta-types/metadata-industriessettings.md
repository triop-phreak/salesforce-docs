---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58248cd06e378c1e612d8b892ab0fa26e12f721c9cf2f0495fbbd1b6d9e19af5
title: IndustriesSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-industriessettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-industriessettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d0f76b421367ce78476754ae45db8a18747fdbf3a39ab5d70769b49d0e3ec59
products:
  - Salesforce Platform
---

# IndustriesSettings

Represents settings for industries verticals such as Financial Services Cloud, Consumer Goods Cloud, Public Sector Solutions, Education Cloud, Salesforce Scheduler, Life Sciences Cloud, and Health Cloud.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this metadata type’s name.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for more details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

IndustriesSettings are stored in a single file named `Industries.settings` in the `settings` directory.

## Version

Industries settings are available in API version 47.0 and later.

Industries settings for Public Sector Solutions features are available in API version 57.0 and later.

## Special Access Rules

Settings are specific to an industry vertical and are only available to customers with org editions where the vertical is enabled.

Users need the FSC Insurance permission set to access the settings available in editions with Financial Services Cloud.

## Fields

### allowBenefitAssignmentWithInactiveProgramEnrollment

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Applies to Financial Services Cloud. Indicates whether benefit assignment is allowed when the associated program enrollment is inactive. The default is `false`.

### allowMultipleProducersToWorkOnSamePolicy

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether multiple producers can be assigned to the same insurance policy. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### appointmentDistributionOrgPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** Applies to Salesforce Scheduler. Indicates whether to schedule appointments for service resources based on appointment distribution (`true`) or not (`false`). The default value is `false`.

### brwrCntctFrExtrnlSrcsPref

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether borrower contact information can be sourced from external systems (`true`) or not (`false`). When enabled, this setting allows the system to retrieve and update borrower contact details from integrated external data sources. The default value is `false`.

### captureResourceUtilizationOrgPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** Applies to Salesforce Scheduler. Indicates whether to use a background process to calculate the usage of service resources from service appointments (`true`) or not (`false`). The default value is `false`.

### clctnAndRecoveryAgntPref

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the Collections and Recovery Agent feature is enabled for your org (`true`) or not (`false`). When enabled, this feature allows users to manage debt collection processes and recovery workflows. The default value is `false`.

### collDialerCampaignPref

- **Type:** boolean
- **Required:** No

### collectionAsaAgentPref

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the Collection as an Agent preference is enabled for your org (`true`) or not (`false`). This setting controls collection agent capabilities and workflows. The default value is `false`.

### createCustomerPropertyFromLAProperty

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. When importing loan application data, indicates whether to create a customer property record from a loan application property record to represent the new home.

### createFinancialAccountFromLAAsset

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. When importing loan application data, indicates whether to create financial account records from the assets listed in the loan application.

### createFinancialAccountFromLALiability

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. When importing loan application data, indicates whether to create financial account records from the liabilities listed in the loan application.

### createFinancialAccountsFromLAFinancials

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. When importing loan application data, indicates whether to create a financial account record that represents the mortgage loan.

### createFinancialAccountsFromLAProperty

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. When importing loan application data, indicates whether to create a financial account record from the loan application property to represent the new home.

### createFSCAssetFromLAAsset

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. When importing loan application data, indicates whether to create asset records from the assets listed in the loan application.

### createFSCAssetFromLAProperty

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. When importing loan application data, indicates whether to create an asset record from a loan application property record to represent the new home that was acquired.

### createFSCLiabilityFromLAFinancial

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. When importing loan application data, indicates whether to create a liability record from a loan application property record to represent the new mortgage loan.

### createFSCLiabilityFromLALiability

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. When importing loan application data, indicates whether to create liability records from the liabilities listed in the loan application.

### disableGiftCommitmentScheduleValidations

- **Type:** boolean
- **Required:** No

### disableGiftCommitmentValidations

- **Type:** boolean
- **Required:** No

### disableGiftTransactionValidations

- **Type:** boolean
- **Required:** No

### enableAcademicInsightsAI

- **Type:** boolean
- **Required:** No

### enableAcademicOperations

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Applies to Education Cloud. Indicates whether Academic Operations is enabled in Salesforce (true) or not (false). The default is `false`. Available in API version 59.0 and later in Developer, Enterprise, Performance and Unlimited editions.

### enableAccessToMasterListOfCoverageTypes

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether insurance agents can access the main list of coverage types. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableAccountBasedSharing

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable Account-Based Sharing to control data access based on account ownership.

### enableAccountScoreEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether Account Scoring is enabled for your org (`true`) or not (`false`). When enabled, this feature provides scoring and rating capabilities for financial services accounts, helping relationship managers prioritize engagement and identify growth opportunities. The default value is `false`.

### enableActionableList

- **Type:** boolean
- **Required:** No

### enableActionableListDMO

- **Type:** boolean
- **Required:** No

### enableActionableListOrgPref

- **Type:** boolean
- **Required:** No

### enableActionPlanTaskComment

- **Type:** boolean
- **Required:** No

### enableAdvancedScheduling

- **Type:** boolean
- **Required:** No

### enableAdvancementGenAI

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Applies to Education Cloud. Indicates whether Advancement Generative AI features are enabled for Education Cloud. The default is false. Available in API version 64.0 and later in Developer, Enterprise, Performance and Unlimited editions.

### enableAdverseEvents

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether Adverse Events and its data model is enabled for your org (`true`) or not (`false`). The default value is `false`.

### enableAdvisingAgent

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Applies to Education Cloud. Indicates whether the Advising Agent feature is enabled for Education Cloud. The default is false. Available in API version 64.0 and later in Developer, Enterprise, Performance and Unlimited editions.

### enableAdvisingSummaryAI

- **Type:** boolean
- **Required:** No

### enableAIAccelerator

- **Type:** boolean
- **Required:** No

### enableAIPoweredOrigWkstPref

- **Type:** boolean
- **Required:** No

### enableAIRelaResearchOrgPref

- **Type:** boolean
- **Required:** No

### enableAlumniRelations

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Applies to Education Cloud. Indicates whether Alumni Relations is enabled (true) or not (false). The default is `false`. Available in API version 59.0 and later in Developer, Enterprise, Performance and Unlimited editions.

### enableAnyResourceTypeOrgPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Applies to Salesforce Scheduler. Indicates whether to enable Salesforce Scheduler to consider service resource records with Agent resource type (`true`) or not (`false`). Before enabling this setting, create a service resource record as Main for each user, or update one of the service resource records as Main for each user. The default value is `false`.

### enableAppAlerts

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable in-app alerts and notifications.

### enableAppFrmAnywhereOrgPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Applies to Salesforce Scheduler. Indicates whether to use engagement channels for setting up shifts, work types, and booking a service appointment (`true`) or not (`false`). The default value is `false`. See the [prerequisites](https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_for_using_engagement_channels.htm&type=5) before you enable this setting.

### enableAppInviteOrgPref

- **Type:** boolean
- **Required:** No

### enableApplnDecStdSharing

- **Type:** boolean
- **Required:** No

### enableAppMaterialsProtection

- **Type:** boolean
- **Required:** No

### enableAppraisalMgmt

- **Type:** boolean
- **Required:** No

### enableAuthorizationCustomSharingPCU

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Health Cloud. Indicates whether to enable custom sharing to give your users access to view and manage electronic consent forms. Users with a Customer Community Plus license can share Authorization Form Texts and Data Use Purpose records with Accounts, Contracts, and Users specified in the Information Authorization Request record.

### enableAutoApprovePASetting

- **Type:** boolean
- **Required:** No

### enableAutoComplaintSummaryPref

- **Type:** boolean
- **Required:** No

### enableAutoIdentifyDocAITemplates

- **Type:** boolean
- **Required:** No

### enableAutoSaveMcgAssmtSetting

- **Type:** boolean
- **Required:** No

### enableAWSTextractAnalyzeIDPref

- **Type:** boolean
- **Required:** No

### enableAWSTextractQueriesPref

- **Type:** boolean
- **Required:** No

### enableAWSTextractTablesPref

- **Type:** boolean
- **Required:** No

### enableB2B

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether Business-to-Business (B2B) capabilities are enabled for Financial Services Cloud (`true`) or not (`false`). When enabled, this feature provides tools and data models for managing B2B financial services relationships, including business accounts, commercial lending, and corporate banking. The default value is `false`.

### enableB2BAccountPlan

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether B2B Account Planning is enabled for your org (`true`) or not (`false`). This feature enables relationship managers to create and manage strategic account plans for business clients, including growth strategies, cross-sell opportunities, and relationship mapping. The default value is `false`.

### enableB2BEinstein

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether Einstein AI features for B2B Financial Services are enabled for your org (`true`) or not (`false`). This feature provides AI-powered insights, recommendations, and predictive analytics for B2B financial services relationships. The default value is `false`.

### enableB2BRMAgent

- **Type:** boolean
- **Required:** No

### enableBatchIDExtractAndTransform

- **Type:** boolean
- **Required:** No

### enableBatchIntelligentDocExtrctPref

- **Type:** boolean
- **Required:** No

### enableBehavioralHealthAppPref

- **Type:** boolean
- **Required:** No

### enableBenefitAndGoalSharingPref

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Public Sector Solutions Features. Indicates whether the benefit and goal sharing feature is enabled for your org. The default is `false`. Available in editions where Public Sector Solutions is enabled.

### enableBenefitManagementPreference

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Public Sector Solutions Features. Indicates whether the program and benefit management feature is enabled for your org. The default is `false`. Available in editions where Public Sector Solutions is enabled.

### enableBlockResourceAvailabilityOrgPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Applies to Salesforce Scheduler. Indicates whether Salesforce Scheduler service appointments are added to users' Salesforce calendars. For example, if set to `false`, users don’t see their service appointments on their calendars. The default is `false`. This setting is used in Financial Services Cloud.

### enableBusinessHierarchyPref

- **Type:** boolean
- **Required:** No

### enableBusinessMessenger

- **Type:** boolean
- **Required:** No

### enableBypassPgmEnrlCrdnlty

- **Type:** boolean
- **Required:** No

### enableCalculationDetail

- **Type:** boolean
- **Required:** No

### enableCalculationUsingParentPolicyOnly

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the policy premiums are calculated by using only the parent policy's premium (`true`) or not (`false`). Use this for hierarchical policies where premiums are stored at different levels. The default value is `false`.

### enableCallReportAdminContextPref

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether admins can configure the Account Interactions component and use a component attribute to control whether end users can view data on the component with admin privileges (`true`) or not (`false`). The default is `false`.

### enableCandidateMatching

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Health Cloud. Indicates whether to enable Candidate Matching to automatically match candidates to clinical trials.

### enableCapacitySchedulingPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Applies to Salesforce Scheduler. Indicates whether users can use capacity-based scheduling (`true`) or not (`false`). Use capacity-based scheduling to control the number of appointments that can be scheduled for a given shift and type of work. See the [prerequisite](https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_capacity_based_scheduling.htm) before you enable this setting.

### enableCareGapPrefSetting

- **Type:** boolean
- **Required:** No

### enableCareMgmtSlackAccess

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Applies to Health Cloud. Indicates whether Care Coordination for Slack app is enabled for your org (`true`) or not (`false`).

### enableCarePlansPreference

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Applies to Public Sector Solutions Features. Indicates whether the care plan feature is enabled for your org. The care plan feature lets you create and edit care plans. The default is `false`. Available in editions where Public Sector Solutions is enabled.

### enableCareTaskSharingSetting

- **Type:** boolean
- **Required:** No

### enableCaseProceedingsPref

- **Type:** boolean
- **Required:** No

### enableCaseReferralPref

- **Type:** boolean
- **Required:** No

### enableCBSFAnyWordSearch

- **Type:** boolean
- **Required:** No

### enableCdpSalesExcellence

- **Type:** boolean
- **Required:** No

### enableCdsAppFormProdSiteUsers

- **Type:** boolean
- **Required:** No

### enableCdsAppFormSiteUsers

- **Type:** boolean
- **Required:** No

### enableCdsApplicationForm

- **Type:** boolean
- **Required:** No

### enableCdsApplicationFormProduct

- **Type:** boolean
- **Required:** No

### enableCdsAssetDataSharingParticipant

- **Type:** boolean
- **Required:** No

### enableCdsAssetDataSharingParticipantExprc

- **Type:** boolean
- **Required:** No

### enableCdsBusinessOperProc

- **Type:** boolean
- **Required:** No

### enableCdsCmplControl

- **Type:** boolean
- **Required:** No

### enableCdsCmplPolicy

- **Type:** boolean
- **Required:** No

### enableCdsDeleteCOPRecordByParentOwner

- **Type:** boolean
- **Required:** No

### enableCdsPartyProfile

- **Type:** boolean
- **Required:** No

### enableCdsPartyProfileSiteUsers

- **Type:** boolean
- **Required:** No

### enableCdsRegulation

- **Type:** boolean
- **Required:** No

### enableCdsValidationProc

- **Type:** boolean
- **Required:** No

### enableChurnPredictionRT

- **Type:** boolean
- **Required:** No

### enableClaimMgmt

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the recording and processing of the first loss notifications and managing claim participants, coverages, and settlements are enabled (`true`) or not (`false`). The default value is `false`.

### enableClauseGenerationPref

- **Type:** boolean
- **Required:** No

### enableClinicalDataModel

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** Applies to Health Cloud. Indicates whether Clinical Data Model is enabled for your org (`true`) or not (`false`). The default is `false`.

### enableCmplControlTestPref

- **Type:** boolean
- **Required:** No

### enableCmplLogUseUserLocale

- **Type:** boolean
- **Required:** No

### enableCmplntMgmtSklCoCmtyPref

- **Type:** boolean
- **Required:** No

### enableCmplStatusTransValidation

- **Type:** boolean
- **Required:** No

### enableCollectionFLowOps

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether Collection Flow Operations are enabled for your org (`true`) or not (`false`). When enabled, this feature provides automated workflows for managing collection processes, including dunning, payment plans, and recovery actions. The default value is `false`.

### enableCollectionRiskScoringCFE

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether Collection Risk Scoring with Credit and Financial Engine is enabled for your org (`true`) or not (`false`). This feature enables AI-powered risk assessment for collection accounts to prioritize recovery efforts. The default value is `false`.

### enableCollectionTimeline

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the Collection Timeline feature is enabled for your org (`true`) or not (`false`). When enabled, users can view a chronological timeline of collection activities, communications, and payment history for accounts in collections. The default value is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableComparisonViewAI

- **Type:** boolean
- **Required:** No

### enableComplianceClauseExtrctPref

- **Type:** boolean
- **Required:** No

### enableCompliantDataSharingForAccount

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the Compliant Data Sharing feature is enabled for the Account object. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableCompliantDataSharingForApplicationFormEvalSection

- **Type:** boolean
- **Required:** No

### enableCompliantDataSharingForApplicationFormEvalSectionSiteUsers

- **Type:** boolean
- **Required:** No

### enableCompliantDataSharingForBudget

- **Type:** boolean
- **Required:** No

### enableCompliantDataSharingForBudgetSiteUsers

- **Type:** boolean
- **Required:** No

### enableCompliantDataSharingForCustomObjects

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the Compliant Data Sharing feature is enabled for custom objects (`true`) or not (`false`). The default value is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableCompliantDataSharingForFinancialDeal

- **Type:** boolean
- **Required:** No

### enableCompliantDataSharingForFundingAward

- **Type:** boolean
- **Required:** No

### enableCompliantDataSharingForFundingAwardSiteUsers

- **Type:** boolean
- **Required:** No

### enableCompliantDataSharingForFundingOpportunity

- **Type:** boolean
- **Required:** No

### enableCompliantDataSharingForFundingOpportunitySiteUsers

- **Type:** boolean
- **Required:** No

### enableCompliantDataSharingForIndividualApplication

- **Type:** boolean
- **Required:** No

### enableCompliantDataSharingForIndividualApplicationSiteUsers

- **Type:** boolean
- **Required:** No

### enableCompliantDataSharingForIndividualApplicationTask

- **Type:** boolean
- **Required:** No

### enableCompliantDataSharingForIndividualApplicationTaskSiteUsers

- **Type:** boolean
- **Required:** No

### enableCompliantDataSharingForInteraction

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether compliant data sharing is enabled for the Interaction object (`true`) or not (`false`). The default value is `false`.

### enableCompliantDataSharingForInteractionSummary

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether Compliant Data Sharing is enabled for the Interaction Summary object (`true`) or not (`false`). The default value is `false`.

### enableCompliantDataSharingForOpportunity

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the Compliant Data Sharing feature is enabled for the Opportunity object (`true`) or not (`false`). The default value is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableCompliantDataSharingForPreliminaryApplicationRef

- **Type:** boolean
- **Required:** No

### enableCompliantDataSharingForPreliminaryApplicationRefSiteUsers

- **Type:** boolean
- **Required:** No

### enableCompliantDataSharingForRisk

- **Type:** boolean
- **Required:** No

### enableComprehendMedical

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether Comprehend Medical Analysis is enabled for your org (`true`) or not (`false`). The default value is `false`.

### enableCondTriggerHandlerExec

- **Type:** boolean
- **Required:** No

### enableContactCenterAccess

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Applies to Health Cloud. Indicates whether Contact Center for Health Cloud app is enabled for your org (`true`) or not (`false`). The default is `false`.

### enableContentSearchSklCmtyPref

- **Type:** boolean
- **Required:** No

### enableContentSearchSklCoCmtyPref

- **Type:** boolean
- **Required:** No

### enableContentSearchSklPref

- **Type:** boolean
- **Required:** No

### enableContractExtractionWithDocumentAIPref

- **Type:** boolean
- **Required:** No

### enableContractMgmtPref

- **Type:** boolean
- **Required:** No

### enableContractRiskAnalysisEnabled

- **Type:** boolean
- **Required:** No

### enableContractsAIPref

- **Type:** boolean
- **Required:** No

### enableContractSearchPref

- **Type:** boolean
- **Required:** No

### enableControlCoverageForRegulations

- **Type:** boolean
- **Required:** No

### enableCorporateRelations

- **Type:** boolean
- **Required:** No

### enableCosConflicts

- **Type:** boolean
- **Required:** No

### enableCourseOpsAgent

- **Type:** boolean
- **Required:** No

### enableCourseSearchAgent

- **Type:** boolean
- **Required:** No

### enableCPBestConTimeSharing

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable sharing of the best time to contact a patient within Care Plans.

### enableCPSocialCustomSharing

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable custom social sharing features within Care Plans.

### enableCreateMultiAttendeeEventOrgPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** Applies to Salesforce Scheduler. Indicates whether users can group individual events, and view the list of all attendees under a single event `true` or not `false`. The default is `false`. See the [prerequisites](https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_multiple_attendee_event.htm&type=5) before you enable this setting. This setting is used in Financial Services Cloud.

### enableCrisisCenterAccess

- **Type:** boolean
- **Required:** No

### enableCriteriaBasedSearchAndFilter

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Automotive Cloud. Indicates whether Criteria-Based Search and Filter is enabled for your org. The default is `false`. This field is available in editions where Automotive Cloud is enabled.

### enableCSRDReportingOrgPref

- **Type:** boolean
- **Required:** No

### enableCustomFlowsOnCycleCount

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Applies to Health Cloud. Indicates whether Custom Flows on Cycle Count page for the Health Cloud app is enabled for your org (`true`) or not (`false`).

### enableCustomFlowsOnExpiryPage

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Applies to Health Cloud. Indicates whether Custom Flows on Expiry page for Health Cloud app is enabled for your org (`true`) or not (`false`).

### enableDataCloudEventsOnTimeline

- **Type:** boolean
- **Required:** No

### enableDataTrueUpPreference

- **Type:** boolean
- **Required:** No

### enableDCHEnGpt

- **Type:** boolean
- **Required:** No

### enableDCHEnGptAccuracy

- **Type:** boolean
- **Required:** No

### enableDCHEnGptFirstDraft

- **Type:** boolean
- **Required:** No

### enableDCHEnGptIL

- **Type:** boolean
- **Required:** No

### enableDCHEnGptSearch

- **Type:** boolean
- **Required:** No

### enableDCHGoogleAddOn

- **Type:** boolean
- **Required:** No

### enableDCHMSO365AddIn

- **Type:** boolean
- **Required:** No

### enableDealManagement

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the Financial Deal Management feature is enabled. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableDeDupeForDSPref

- **Type:** boolean
- **Required:** No

### enableDelegatedAccessManagement

- **Type:** boolean
- **Required:** No

### enableDeleteCustomObjectParticipantRecordCompliantDataSharing

- **Type:** boolean
- **Required:** No

### enableDependentTaskAssignment

- **Type:** boolean
- **Required:** No

### enableDepriveSoqlAccessGuestUserOrgPref

- **Type:** boolean
- **Required:** No

### enableDepriveSoqlAccessOrgPref

- **Type:** boolean
- **Required:** No

### enableDesignDocumentTemplate

- **Type:** boolean
- **Required:** No

### enableDFDataCapture

- **Type:** boolean
- **Required:** No

### enableDigitalInsurancePolicyRnwl

- **Type:** boolean
- **Required:** No

### enableDigitalLendingPref

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether Digital Lending capabilities are enabled for your org (`true`) or not (`false`). When enabled, this feature provides a comprehensive digital lending platform including online applications, automated underwriting, document management, and loan servicing capabilities. The default value is `false`.

### enableDigitalLendingReadOnlyOrgPref

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether Digital Lending is enabled in read-only mode for your org (`true`) or not (`false`). When enabled, users can view Digital Lending data and reports but cannot create or modify loan applications or lending workflows. The default value is `false`.

### enableDisbursementPreference

- **Type:** boolean
- **Required:** No

### enableDiscoveryFrameworkMetadata

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the Assessment Question and Assessment Question Set features of the Discovery Framework Metadata are enabled (`true`) or not (`false`). The default value is `false`.

### enableDiscoveryFrmwrkMltLangPref

- **Type:** boolean
- **Required:** No

### enableDiscoveryFrwrkSampleTemplate

- **Type:** boolean
- **Required:** No

### enableDiseaseCaseClassificationPref

- **Type:** boolean
- **Required:** No

### enableDiseaseSurveillancePref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Applies to Health Cloud. Indicates whether the disease surveillance preference that monitors infectious diseases is enabled (`true`) or not (`false`).

### enableDisplaySummaryOnTimeline

- **Type:** boolean
- **Required:** No

### enableDonorSupportAgentBeta

- **Type:** boolean
- **Required:** No

### enableDontSharePartyprofWPortalOrgPref

- **Type:** boolean
- **Required:** No

### enableDpeProviderSearchSettingsOrgPref

- **Type:** boolean
- **Required:** No

### enableDropInAppointmentsOrgPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Applies to Salesforce Scheduler. Indicates whether users can manage drop-in participants (`true`) or not (`false`). The default value is `false`. See the [prerequisite](https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_drop_in_appointments.htm&type=5) before you enable this setting.

### enableDropInFallbackMechOrgPref

- **Type:** boolean
- **Required:** No

### enableDropInSimplifiedViewOrgPref

- **Type:** boolean
- **Required:** No

### enableDropInSkillMatchingOrgPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Applies to Salesforce Scheduler. Indicates whether skill and skill level matching is enabled for service resources that are assigned to waitlists for a service territory (`true`) or not (`false`). The default value is `false`.

### enableDupePriorAuthDetectionSetting

- **Type:** boolean
- **Required:** No

### enableEDCSkillsGenerator

- **Type:** boolean
- **Required:** No

### enableEduAdvncdAcadOper

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Applies to Education Cloud. Indicates whether Advanced Academic Operations features are enabled for Education Cloud. The default is false. Available in API version 64.0 and later in Developer, Enterprise, Performance and Unlimited editions.

### enableEducationCloud

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Applies to Education Cloud. Indicates whether Education Cloud is enabled in Salesforce (true) or not (false). The default is `false`. Available in API version 57.0 and later in Developer, Enterprise, Performance and Unlimited editions.

### enableEduMortarCAPS

- **Type:** boolean
- **Required:** No

### enableEduUKRgnlFeatr

- **Type:** boolean
- **Required:** No

### enableEGPTInsuranceCmpntPref

- **Type:** boolean
- **Required:** No

### enableEinsteinAiAutofillPref

- **Type:** boolean
- **Required:** No

### enableEinsteinDocReader

- **Type:** boolean
- **Required:** No

### enableEinsteinDocReaderMappings

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the Intelligent Form Reader Mappings feature is enabled. The default is `false`.

### enableEinsteinVisits

- **Type:** boolean
- **Required:** No

### enableEmpowerHealthEngagement

- **Type:** boolean
- **Required:** No

### enableEngagementVisualsAI

- **Type:** boolean
- **Required:** No

### enableEnhancedCommitmentProcessor

- **Type:** boolean
- **Required:** No

### enableEnhancedQuestionCreation

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the Enhanced Question Creation Experience feature of the Discovery Framework is enabled `true`) or not (`false`). The default value is `false`.

### enableEnhancedSaveResponsesPref

- **Type:** boolean
- **Required:** No

### enableEnhancedUIForISPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Applies to Public Sector Solutions Features. Indicates whether the enhanced interaction note interface feature is enabled for your org. The enhanced interaction note interface is a single guided flow that enables you to seamlessly create meeting notes; add interaction details, attendees, and interest tags; and share the notes with other users. The default is `false`. Available in editions where Public Sector Solutions is enabled.

### enableEpcDeleteAccess

- **Type:** boolean
- **Required:** No

### enableESGReportingOrgPref

- **Type:** boolean
- **Required:** No

### enableEUCoreAI

- **Type:** boolean
- **Required:** No

### enableEUCoreServiceAppOn

- **Type:** boolean
- **Required:** No

### enableEUCustServiceAgentFeature

- **Type:** boolean
- **Required:** No

### enableEUExternalPricingFeature

- **Type:** boolean
- **Required:** No

### enableEUMultisiteFeature

- **Type:** boolean
- **Required:** No

### enableEUSales

- **Type:** boolean
- **Required:** No

### enableEUTariffFeature

- **Type:** boolean
- **Required:** No

### enableEventManagementOrgPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Applies to Salesforce Scheduler. Indicates whether users can add Salesforce Scheduler service appointments to their Salesforce calendars. The default is `false`. This setting is used in Financial Services Cloud.

### enableEventMgmtBudgetEvntTypeFilter

- **Type:** boolean
- **Required:** No

### enableEventWriteOrgPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** Applies to Salesforce Scheduler. Indicates whether to publish high-volume platform events when users create, update, or delete service appointments in Salesforce Scheduler (`true`) or not (`false`). If enabled, write these events to an external system to update it with Salesforce Scheduler service appointments. The default value is `false`.

### enableEvidenceManagementPref

- **Type:** boolean
- **Required:** No

### enableEvntMgmtExpenseSysInteg

- **Type:** boolean
- **Required:** No

### enableEvtPtcpTypeRoleSelection

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether Type and Role display as picklist fields on the Managed Event Participant record (`true`) or not (`false`). When enabled, users can specify a participant's type and role directly instead of selecting the related Event Management Participant Type Role Mapping record. The default value is `false`.

### enableExistingHealthCloudOrg

- **Type:** boolean
- **Required:** No

### enableFinancialAccountMgmt

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the Financial Account Management Standard Objects setting is enabled for your org. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableFinancialAid

- **Type:** boolean
- **Required:** No

### enableFinancialDealCallReportCmpPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Applies to Financial Services Cloud. Indicates whether admins can use junction objects between the Financial Deal object and the Interaction and Interaction Summary objects within the Interaction Summary/Sharing component (`true`) or not (`false`).

### enableFinancialDealCallReportPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Applies to Financial Services Cloud. Indicates whether the junction object is enabled between the Financial Deal object and the Interaction and Interaction Summary objects (`true`) or not (`false`).

### enableFinancialDealPartyRoleHierarchy

- **Type:** boolean
- **Required:** No

### enableFinancialDealProductRoleHierarchy

- **Type:** boolean
- **Required:** No

### enableFinancialDealRoleHierarchy

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether data sharing for the financial deals is configured to follow the role-based hierarchy (`true`) or not (`false`). The default value is `false`.

### enableFinSummaryRollupMgmt

- **Type:** boolean
- **Required:** No

### enableFlexHierSnapshotPref

- **Type:** boolean
- **Required:** No

### enableFlexibleHierarchyPref

- **Type:** boolean
- **Required:** No

### enableFlexibleHierarchySumryPref

- **Type:** boolean
- **Required:** No

### enableFormFramework

- **Type:** boolean
- **Required:** No

### enableFSCInsuranceReport

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Applies to Financial Services Cloud. Indicates whether sales managers can access the dashboard and prebuilt reports. The default is `false`. This field is available in API version 48.0 and later in editions where Financial Services Cloud is enabled.

Note: This setting can be enabled only if the `allowMultipleProducersToWorkOnSamePolicy` setting is already set to `true`.

### enableFSCInsuranceServiceConsole

- **Type:** boolean
- **Required:** No

### enableFundraising

- **Type:** boolean
- **Required:** No

### enableGenAIAssessmentQuestions

- **Type:** boolean
- **Required:** No

### enableGenAIAssessmentSummary

- **Type:** boolean
- **Required:** No

### enableGenAISuggestedAssmts

- **Type:** boolean
- **Required:** No

### enableGenAISummaryRecommendations

- **Type:** boolean
- **Required:** No

### enableGiftAgreement

- **Type:** boolean
- **Required:** No

### enableGiftEntryGrid

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Applies to Nonprofit Cloud. Indicates whether the Gift Entry Grid feature is enabled for Nonprofit Cloud. The default is false.

### enableGiftPlanning

- **Type:** boolean
- **Required:** No

### enableGlobalSearchForAssmt

- **Type:** boolean
- **Required:** No

### enableGnrcDisclsFrmwrk

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Industries Disclosure and Compliance Hub feature is enabled (`true`) or not (`false`) for your org. The default is `false`. Available in API version 57.0 and later in editions where Disclosure and Compliance Hub is enabled.

### enableGoalsAgent

- **Type:** boolean
- **Required:** No

### enableGrantmaking

- **Type:** boolean
- **Required:** No

### enableGrantseekerSupportAgentCmtyPref

- **Type:** boolean
- **Required:** No

### enableGrantseekerSupportAgentCoCmtyPref

- **Type:** boolean
- **Required:** No

### enableGroupMembershipPref

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable user preferences for group memberships.

### enableHcCorePatientConsole

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Health Cloud. Indicates whether to enable the OOTB Health Cloud Console App for Patients viewing.

### enableHCReferralScoring

- **Type:** boolean
- **Required:** No

### enableHcStdRelationshipJunctions

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Health Cloud. Indicates whether to start using the core group membership settings instead of the ones coming from package for existing managed customers or for new ones to start using the relationships from core directly.

### enableHealthCloudGenAIPref

- **Type:** boolean
- **Required:** No

### enableHighScaleRuleProcessingPref

- **Type:** boolean
- **Required:** No

### enableHlsClinicalDcsnSuptAccessOrgPreference

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Health Cloud. Indicates whether to enable Clinical Decision Support capabilities (OOTB IP, Data Model, and others.) (`true`) or not (`false`).

### enableHlsFhirSubscriptionSetting

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Health Cloud. Indicates whether to enable Documentation Template Rule (DTR) processes, data model underneath, and others for processing DTR use cases for Utilization Management & Clinical Decision Support users.

### enableHlsUmDtrSetting

- **Type:** boolean
- **Required:** No

### enableHomeHealth

- **Type:** boolean
- **Required:** No

### enableHomeHlthRschdFlowRcntVer

- **Type:** boolean
- **Required:** No

### enableHospitalOperations

- **Type:** boolean
- **Required:** No

### enableHouseholdAISuggestion

- **Type:** boolean
- **Required:** No

### enableHouseholdCreationAutomation

- **Type:** boolean
- **Required:** No

### enableHouseholdNameOverride

- **Type:** boolean
- **Required:** No

### enableHouseholdNaming

- **Type:** boolean
- **Required:** No

### enableIAMPatchModifyPref

- **Type:** boolean
- **Required:** No

### enableIESentimentAnalysis

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether Industries Einstein Sentiment Insights is enabled for your org (`true`) or not (`false`). The default value is `false`.

### enableIndCrossObjChangelog

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether a cross-object change log to track changes across multiple related objects is enabled for your org.

### enableIndustriesAssessment

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the Industries Assessment feature of the Discovery Framework is enabled `true`) or not (`false`). The default value is `false`.

### enableIndustriesAssessmentGuestOrgPref

- **Type:** boolean
- **Required:** No

### enableIndustriesAssessmentPrefill

- **Type:** boolean
- **Required:** No

### enableIndustriesCaptchaVerification

- **Type:** boolean
- **Required:** No

### enableIndustriesIntegrationOrchestratorPref

- **Type:** boolean
- **Required:** No

### enableIndustriesKYC

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the Industries KYC (Know Your Customer) is enabled `true`) or not (`false`). The default value is `false`.

### enableIndustriesLPIPreference

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Applies to Health Cloud. Indicates whether Industries Licensing, Permitting, and Inspections (LPI) feature is enabled for your org (`true`) or not (`false`). The default is `false`. This field is available in editions where Health Cloud is enabled.

### enableIndustriesOnboarding

- **Type:** boolean
- **Required:** No

### enableIndustriesRebates

- **Type:** boolean
- **Required:** No

### enableIndustriesShipAndDebit

- **Type:** boolean
- **Required:** No

### enableIndustriesStageManagementPref

- **Type:** boolean
- **Required:** No

### enableIndvAppEntlFeature

- **Type:** boolean
- **Required:** No

### enableInformationLibrary

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Information Library feature is enabled for your org. The default is `false`. Available in API version 59.0 and later in editions where Disclosure and Compliance Hub is enabled.

### enableInsClaimExternalPAS

- **Type:** boolean
- **Required:** No

### enableInsDocRelationship

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether the Institutional Doctor account record type is enabled (`true`) or not (`false`). This record type lets users track sales representatives' interactions with healthcare professionals and the healthcare organizations that the professionals are affiliated with. The default value is `false`.

### enableInsuranceCoexistence

- **Type:** boolean
- **Required:** No

### enableIntegratedCareManagementSetting

- **Type:** boolean
- **Required:** No

### enableIntelligentDocExtractPref

- **Type:** boolean
- **Required:** No

### enableInteractionCstmSharingPref

- **Type:** boolean
- **Required:** No

### enableInteractionRoleHierarchy

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether role hierarchy-based sharing is available for interactions to users in the organization `true`) or not (`false`). The default value is `false`.

### enableInteractionSummaryPref

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the Interaction Summary setting is enabled for your org. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableInteractionSummaryRoleHierarchy

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the Role-Hierarchy-Based Sharing for Interaction Summaries is enabled for your org. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableInvestigativeCaseMgmntPrf

- **Type:** boolean
- **Required:** No

### enableLearnerPgmRqmtV2

- **Type:** boolean
- **Required:** No

### enableLifeSciCloudEventMgmt

- **Type:** boolean
- **Required:** No

### enableLifeSciencesActivityPlan

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable the Activity Plan feature for creating and managing activity plans within life sciences.

### enableLifeSciencesClinialTrailManagement

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether Clinical Trial Management and its data model is enabled for your org (`true`) or not (`false`). Using this feature, organizations can design and execute clinical trials and manage trial participant journeys. The default value is `false`.

### enableLifeSciencesClinialTrialManagement

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Health Cloud. Indicates whether to enable participant recruitment and enrollment to help organizations design and execute clinical trials and manage trial participant journeys.

### enableLifeSciencesConsent

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable the Consent feature for managing patient or customer consent within life sciences.

### enableLifeSciencesCustomerEngagementBase

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable the foundational components of the Life Sciences Customer Engagement.

### enableLifeSciencesMergeManagement

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable the Merge Management feature for merging duplicate records within life sciences data.

### enableLifeSciencesProviderEngagementCompliance

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable compliance features for provider engagement within the life sciences industry.

### enableLifeSciencesSiteManagement

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable the Site Management feature for managing clinical trial or other sites in the life sciences industry.

### enableLifeSciFieldEvents

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether Life Sciences fields are exposed on Event Management objects (`true`) or not (`false`). The default value is `false`.

### enableLifeSciGenericWorkflow

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable the generic workflow engine for life sciences processes.

### enableLifeSciInquiry

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable the Inquiry feature for managing and responding to inquiries in a life sciences context.

### enableLifeSciListsAndFilters

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable lists and filters for enhanced data sorting and searching in life sciences.

### enableLifeSciRecTypeRoutgPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether users are routed to different experiences based on the record type that they want to create or edit (`true`) or not (`false`). The default value is `false`.

### enableLSC4CEDocumentManagement

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable Document Management for the Life Sciences Customer Engagement.

### enableLSC4CEEDetailing

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether eDetailing for Life Sciences Customer Engagement is enabled (`true`) or not (`false`). This feature lets sales representatives deliver digital, interactive presentations to healthcare professionals. The default value is `false`.

### enableLSC4CEEmailAndTemplate

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable email and template management features for the Life Sciences Customer Engagement.

### enableLSC4CEKeyAccountManagement

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable Key Account Management functionality within the Life Sciences Customer Engagement.

### enableLSC4CEMedInsights

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable Medical Insights functionality in the Life Sciences Customer Engagement platform to provide insights to medical teams.

### enableLSC4CEPackage

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable the core package for the Life Sciences Customer Engagement.

### enableLSC4CERemoteEngagement

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable features for remote engagement with customers within the Life Sciences Customer Engagement.

### enableLSC4CEVisits

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable the Visits feature to manage and track customer visits within the Life Sciences Customer Engagement.

### enableLSCAdminConsolePerms

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether Life Sciences Customer Engagement Admin Console permissions are enforced for your org (`true`) or not (`false`). These permissions control which parts of the Admin Console different users can access. The default value is `false`.

### enableLSDraftOrderCapture

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether access to Order Capture is enabled (`true`) or not (`false`). This feature lets users capture and manage draft orders. The default value is `false`.

### enableLsSiteMgmtSiteSelAgent

- **Type:** boolean
- **Required:** No

### enableLsSiteMgmtSummarization

- **Type:** boolean
- **Required:** No

### enableLSVisitAgent

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether Visit Agent is enabled in the Life Sciences Cloud mobile app (`true`) or not (`false`). The default value is `false`.

### enableManyToManyRelationships

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether insurance can manage many-to-many relationships between claims and cases, claims and assets, and assets and policy participants. For example, if set to `true`, agents can handle multiple claims through one case or have multiple cases handling one claim. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableMaterialityAssessment

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Manage Materiality Assessments feature is enabled for your org. The default is `false`. Available in API version 59.0 and later in editions where Net Zero Cloud is enabled.

### enableMcgAsmtSugRespSetting

- **Type:** boolean
- **Required:** No

### enableMcgSetting

- **Type:** boolean
- **Required:** No

### enableMcgSyncData

- **Type:** boolean
- **Required:** No

### enableMediaAddInvSlotToPlan

- **Type:** boolean
- **Required:** No

### enableMediaConfigSetupEnabled

- **Type:** boolean
- **Required:** No

### enableMedicalDeviceEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Health Cloud. Indicates whether the Intelligent Sales features are enabled (`true`) or not (`false`).

### enableMedicationManagementEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Applies to Health Cloud. Indicates whether Medication Management is enabled for your org (`true`) or not (`false`). The default is `false`.

### enableMedRecSetting

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Applies to Health Cloud. Indicates whether Medication Reconciliation is enabled for your org (`true`) or not (`false`). The default is `false`.

### enableMentoring

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** Applies to Education Cloud. Indicates whether Mentoring is enabled (true) or not (false). The default is `false`. Available in API version 60.0 and later in Developer, Enterprise, Performance and Unlimited editions.

### enableMicrosoftWordAddInEnabled

- **Type:** boolean
- **Required:** No

### enableMngEventBasedSharing

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether access to Subject Assignment records through managed event-based derived sharing is enabled (`true`) or not (`false`). The default value is `false`.

### enableMngEvtTypeAutoPopulation

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether the Managed Event Type field on Managed Event records is automatically populated based on the Managed Event record type-to-event type mapping (`true`) or not (`false`). The default value is `false`.

### enableMngNonLSCShareRowCause

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether records of all sharing types are included in Life Sciences workflows (`true`) or not (`false`). The default value is `false`.

### enableMortgageRlaTotalsOrgPref

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the calculation of assets and liabilities for residential loan application records is enabled for your org (true) or not (false). The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableMulesoftFhirR4Apis

- **Type:** boolean
- **Required:** No

### enableMultipleCareProgramEnrolleeOrgPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** Applies to Health Cloud. Indicates whether Multiple Care Program Enrollee is enabled for your org (`true`) or not (`false`).

### enableMultipleTopicsForShiftsOrgPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Applies to Salesforce Scheduler. Indicates whether the multiple topics for shifts feature is enabled (`true`) or disabled (`false`). The default value is `false`. See the [prerequisite](https://help.salesforce.com/s/articleView?id=sf.ls_prereqs_multiple_topics_to_shifts.htm) before you enable this setting.

### enableMultiResourceOrgPref

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Salesforce Scheduler. Indicates whether users can add multiple service resources to a service appointment. The default is `false` Available in API version 47.0 and later.

This setting is used in Financial Services Cloud.

### enableNewTimelineSetupFlow

- **Type:** boolean
- **Required:** No

### enableNextBestAction

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable Next Best Action, a feature that provides AI-driven recommendations for the next best step to take with a customer or patient.

### enableNextBestCustomer

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable Next Best Customer, a feature that uses data to identify and recommend the most valuable customers.

### enableNextBestMessage

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable Next Best Message, a feature that recommends the most effective message to send to a customer or patient.

### enableNonprofitCloudAgent

- **Type:** boolean
- **Required:** No

### enableNonprofitGenAI

- **Type:** boolean
- **Required:** No

### enableNZCENCarbonAccounting

- **Type:** boolean
- **Required:** No

### enableNZCENGPTDCHIL

- **Type:** boolean
- **Required:** No

### enableNZCENScope3ProcHub

- **Type:** boolean
- **Required:** No

### enableNZCMngEnrgyAttrCr

- **Type:** boolean
- **Required:** No

### enableNZCMngEsgPgm

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Manage Environmental, Social, and Governance Programs feature is enabled for your org. The default is `false`. Available in API version 59.0 and later in editions where Net Zero Cloud is enabled.

### enableNZCWithEinstein

- **Type:** boolean
- **Required:** No

### enableObjectDetection

- **Type:** boolean
- **Required:** No

### enableOnDemandRecordRollupPref

- **Type:** boolean
- **Required:** No

### enableOriginationWorksheetPref

- **Type:** boolean
- **Required:** No

### enableOutboundHealthEngagement

- **Type:** boolean
- **Required:** No

### enableOutboundPaymentsPref

- **Type:** boolean
- **Required:** No

### enableOutcomes

- **Type:** boolean
- **Required:** No

### enableOverbookingOrgPref

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Salesforce Scheduler. Indicates whether users can add multiple service appointments to a single time slot for a service resource. If set to `false`, concurrent time slots are visible, but can't be modified. The default is `false` Available in API version 47.0 and later.

This setting is used in Financial Services Cloud.

### enableOverbookingWithGroupOrgPref

- **Type:** boolean
- **Required:** No

### enablePartyProfileDataValidityPref

- **Type:** boolean
- **Required:** No

### enablePartyProfileParentSharingOrgPref

- **Type:** boolean
- **Required:** No

### enablePartyprofParentMultiSharingOrgPref

- **Type:** boolean
- **Required:** No

### enablePathwayPlannerRealTimeValidation

- **Type:** boolean
- **Required:** No

### enablePatientAppointmentSchedulingOrgPref

- **Type:** boolean
- **Required:** No

### enablePatientServicesOrchestration

- **Type:** boolean
- **Required:** No

### enablePATSTerritoryBasedSharing

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable Territory-Based Sharing for the Provider and Affiliate Tracking System (PATS).

### enablePaymentsIntegrationPref

- **Type:** boolean
- **Required:** No

### enablePCMConfigRules

- **Type:** boolean
- **Required:** No

### enablePersonAcctAddrSync

- **Type:** boolean
- **Required:** No

### enablePhilResearchAgent

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Applies to Nonprofit Cloud. Indicates whether the Philanthropic Research Agent feature is enabled for Nonprofit Cloud. The default is false.

### enablePlaybookOrgPref

- **Type:** boolean
- **Required:** No

### enablePolicyAdministration

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the data model related to policy administrator is enabled `true`) or not (`false`). If this option is enabled, entities such as transactions and transaction details are available within the policy admin data model. The default value is `false`.

### enablePolicyAgentPref

- **Type:** boolean
- **Required:** No

### enablePolicyCommunication

- **Type:** boolean
- **Required:** No

### enablePositionRecruitmentPref

- **Type:** boolean
- **Required:** No

### enablePreBookedFallbackMechOrgPref

- **Type:** boolean
- **Required:** No

### enablePrefillMcgAssessmentSetting

- **Type:** boolean
- **Required:** No

### enablePrimaryHouseholdSynchronization

- **Type:** boolean
- **Required:** No

### enablePrimaryProviderRestriction

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable restrictions based on the primary provider.

### enableProdAdminBusinessGrpFilter

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable filtering by Business Group in the Product Administration interface.

### enableProdTerrAlgnPrtHrchyAcc

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable access to the Product Territory Alignment Partner Hierarchy.

### enableProdTerrAvlRecSharing

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable sharing of available records for Product Territories.

### enableProgramCohorts

- **Type:** boolean
- **Required:** No

### enableProviderManagementPref

- **Type:** boolean
- **Required:** No

### enableProviderMgmtHealthCarePref

- **Type:** boolean
- **Required:** No

### enableProviderMgmtSharingPref

- **Type:** boolean
- **Required:** No

### enableProviderSearchForGuestUser

- **Type:** boolean
- **Required:** No

### enableProviderSearchPreciseMatch

- **Type:** boolean
- **Required:** No

### enableProviderSearchSyncOrgPref

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Health Cloud. Indicates whether provider data search is synced every six hours (`true`) or not (`false`). The default is `false`. This field is available in editions where Health Cloud is enabled.

### enableProviderSummarization

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable data summarization for provider records.

### enablePssBenefitMgmtTabNextPref

- **Type:** boolean
- **Required:** No

### enablePssBnftMgmtSklCmtyPref

- **Type:** boolean
- **Required:** No

### enablePssBnftMgmtSklCoCmtyPref

- **Type:** boolean
- **Required:** No

### enablePssCmplntMgmtSklCmtyPref

- **Type:** boolean
- **Required:** No

### enablePssLicPrmtTabNextPref

- **Type:** boolean
- **Required:** No

### enablePssLPISklCmtyPref

- **Type:** boolean
- **Required:** No

### enablePssLPISklCoCmtyPref

- **Type:** boolean
- **Required:** No

### enablePublicSectorDocumentAIPref

- **Type:** boolean
- **Required:** No

### enablePublicSectorTaxRevenueAgentforceCmtyPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Agentforce for Tax and Revenue feature for community users is enabled (`true`) for your org or not (`false`). The default is `false`. Available in editions where Public Sector Solutions is enabled.

### enablePublicSectorTaxRevenuePref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Tax and Revenue feature is enabled (`true`) for your org or not (`false`). The default is (`false`). Available in editions where Public Sector Solutions is enabled.

### enablePubSectrCmplMgmtSklPref

- **Type:** boolean
- **Required:** No

### enablePubSectrCmplntMgmtSklPref

- **Type:** boolean
- **Required:** No

### enablePulseChecks

- **Type:** boolean
- **Required:** No

### enableRBLUsingCalcService

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether Roll-by-Lookup (RBL) Using Calc Service is enabled for your org. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableRC

- **Type:** boolean
- **Required:** No

### enableRecordAlertCustomSharingPref

- **Type:** boolean
- **Required:** No

### enableRecordRollup

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether Record Rollup Optimization is enabled for your org. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableReferralManagementApp

- **Type:** boolean
- **Required:** No

### enableReferralScoring

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether Einstein Referral Scoring for Financial Services Cloud is enabled for your org (true) or not (false). The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableReminders

- **Type:** boolean
- **Required:** No

### enableRetailPos

- **Type:** boolean
- **Required:** No

### enableRNADynamicApplications

- **Type:** boolean
- **Required:** No

### enableRNAEnrlAndMatricActionPlans

- **Type:** boolean
- **Required:** No

### enableRNALearnerEnrollment

- **Type:** boolean
- **Required:** No

### enableRNAProgramAndCampusFinder

- **Type:** boolean
- **Required:** No

### enableRNARFIInquiryManagement

- **Type:** boolean
- **Required:** No

### enableRNAThirdPartyApplicantPortal

- **Type:** boolean
- **Required:** No

### enableRosterFileFeatureOrgPreference

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Health Cloud. Indicates whether this is the org pref used for the roster file in Provider Network Management (`true`) or not (`false`). The default is `false`.

### enableRuleBasedHierarchyPref

- **Type:** boolean
- **Required:** No

### enableSampleLimits

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable sample limits for product distribution.

### enableSaveActionsForInternalAssessmentsSetting

- **Type:** boolean
- **Required:** No

### enableSaveAssessmentAsDraft

- **Type:** boolean
- **Required:** No

### enableSCAllocScorEmssnSpentAmt

- **Type:** boolean
- **Required:** No

### enableSCAssignFootprint

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Assign Carbon Footprint to Energy Use Records feature is enabled for your org. The default is `false`. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.

### enableSCBEIEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Manage Building Energy Intensity feature is enabled for your org. The default is `false`. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.

### enableSCCarbonAccounting

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Manage Carbon Accounting feature is enabled for your org. The default is `false`. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.

### enableSCCarbonCreditAlloc

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Allocate Carbon Credits to offset the unavoidable emissions feature is enabled for your org. The default is `false`. Available in API version 56.0 and later in editions where Net Zero Cloud is enabled.

### enableSCCreateFootprint

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Auto-Create Carbon Footprints feature is enabled for your org. The default is `false`. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.

### enableSCDGF

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Manage Data Gaps feature is enabled for your org. The default is `false`. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.

### enableSCEmssnsForecasting

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Manage Carbon Emissions Forecast feature is enabled for your org. The default is `false`. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.

### enableSCExpansionUseCase

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Manage Carbon Accounting for Extended Organizational Boundaries feature is enabled for your org. The default is `false`. Available in API version 57.0 and later in editions where Net Zero Cloud is enabled.

### enableSCExpansionUseCaseMultiLevel

- **Type:** boolean
- **Required:** No

### enableSCExternalEngMgmt

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Manage Supplier Sustainability Data feature is enabled for your org. The default is `false`. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.

### enableSCGenrateCnsmpRcd

- **Type:** boolean
- **Required:** No

### enableSchedulerPaymentsPref

- **Type:** boolean
- **Required:** No

### enableScoringFrameworkCRMAPref

- **Type:** boolean
- **Required:** No

### enableScoringFrameworkOrgPref

- **Type:** boolean
- **Required:** No

### enableSCScope3HubEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Manage Scope 3 Procurement Hub feature is enabled for your org. The default is `false`. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.

### enableSCSnGAffiliates

- **Type:** boolean
- **Required:** No

### enableSCSNGManagement

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Manage Social and Governance feature is enabled for your org. The default is `false`. Available in API version 57.0 and later in editions where Net Zero Cloud is enabled.

### enableSCSplitCnsmpRcd

- **Type:** boolean
- **Required:** No

### enableSCTargetSetting

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Manage Emissions Target feature is enabled for your org. The default is `false`. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.

### enableSCWasteManagement

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Manage Waste-Related Data feature is enabled for your org. The default is `false`. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.

### enableSCWaterManagement

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Manage Water-Related Data feature is enabled for your org. For example, water consumption, withdrawal, and discharge. The default is `false`. Available in API version 56.0 and later in editions where Net Zero Cloud is enabled.

### enableSentimentAnalysis

- **Type:** boolean
- **Required:** No

### enableServiceDeliveryAndClaimsPref

- **Type:** boolean
- **Required:** No

### enableShareSaWithArOrgPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** Applies to Salesforce Scheduler. Indicates whether to share service appointments with assigned resources (`true`) or not (`false`). The default value is `false`.

### enableSlackForCib

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the access to Financial Services Cloud capabilities on Slack is enabled (`true`) or not (`false`). The default value is `false`.

### enableSmartAsmtQstnGeneration

- **Type:** boolean
- **Required:** No

### enableSmartTags

- **Type:** boolean
- **Required:** No

### enableSourceCodeGeneration

- **Type:** boolean
- **Required:** No

### enableStageAssignmentRulesReEvaluation

- **Type:** boolean
- **Required:** No

### enableStoreCheck

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether Store Check is enabled for your org (`true`) or not (`false`). This feature lets users conduct store checks for their organization. The default value is `false`.

### enableStories

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether Briefings is enabled for your org (`true`) or not (`false`). This feature lets users consume insights in multi-modal narrative formats. The default value is `false`.

### enableStudentFinAgent

- **Type:** boolean
- **Required:** No

### enableStudentGoals

- **Type:** boolean
- **Required:** No

### enableStudentManagement

- **Type:** boolean
- **Required:** No

### enableStudentRecruitmentAgent

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Applies to Education Cloud. Indicates whether the Student Recruitment Agent feature is enabled for Education Cloud. The default is false. Available in API version 64.0 and later in Developer, Enterprise, Performance and Unlimited editions.

### enableStudentSuccess

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Applies to Education Cloud. Indicates whether Student Success is enabled in Salesforce (true) or not (false). The default is `false`. Available in API version 58.0 and later in Developer, Enterprise, Performance and Unlimited editions.

### enableStuFinancials

- **Type:** boolean
- **Required:** No

### enableSuggestedAssessmentSetting

- **Type:** boolean
- **Required:** No

### enableSuggRespForInternalAssmt

- **Type:** boolean
- **Required:** No

### enableSupplierManagement

- **Type:** boolean
- **Required:** No

### enableSupplierProgramMgmt

- **Type:** boolean
- **Required:** No

### enableSupplierTargetSetting

- **Type:** boolean
- **Required:** No

### enableSustainabilityCloud

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Applies to Net Zero Cloud. Indicates whether the Net Zero Cloud feature is enabled for your org. The default is `false`. Available in API version 54.0 and later in editions where Net Zero Cloud is enabled.

### enableSyncInteractionsPref

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the Sync Interactions with Einstein Activity Capture setting is enabled (`true`) or not (`false`). The default value is `false`.

### enableTearSheetPref

- **Type:** boolean
- **Required:** No

### enableTextExtract

- **Type:** boolean
- **Required:** No

### enableTimelineCachePref

- **Type:** boolean
- **Required:** No

### enableTimelinePref

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether the Timeline features are enabled for your organization (`true`) or not (`false`). The default value is `false`.

### enableTlntRcrtMgmtCampaignsPref

- **Type:** boolean
- **Required:** No

### enableTlntRcrtMgmtRcrutSklPref

- **Type:** boolean
- **Required:** No

### enableTlntRcrtMgmtSklCmtyPref

- **Type:** boolean
- **Required:** No

### enableTopicOrTemplate

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** Applies to Salesforce Scheduler. Indicates whether to use Salesforce Scheduler to manage Health Cloud appointments (`true`) or not (`false`). The default value is `false`. You must enable the `enableTopicTimeSlot` field before enabling this setting.

### enableTopicTimeSlot

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** Applies to Salesforce Scheduler. Indicates whether to set operating hours for Service Territory Members for Work Type Groups (`true`) or not (`false`). The default value is `false`. See the [prerequisites](https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_operating_hours_for_resources_working_on_appointment_topics.htm&type=5) before you enable this setting. After you enable this setting, you can't disable it.

### enableTrackApplicationsPref

- **Type:** boolean
- **Required:** No

### enableTransferCreditAgent

- **Type:** boolean
- **Required:** No

### enableTRcrtMgmtSklCoCmtyPref

- **Type:** boolean
- **Required:** No

### enableTrialManagementConsentManagement

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Health Cloud. Indicates whether to enable consent management to help organizations take consent from prospective or enrolled candidates before storing their data.

### enableTrialManagementRandomization

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether Research Study Randomization is enabled for your org (`true`) or not (`false`). Using this feature, users can design and run randomization procedures for their clinical trials. The default value is `false`.

### enableTurnOffDsclsReprtPbsrName

- **Type:** boolean
- **Required:** No

### enableUMPayerAppAccessOrgPreference

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Health Cloud. Indicates whether to enable the OOTB Console Utilization Management (UM) Payers App for UM Payers App Enablement. This setting can be enabled by Customers.

### enableVideoVisitsOrgPref

- **Type:** boolean
- **Required:** No

### enableViewInternalAssmtSetting

- **Type:** boolean
- **Required:** No

### enableVisitCalendarSync

- **Type:** boolean
- **Required:** No

### enableVisitInventoryEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable inventory tracking for visits.

### enableVisitPlanningAndExecutionAction

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable actions for Visit Planning and Execution.

### enableVolunteerManagement

- **Type:** boolean
- **Required:** No

### enableVolunteerManagementAI

- **Type:** boolean
- **Required:** No

### enableWaitlistManagementPref

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Life Sciences Cloud. Indicates whether to enable preferences for Waitlist Management.

### enableWealthManagementAIPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Applies to Financial Services Cloud. Indicates whether AI features for Wealth Management are enabled for your org (`true`) or not (`false`). When enabled, this feature provides AI-powered capabilities for wealth management including portfolio analysis, investment recommendations, risk assessment, and client insights. The default value is `false`.

### enforceInsuranceUniqueProductCode

- **Type:** boolean
- **Required:** No

### financialServicesHouseholds

- **Type:** boolean
- **Required:** No

### hyperforcePerfEnhancement

- **Type:** boolean
- **Required:** No

### isCustomDpeTxObsProviderSearchEnabled

- **Type:** boolean
- **Required:** No

### IsHomeHealthEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Health Cloud. Indicates whether users can schedule and execute visits for the home healthcare services they provide for their patients (`true`) or not (`false`).

### loanApplicantAddressAutoCreation

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** Applies to Financial Services Cloud. Indicates whether automatic generation of loan applicant records for new residential loan applications that are associated with person accounts is enabled for your org. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### loanApplicantAutoCreation

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** Applies to Financial Services Cloud. Indicates whether automatic generation of loan applicant address records for new residential loan applications that are associated with person accounts is enabled for your org. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### mortgageSalesforceSharing

- **Type:** boolean
- **Required:** No

### noninterchangeable

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Applies to Life Sciences Cloud. Indicates whether selective trigger handler execution using JSON execution-condition expressions on `LifeScienceTriggerHandler` setup records is enabled (`true`) or not (`false`). The default value is `false`.

### nonProfitCloudEmbeddedAI

- **Type:** boolean
- **Required:** No

### participantRecordDeactivateUser

- **Type:** string
- **Required:** No

### partyProfMultiShrPrtnrsOrgPref

- **Type:** boolean
- **Required:** No

### rlaEditIfAccHasEdit

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether a user can edit a residential loan application only if they have edit access on the account (`true`) or not (`false`). The default value is `false`.

### showCollectionContactAndAccount

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether collection contact and account information is displayed in collection workflows (`true`) or not (`false`). This setting controls the visibility of contact and account details within the collections management interface. The default value is `false`.

### transformRBLtoDPE

- **Type:** boolean
- **Required:** No
- **Description:** Applies to Financial Services Cloud. Indicates whether you can convert RBL rules into Data Processing Engine definitions for faster calculations. The default is `false`.

## Declarative Metadata Sample Definition

The following is an example of an Industries.Settings metadata file.

```
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableCreateMultiAttendeeEventOrgPref>true</enableCreateMultiAttendeeEventOrgPref>
    <enableEventManagementOrgPref>true</enableEventManagementOrgPref>
    <enableMultiResourceOrgPref>false</enableMultiResourceOrgPref>
    <enableOverbookingOrgPref>true</enableOverbookingOrgPref>
    <enableBlockResourceAvailabilityOrgPref>true</enableBlockResourceAvailabilityOrgPref>
    <enableAccessToMasterListOfCoverageTypes>true</enableAccessToMasterListOfCoverageTypes>
    <enableManyToManyRelationships>true</enableManyToManyRelationships>
    <allowMultipleProducersToWorkOnSamePolicy>false</allowMultipleProducersToWorkOnSamePolicy>
    <enableMortgageRlaTotalsOrgPref>true</enableMortgageRlaTotalsOrgPref>
    <enableObjectDetection>true</enableObjectDetection>
    <enableProviderSearchSyncOrgPref>true</enableProviderSearchSyncOrgPref>
    <enableReferralScoring>true</enableReferralScoring>
    <enableFSCInsuranceReport>true</enableFSCInsuranceReport>
    <enableSCCarbonAccounting>true</enableSCCarbonAccounting>
    <enableBenefitAndGoalSharingPref>true</enableBenefitAndGoalSharingPref>
    <enableBenefitManagementPreference>true</enableBenefitManagementPreference>
    <enableCarePlansPreference>true</enableCarePlansPreference>
</IndustriesSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Industries</members>
        <name>Settings</name>
    </types>
    <version>47.0</version>
</Package>
```

