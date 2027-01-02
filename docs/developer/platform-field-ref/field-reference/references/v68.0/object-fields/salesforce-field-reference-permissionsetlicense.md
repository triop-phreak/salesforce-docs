---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 690ead0c071b423a8bbb5622c054c0f77b5d366d245bced6a8a17092f2a74d67
title: PermissionSetLicense
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-permissionsetlicense.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-permissionsetlicense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bb704d2e251162f06b81396adde8588b019aca95a6c7a68b767bfff9a7a007f
products:
  - Salesforce Platform
---

# PermissionSetLicense

Represents a license that’s used to enable one or more users to receive a specified permission without changing their profile or reassigning profiles. You can use permission set licenses to grant access, but not to deny access. This object is available in API version 29.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PermissionSetLicense](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_permissionsetlicense.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Developer Name|string| |80| | |
|`ExpirationDate`|Expiration Date|date| | | | |
|`Id`|Permission Set License ID|id| |18| | |
|`IsAvailableForIntegrations`|Is License Available for Integrations?|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSupplementLicense`|Is Supplement License|boolean| | | | |
|`Language`|Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LicenseExpirationPolicy`|License Expiration Policy|picklist| |40| | |
|`MasterLabel`|Permission Set License Label|string| |80| | |
|`MaximumPermissionsAECommunityAccess`|Use Assessment Envelope objects via Experience Cloud sites|boolean| | | | |
|`MaximumPermissionsAIAgentAccessContactCenter`|Access Contact Center for AI Agents|boolean| | | | |
|`MaximumPermissionsAIAgentAccessProviderMatching`|AI Agent Access Provider Matching|boolean| | | | |
|`MaximumPermissionsAICreateInsightObjects`|Create AI Insight Objects|boolean| | | | |
|`MaximumPermissionsAITestingUser`|Manage Agentforce Testing|boolean| | | | |
|`MaximumPermissionsAIViewInsightObjects`|View AI Insight Objects|boolean| | | | |
|`MaximumPermissionsAIWorkbenchUser`|Manage Agentforce Grids|boolean| | | | |
|`MaximumPermissionsAIWorkbenchViewer`|View Agentforce Grids|boolean| | | | |
|`MaximumPermissionsAbxAccountSelectionCenterUser`|Access ABX Account Selection Center|boolean| | | | |
|`MaximumPermissionsAcceptInboundBundling`|Accept Inbound Bundling|boolean| | | | |
|`MaximumPermissionsAcceptRiskForProblems`|Accept Risk For Problems|boolean| | | | |
|`MaximumPermissionsAccessActivation`|Allows user access activations|boolean| | | | |
|`MaximumPermissionsAccessApplicationFormObjects`|Access Application Form-Related Functionality|boolean| | | | |
|`MaximumPermissionsAccessBankingRelationshipAssistance`|Access Banking Relationship Assistance|boolean| | | | |
|`MaximumPermissionsAccessBankingServiceAgent`|Access Banking Service Agent|boolean| | | | |
|`MaximumPermissionsAccessBudgetManagement`|Manage Budgets|boolean| | | | |
|`MaximumPermissionsAccessBuilderCentral`|Access Builder Central|boolean| | | | |
|`MaximumPermissionsAccessCMC`|Access Experience Management|boolean| | | | |
|`MaximumPermissionsAccessCdpApp`|Allows user access Data Cloud|boolean| | | | |
|`MaximumPermissionsAccessCdpDataExplorer`|Access Data Cloud Data Explorer|boolean| | | | |
|`MaximumPermissionsAccessCdpProfileExplorer`|Access Data Cloud Profile Explorer|boolean| | | | |
|`MaximumPermissionsAccessCommandCenter`|Access Command Center|boolean| | | | |
|`MaximumPermissionsAccessContentBuilder`|Access drag-and-drop content builder|boolean| | | | |
|`MaximumPermissionsAccessCustomerDataCloudSetup`|Allows user access Data Cloud setup menu|boolean| | | | |
|`MaximumPermissionsAccessDispatchConsoleMap`|Access Scheduling Console Map|boolean| | | | |
|`MaximumPermissionsAccessDisputePrompts`|Provides access to Financial Services Email prompt templates|boolean| | | | |
|`MaximumPermissionsAccessEduCloudAdvncdAcadOperExprcCloud`|Access Education Cloud Advanced Academic Operations for Experience Cloud users|boolean| | | | |
|`MaximumPermissionsAccessEducationCloud`|Access Education Cloud Objects|boolean| | | | |
|`MaximumPermissionsAccessEducationCloudAsGuest`|Access Education Cloud as Guest|boolean| | | | |
|`MaximumPermissionsAccessEducationCloudCmty`|Education Cloud for Experience Cloud User|boolean| | | | |
|`MaximumPermissionsAccessEducationCloudReview`|Access Education Cloud Review Features|boolean| | | | |
|`MaximumPermissionsAccessEinsteinAutofill`|Access Einstein Autofill|boolean| | | | |
|`MaximumPermissionsAccessEpidemiologistDshbrd`|Access Epidemiological Insights for Disease Surveillance|boolean| | | | |
|`MaximumPermissionsAccessFinancialAccounts`|Financial Accounts User|boolean| | | | |
|`MaximumPermissionsAccessGeniePlatform`|Allows user access Data Cloud|boolean| | | | |
|`MaximumPermissionsAccessGuidanceCatalog`|Access Guidance Catalog|boolean| | | | |
|`MaximumPermissionsAccessKnowledgeSpace`|Create, edit, and delete knowledge spaces|boolean| | | | |
|`MaximumPermissionsAccessOrchestrationObjects`|Access Orchestration Objects|boolean| | | | |
|`MaximumPermissionsAccessPSPasCaseAgents`|Access Patient Support Programs as a Case Agent|boolean| | | | |
|`MaximumPermissionsAccessPSPasProgramLead`|Access Patient Support Programs as a Program Lead|boolean| | | | |
|`MaximumPermissionsAccessPolicyAgent`|Access Policy Agent|boolean| | | | |
|`MaximumPermissionsAccessProgramManagementAsGuest`|Access Program Management as Guest|boolean| | | | |
|`MaximumPermissionsAccessPublicSectorAgentforce`|Access Agentforce for Public Sector|boolean| | | | |
|`MaximumPermissionsAccessPublicSectrAdvGenerativeAI`|Access Advanced Einstein Generative AI for Public Sector|boolean| | | | |
|`MaximumPermissionsAccessRecordEngagementActions`|Access Record Engagement Actions|boolean| | | | |
|`MaximumPermissionsAccessRevCmnyUnmetered`|Revenue Management: Community user access|boolean| | | | |
|`MaximumPermissionsAccessSCRM`|Access Supply Chain Risk Management|boolean| | | | |
|`MaximumPermissionsAccessSegment`|Allows user access segments|boolean| | | | |
|`MaximumPermissionsAccessServiceEinstein`|Access Service Einstein|boolean| | | | |
|`MaximumPermissionsAccessSfDrive`|Grant users permission to SfDrive|boolean| | | | |
|`MaximumPermissionsAccessStuFinancials`|Access Education Cloud Student Financials|boolean| | | | |
|`MaximumPermissionsAccessStuFinancialsCmty`|Access Education Cloud Student Financials for Experience Cloud users|boolean| | | | |
|`MaximumPermissionsAccessSubscriber`|Access Subscriber|boolean| | | | |
|`MaximumPermissionsAccessTlntRcrtMgmtAgentforce`|Access Agentforce for Talent Recruitment Management|boolean| | | | |
|`MaximumPermissionsAccessToComplaintAgent`|Provides access to Complaint Fulfilment Agent|boolean| | | | |
|`MaximumPermissionsAccessToComplaintMgmt`|Public Complaint Management User|boolean| | | | |
|`MaximumPermissionsAccessToDisputeManagement`|Dispute Management User|boolean| | | | |
|`MaximumPermissionsAccessToServiceProcess`|Service Process User|boolean| | | | |
|`MaximumPermissionsAccessTrialInfoGuestUser`|Access Clinical Trial Information as Guest User|boolean| | | | |
|`MaximumPermissionsAccessWalkthroughs`|Take Custom Walkthroughs|boolean| | | | |
|`MaximumPermissionsAccessWealthAdvisorAgent`|Financial Advisor Assistance Agent|boolean| | | | |
|`MaximumPermissionsAccountAddressManager`|Manage Account Addresses|boolean| | | | |
|`MaximumPermissionsAccountBasedExperienceUser`|Account Based Experience User|boolean| | | | |
|`MaximumPermissionsAccountSwitcherUser`|Account Switcher User|boolean| | | | |
|`MaximumPermissionsAccsPtntSuptPgmUseEinstein`|Expose patient support programs powered by Einstein generative AI|boolean| | | | |
|`MaximumPermissionsActionPlansUserAccess`|Permission to access the Action Plans feature|boolean| | | | |
|`MaximumPermissionsActionableListCompUser`|Actionable Segmentation Outreach|boolean| | | | |
|`MaximumPermissionsActionableListConfigUser`|Actionable Segmentation Admin|boolean| | | | |
|`MaximumPermissionsActionableListCreator`|Actionable Segmentation List Manager|boolean| | | | |
|`MaximumPermissionsActionableListUser`|Actionable Segmentation Objects|boolean| | | | |
|`MaximumPermissionsActivateContract`|Activate Contracts|boolean| | | | |
|`MaximumPermissionsActivateDeactivateNonSetupFlow`|Activate or Deactivate Flows|boolean| | | | |
|`MaximumPermissionsActivateOrder`|Activate Orders|boolean| | | | |
|`MaximumPermissionsActivateSystemModeFlows`|Enable System Mode Flow Activation|boolean| | | | |
|`MaximumPermissionsActivateTenantSchemaChanges`|Activate schema changes for a given tenant.|boolean| | | | |
|`MaximumPermissionsActivationWrite`|Allows use to hit cleanroom API while creating activations.|boolean| | | | |
|`MaximumPermissionsActivitiesAccess`|Access Activities|boolean| | | | |
|`MaximumPermissionsAddAnalyticsRemoteConnections`|Add CRM Analytics Remote Connections|boolean| | | | |
|`MaximumPermissionsAddAsgntElmntToNonSetupFlow`|Add Assignment Element to Flows|boolean| | | | |
|`MaximumPermissionsAddCollFltrElmntToNonSetupFlow`|Add Collection Filter Element to Flows|boolean| | | | |
|`MaximumPermissionsAddCollSrtElmntToNonSetupFlow`|Add Collection Sort Element to Flows|boolean| | | | |
|`MaximumPermissionsAddCreaRecElmntToNonSetupFlow`|Add Create Records Element to Flows|boolean| | | | |
|`MaximumPermissionsAddDecisionElmntNonSetupFlow`|Add Decision Element to Flows|boolean| | | | |
|`MaximumPermissionsAddDelRecElmntToNonSetupFlow`|Add Delete Records Element to Flows|boolean| | | | |
|`MaximumPermissionsAddDirectMessageMembers`|Add People to Direct Messages|boolean| | | | |
|`MaximumPermissionsAddGetRecElmntToNonSetupFlow`|Add Get Records Element to Flows|boolean| | | | |
|`MaximumPermissionsAddLoopElmntToNonSetupFlow`|Add Loop Element to Flows|boolean| | | | |
|`MaximumPermissionsAddPathExprmElmntNonSetupFlow`|Add Path Experiment Element to Flows|boolean| | | | |
|`MaximumPermissionsAddSendToFlowElmntToNonSetupFlow`|Add Send to a Flow Element to Flows|boolean| | | | |
|`MaximumPermissionsAddSubflowElmntToNonSetupFlow`|Add Subflow Element to Flows|boolean| | | | |
|`MaximumPermissionsAddToActionableList`|Add to Actionable List|boolean| | | | |
|`MaximumPermissionsAddToCampaign`|Add to Campaign|boolean| | | | |
|`MaximumPermissionsAddTrfmElmntToNonSetupFlow`|Add Transform Element to Flows|boolean| | | | |
|`MaximumPermissionsAddUpdtRecElmntToNonSetupFlow`|Add Update Records Element to Flows|boolean| | | | |
|`MaximumPermissionsAddWaitToNonSetupFlow`|Add Wait Element to Flows|boolean| | | | |
|`MaximumPermissionsAddWaveNotificationRecipients`|Add Recipients to CRM Analytics Notifications|boolean| | | | |
|`MaximumPermissionsAdoptionAnalyticsUser`|Access Adoption Analytics Templates and Apps|boolean| | | | |
|`MaximumPermissionsAdvancedCsvDataImportUser`|Advanced Csv Data Import User Permission|boolean| | | | |
|`MaximumPermissionsAgentforceSalesChatGPT`|Use Agentforce Sales ChatGPT App|boolean| | | | |
|`MaximumPermissionsAgentforceSchedulingSupervisorView`|Access Agentforce Scheduling Supervisor View|boolean| | | | |
|`MaximumPermissionsAgentforceScorerActivation`|Gives users permission to activate Agentforce Scorer (Beta)|boolean| | | | |
|`MaximumPermissionsAgentforceServiceAgentUser`|Agentforce Service Agent User|boolean| | | | |
|`MaximumPermissionsAiGenActionItemCreationUser`|Create AI-Generated Action Items|boolean| | | | |
|`MaximumPermissionsAllowAIAccelerator`|View AI Accelerator Predictions.|boolean| | | | |
|`MaximumPermissionsAllowEmailIC`|Email-Based Identity Verification Option|boolean| | | | |
|`MaximumPermissionsAllowLightningLogin`|Lightning Login User|boolean| | | | |
|`MaximumPermissionsAllowOCIAvailabilityAPIs`|Use Omnichannel Inventory Availability APIs|boolean| | | | |
|`MaximumPermissionsAllowSurveyAdvancedFeatures`|Salesforce Surveys Advanced Features|boolean| | | | |
|`MaximumPermissionsAllowSurveyLimitedAdvFeatures`|Surveys Advanced Features Starter|boolean| | | | |
|`MaximumPermissionsAllowUniversalSearch`|Knowledge One|boolean| | | | |
|`MaximumPermissionsAllowViewEditConvertedLeads`|View and Edit Converted Leads|boolean| | | | |
|`MaximumPermissionsAllowViewKnowledge`|Allow View Knowledge|boolean| | | | |
|`MaximumPermissionsAlumniCommunityPages`|Alumni Community Pages|boolean| | | | |
|`MaximumPermissionsAmendAssets`|Amend Assets|boolean| | | | |
|`MaximumPermissionsAnalyticsQueryServiceConsumer`|Allow the user to run queries with the Analytics Query Service|boolean| | | | |
|`MaximumPermissionsApexRestServices`|Apex REST Services|boolean| | | | |
|`MaximumPermissionsApiEnabled`|API Enabled|boolean| | | | |
|`MaximumPermissionsApiUserOnly`|API Only User|boolean| | | | |
|`MaximumPermissionsAppFrameworkManageApp`|Access to manage the template framework apps|boolean| | | | |
|`MaximumPermissionsAppFrameworkManageTemplate`|Access to manage the template framework templates|boolean| | | | |
|`MaximumPermissionsAppFrameworkViewApp`|Access to view templated apps and assets|boolean| | | | |
|`MaximumPermissionsApplicantCommunityPages`|Applicant Community Pages|boolean| | | | |
|`MaximumPermissionsAppointmentBookingUserAccess`|Enables the Appointment Booking feature|boolean| | | | |
|`MaximumPermissionsApprovalAdmin`|Approval Admin|boolean| | | | |
|`MaximumPermissionsApprovalDesigner`|Approval Designer|boolean| | | | |
|`MaximumPermissionsArchiveArticles`|Archive Articles|boolean| | | | |
|`MaximumPermissionsAssessmentPlatformUser`|Discovery Framework Platform User|boolean| | | | |
|`MaximumPermissionsAssessmentSummaryGenAiUserAccess`|Manage Generative AI Assessment Summary|boolean| | | | |
|`MaximumPermissionsAssignConsumptionTags`|Assign Consumption Tags|boolean| | | | |
|`MaximumPermissionsAssignPermissionSets`|Assign Permission Sets|boolean| | | | |
|`MaximumPermissionsAssignTopics`|Assign Topics|boolean| | | | |
|`MaximumPermissionsAssignUserToSkill`|Assign Chat Skills to Users|boolean| | | | |
|`MaximumPermissionsAssocChgRqstAndProb`|Associate Change Requests and Problems|boolean| | | | |
|`MaximumPermissionsAssocIncAndChgRqst`|Associate Incidents and Change Requests|boolean| | | | |
|`MaximumPermissionsAssocIncAndProb`|Associate Incidents and Problems|boolean| | | | |
|`MaximumPermissionsAssocRelAndChgRqst`|Associate Releases and Change Requests|boolean| | | | |
|`MaximumPermissionsAssocRelAndInc`|Associate Releases and Incidents|boolean| | | | |
|`MaximumPermissionsAssocRelAndProb`|Associate Releases and Problems|boolean| | | | |
|`MaximumPermissionsAssociationEngineUserAccess`|User license to access Record Association Builder in Financial Services Cloud.|boolean| | | | |
|`MaximumPermissionsAttributionModelUser`|Attribution Model User|boolean| | | | |
|`MaximumPermissionsAuthorApex`|Author Apex|boolean| | | | |
|`MaximumPermissionsAuthorizePayments`|Authorize Payments|boolean| | | | |
|`MaximumPermissionsAutomatedActionsUser`|Automated Actions User|boolean| | | | |
|`MaximumPermissionsAutomaticActivityCapture`|Use Einstein Activity Capture|boolean| | | | |
|`MaximumPermissionsAutonomousAnalyticsPrivacy`|Manage Autonomous Insights Data Privacy|boolean| | | | |
|`MaximumPermissionsB2BCommerceIntegrator`|Commerce Integrator User|boolean| | | | |
|`MaximumPermissionsB2BCommerceSuperUser`|B2B Commerce Super User|boolean| | | | |
|`MaximumPermissionsB2BCommerceUser`|Commerce User|boolean| | | | |
|`MaximumPermissionsB2BMarketingAnalyticsUser`|Create B2B Marketing Analytics Apps|boolean| | | | |
|`MaximumPermissionsB2CCommerceUser`|B2C Commerce User|boolean| | | | |
|`MaximumPermissionsBACommunityAccess`|Enable community users to access Benefit Assistance objects and features.|boolean| | | | |
|`MaximumPermissionsBREAlertsUserAccess`|Access Record Alerts for Business Rules Engine|boolean| | | | |
|`MaximumPermissionsBVCommunityAccess`|Use objects in the Benefit Verification data model via Experience Cloud sites|boolean| | | | |
|`MaximumPermissionsBatchManagementUser`|Batch Management User|boolean| | | | |
|`MaximumPermissionsBehavioralHealthAppUserAccess`|Manage Behavioral Health App|boolean| | | | |
|`MaximumPermissionsBenefitManagementAccess`|Allows internal org users to access Programs, Benefits, and Goal objects and features.|boolean| | | | |
|`MaximumPermissionsBillingBatchFilterCriteriaAccess`|Billing Batch Filter Criteria Access|boolean| | | | |
|`MaximumPermissionsBillingCheckoutApiUser`|Allow users to access the Billing Checkout API.|boolean| | | | |
|`MaximumPermissionsBillingInvoiceSuperUser`|Delete Invoice and Invoice Lines|boolean| | | | |
|`MaximumPermissionsBillingParameterUpdateAccess`|Edit Billing Fields|boolean| | | | |
|`MaximumPermissionsBillingPaymentApiUser`|Apply and Unapply Payments Using APIs|boolean| | | | |
|`MaximumPermissionsBillingRefundApiUser`|Apply and Unapply Refunds Using APIs|boolean| | | | |
|`MaximumPermissionsBillingSetupAccess`|Configure Billing Settings|boolean| | | | |
|`MaximumPermissionsBillingTransactionToBSApiUser`|Access Billing Transaction to Billing Schedule API|boolean| | | | |
|`MaximumPermissionsBotManageBots`|Manage Bots|boolean| | | | |
|`MaximumPermissionsBotManageBotsTrainingData`|Manage Bots Training Data|boolean| | | | |
|`MaximumPermissionsBranchManagementUserAccess`|User license to access Branch Management in Financial Services Cloud.|boolean| | | | |
|`MaximumPermissionsBreakGlassLoginAllowed`|Break-Glass Login Allowed|boolean| | | | |
|`MaximumPermissionsBroadcaster`|Send One-to-Many Messages|boolean| | | | |
|`MaximumPermissionsBuildAgentWithSimplifiedAgentConfig`|Build Agents with Simplified Agent Configuration|boolean| | | | |
|`MaximumPermissionsBulkApiHardDelete`|Bulk API Hard Delete|boolean| | | | |
|`MaximumPermissionsBulkMacrosAllowed`|Run Macros on Multiple Records|boolean| | | | |
|`MaximumPermissionsCCMCommunityAccess`|Allows community users to access Composable Case Management objects and features.|boolean| | | | |
|`MaximumPermissionsCCMFieldAccess`|Allows internal org users to access Composable Case Management objects and features for mobile inspection.|boolean| | | | |
|`MaximumPermissionsCCUserHasBillingAccount`|Manage Energy & Utilities Billing Accounts for Experience Cloud|boolean| | | | |
|`MaximumPermissionsCCUserHasEAndUProgramAccess`|EU Experience Cloud User Program Access|boolean| | | | |
|`MaximumPermissionsCCUserHasEUCore`|Manage Energy & Utilities Objects for Experience Cloud|boolean| | | | |
|`MaximumPermissionsCCUserHasMilestoneWorkAccess`|Allows Experience Cloud users to access the tasks tied to a milestone.|boolean| | | | |
|`MaximumPermissionsCMSECEAuthoringAccess`|Migrate Enablement Content|boolean| | | | |
|`MaximumPermissionsCallCoachingUser`|Use Conversation Insights for Sales|boolean| | | | |
|`MaximumPermissionsCallExplorer`|Einstein Question and Answer for ECI Calls|boolean| | | | |
|`MaximumPermissionsCalmSobjectAccessUser`|Access Lifecycle-Managed Assets|boolean| | | | |
|`MaximumPermissionsCampDesignerSettingsSetup`|Edit Campaign Designer Settings Setup|boolean| | | | |
|`MaximumPermissionsCampaignInfluence2`|Campaign Influence|boolean| | | | |
|`MaximumPermissionsCanAccessCE`|Access Conversation Entries|boolean| | | | |
|`MaximumPermissionsCanApproveFeedPost`|Can Approve Feed Post and Comment|boolean| | | | |
|`MaximumPermissionsCanApproveUninstalledApps`|Approve Uninstalled Connected Apps|boolean| | | | |
|`MaximumPermissionsCanDoActAsUser`|Act As User|boolean| | | | |
|`MaximumPermissionsCanEditDataPrepRecipe`|Edit Dataset Recipes|boolean| | | | |
|`MaximumPermissionsCanEditPrompts`|Design and Deliver In-App Guidance|boolean| | | | |
|`MaximumPermissionsCanExitFlowViaAPI`|Exit Flow Via API|boolean| | | | |
|`MaximumPermissionsCanInitiateMessagingSessions`|Initiate Messaging Sessions|boolean| | | | |
|`MaximumPermissionsCanInsertFeedSystemFields`|Insert System Field Values for Chatter Feeds|boolean| | | | |
|`MaximumPermissionsCanManageMaps`|Manage CRM Analytics Custom Maps|boolean| | | | |
|`MaximumPermissionsCanMarketingUserDebugFlow`|Can Marketing User Debug Marketing Flows|boolean| | | | |
|`MaximumPermissionsCanQueryForeignTables`|Ungoverned External Table Access|boolean| | | | |
|`MaximumPermissionsCanRunAnalysis`|Can Run Einstein Discovery for Reports|boolean| | | | |
|`MaximumPermissionsCanSendInitialSMSToIndividual`|Send Initial SMS Message to Individual|boolean| | | | |
|`MaximumPermissionsCanToggleCallRecordings`|Control Call Recording|boolean| | | | |
|`MaximumPermissionsCanUpdateEmailMessage`|Update Email Messages|boolean| | | | |
|`MaximumPermissionsCanUseNewDashboardBuilder`|Drag-and-Drop Dashboard Builder|boolean| | | | |
|`MaximumPermissionsCanVerifyComment`|Verify Answers to Chatter Questions|boolean| | | | |
|`MaximumPermissionsCanViewDataPrepRecipe`|Recipes View Only|boolean| | | | |
|`MaximumPermissionsCancelAssets`|Cancel Assets|boolean| | | | |
|`MaximumPermissionsCaptureAndReversePayments`|Capture and Reverse Payments|boolean| | | | |
|`MaximumPermissionsCareManagementUserAccess`|Enable the Integrated Care Management User Access in a Salesforce org.|boolean| | | | |
|`MaximumPermissionsCarePlansAccess`|Allows internal org users to access Care Plans objects and features.|boolean| | | | |
|`MaximumPermissionsCaseProceedingsAccess`|Allows internal org users to access case proceedings feature.|boolean| | | | |
|`MaximumPermissionsCaseReferralAccess`|Allows internal org users to access referral feature.|boolean| | | | |
|`MaximumPermissionsCdcReportingCreateReports`|Allow access to creating and editing reports in Data Cloud Reporting|boolean| | | | |
|`MaximumPermissionsCdcReportingManageFolders`|Allow access to managing folders in Data Cloud Reporting|boolean| | | | |
|`MaximumPermissionsCdcReportingViewReports`|Allow access to viewing reports in Data Cloud Reporting|boolean| | | | |
|`MaximumPermissionsCdpConnectionManagementUser`|Manage Data Cloud connections|boolean| | | | |
|`MaximumPermissionsCdpPerUserConnectionManagement`|Manage Data Cloud Per User connections|boolean| | | | |
|`MaximumPermissionsChainOfCustodyUser`|Manage Chain Of Custody Features|boolean| | | | |
|`MaximumPermissionsChangeDashboardColors`|Change Dashboard Colors|boolean| | | | |
|`MaximumPermissionsChangeTargetAssignee`|Change Cadence Target Assignees|boolean| | | | |
|`MaximumPermissionsChannelPartnerInventoryReadOnlyUser`|View Channel Partner Inventory|boolean| | | | |
|`MaximumPermissionsChatterComposeUiCodesnippet`|Allow Inclusion of Code Snippets from UI|boolean| | | | |
|`MaximumPermissionsChatterEditOwnPost`|Edit My Own Posts|boolean| | | | |
|`MaximumPermissionsChatterEditOwnRecordPost`|Edit Posts on Records I Own|boolean| | | | |
|`MaximumPermissionsChatterFileLink`|Create Public Links|boolean| | | | |
|`MaximumPermissionsChatterInternalUser`|Chatter Internal User|boolean| | | | |
|`MaximumPermissionsChatterInviteExternalUsers`|Invite Customers To Chatter|boolean| | | | |
|`MaximumPermissionsChatterOwnGroups`|Create and Own New Chatter Groups|boolean| | | | |
|`MaximumPermissionsCitrixVDIPlatform`|Access Virtual Desktop Infrastructure for Voice Calls through Citrix|boolean| | | | |
|`MaximumPermissionsClaimUnclaimNumber`|Manage Numbers|boolean| | | | |
|`MaximumPermissionsClauseDEUser`|Allows users to use clauses in Digital Experience sites|boolean| | | | |
|`MaximumPermissionsClauseDesigner`|Allows clause designers to create and manage clauses|boolean| | | | |
|`MaximumPermissionsClauseUser`|Allows users to use clauses within documents|boolean| | | | |
|`MaximumPermissionsClientSecretRotation`|Allow consumer key and secret rotation|boolean| | | | |
|`MaximumPermissionsCloseConversations`|Close Conversation Threads|boolean| | | | |
|`MaximumPermissionsCodeBuilderUser`|Code Builder User|boolean| | | | |
|`MaximumPermissionsCollectionsAndRecoveryAdmin`|Create promise to pay records, view collection plan details, and update the status of collections.|boolean| | | | |
|`MaximumPermissionsCollectionsAndRecoverySpecialist`|Set up and manage collections.|boolean| | | | |
|`MaximumPermissionsCombAuthAndCapPayments`|Allow Sale Payments|boolean| | | | |
|`MaximumPermissionsCommerceEntitlementIntegrator`|Commerce Buyer and Entitlements Integrator|boolean| | | | |
|`MaximumPermissionsCommerceShipmentIntegrator`|Commerce Shipment User|boolean| | | | |
|`MaximumPermissionsCommerceTaxApiUser`|Tax API User|boolean| | | | |
|`MaximumPermissionsComplaintsManagementAccess`|Provides access to Complaints Management features and objects.|boolean| | | | |
|`MaximumPermissionsConductEvaluations`|Conduct Evaluations|boolean| | | | |
|`MaximumPermissionsConfigCompliantDataSharing`|Configure Compliant Data Sharing|boolean| | | | |
|`MaximumPermissionsConfigCustomRecs`|Configure Custom Recommendations|boolean| | | | |
|`MaximumPermissionsConfigureCCTarget`|Allow user to configure communication capping activation target.|boolean| | | | |
|`MaximumPermissionsConfigureCommunicationCapping`|Allow user to configure communication capping.|boolean| | | | |
|`MaximumPermissionsConfigureDataspaceScope`|Configure Dataspace Scope|boolean| | | | |
|`MaximumPermissionsConfigureLiveMessage`|Configure Messaging|boolean| | | | |
|`MaximumPermissionsConfigureMerchantAccounts`|Set up Payments Merchant Accounts|boolean| | | | |
|`MaximumPermissionsConfigurePayments`|Configure Payments|boolean| | | | |
|`MaximumPermissionsConnectOrgToEnvironmentHub`|Connect Organization to Environment Hub|boolean| | | | |
|`MaximumPermissionsConsentApiUpdate`|Update Consent Preferences Using REST API|boolean| | | | |
|`MaximumPermissionsConsentBannerSettingsSetup`|Manage Consent Banner Settings|boolean| | | | |
|`MaximumPermissionsContactCenterAgentUserAccess`|Manage Contact Center Rep for Health Cloud|boolean| | | | |
|`MaximumPermissionsContactCenterUserAccess`|Manage Contact Center for Health Cloud|boolean| | | | |
|`MaximumPermissionsContactInspectorUser`|Access Contact Intelligence View in Partner Sites|boolean| | | | |
|`MaximumPermissionsContentAdministrator`|Manage Salesforce CRM Content|boolean| | | | |
|`MaximumPermissionsContentHubUploadAWSS3User`|Upload Files to Amazon S3|boolean| | | | |
|`MaximumPermissionsContentHubUser`|Files Connect Cloud|boolean| | | | |
|`MaximumPermissionsContentWorkspaces`|Access Libraries|boolean| | | | |
|`MaximumPermissionsContextServiceAdmin`|Context Service Admin user.|boolean| | | | |
|`MaximumPermissionsContextServiceEmbedAdmin`|Context Service Embed Admin user.|boolean| | | | |
|`MaximumPermissionsContextServiceRuntime`|Context Service Run time user.|boolean| | | | |
|`MaximumPermissionsContractorHasEUProgramAccess`|Contractor Program Access|boolean| | | | |
|`MaximumPermissionsContractorHasWorkReportAccess`|Manage Contractor Work Report|boolean| | | | |
|`MaximumPermissionsConversationCatchupUser`|View Conversation Catch-Up|boolean| | | | |
|`MaximumPermissionsConvertLeads`|Convert Leads|boolean| | | | |
|`MaximumPermissionsConvertProspect`|Convert Prospect|boolean| | | | |
|`MaximumPermissionsCoordinateClinicalTrials`|Coordinate clinical trial tasks like candidate outreach programs.|boolean| | | | |
|`MaximumPermissionsCoordinateClnclTrialExprcUsr`|Coordinate clinical trial tasks like candidate outreach programs as an Experience Cloud user.|boolean| | | | |
|`MaximumPermissionsCoreCPQUser`|Manage Revenue Cloud|boolean| | | | |
|`MaximumPermissionsCorePricingAdmin`|Salesforce Pricing: Admin user|boolean| | | | |
|`MaximumPermissionsCorePricingDesignTimeUser`|Salesforce Pricing: Design time user|boolean| | | | |
|`MaximumPermissionsCorePricingManager`|Salesforce Pricing: Manager|boolean| | | | |
|`MaximumPermissionsCorePricingRunTimeUser`|Salesforce Pricing: Run time user|boolean| | | | |
|`MaximumPermissionsCosellAuthSetupUser`|Establish an Approved PRM External Integration|boolean| | | | |
|`MaximumPermissionsCosellExportUser`|Export Vendor Records to an Authorized Partner Org|boolean| | | | |
|`MaximumPermissionsCountInventory`|Count Inventory|boolean| | | | |
|`MaximumPermissionsCreateClosePlan`|Allow access to Einstein Close Plan in Einstein Copilot|boolean| | | | |
|`MaximumPermissionsCreateConsent`|Create Consent|boolean| | | | |
|`MaximumPermissionsCreateCustomizeDashboards`|Create and Customize Dashboards|boolean| | | | |
|`MaximumPermissionsCreateCustomizeFilters`|Create and Customize List Views|boolean| | | | |
|`MaximumPermissionsCreateCustomizeReports`|Create and Customize Reports|boolean| | | | |
|`MaximumPermissionsCreateDPEDefinitionWithDerivedFields`|Create DPE Definition With Derived Fields|boolean| | | | |
|`MaximumPermissionsCreateDashboardFolders`|Create Dashboard Folders|boolean| | | | |
|`MaximumPermissionsCreateEditNonSetupFlow`|Create or Edit Flows|boolean| | | | |
|`MaximumPermissionsCreateLtngTempFolder`|Create Folders for Lightning Email Templates|boolean| | | | |
|`MaximumPermissionsCreateLtngTempInPub`|Manage Public Lightning Email Templates|boolean| | | | |
|`MaximumPermissionsCreateModActTrigNonSetupFlow`|Create or Modify Activation-Triggered Flows|boolean| | | | |
|`MaximumPermissionsCreateModCadenceNonSetupFlow`|CreateModCadenceNonSetupFlow|boolean| | | | |
|`MaximumPermissionsCreateModCampaignMemberTrigNonSetupFlow`|Create or Modify Campaign Member Flows|boolean| | | | |
|`MaximumPermissionsCreateModDGTrigNonSetupFlow`|Create or Modify Flows with Data Graph Event Triggers|boolean| | | | |
|`MaximumPermissionsCreateModIndRecNonSetupFlow`|Create or Modify Flows with Individual Related Record Event Triggers|boolean| | | | |
|`MaximumPermissionsCreateModListTrigNonSetupFlow`|Create or Modify List Triggered Flows|boolean| | | | |
|`MaximumPermissionsCreateModRecordQueryFlow`|Create or Modify Record Query Flows|boolean| | | | |
|`MaximumPermissionsCreatePackaging`|Create AppExchange Packages|boolean| | | | |
|`MaximumPermissionsCreateQuickCadence`|Create and Edit Quick Cadences|boolean| | | | |
|`MaximumPermissionsCreateReductionOrder`|Create Reduction Orders|boolean| | | | |
|`MaximumPermissionsCreateReportFolders`|Create Report Folders|boolean| | | | |
|`MaximumPermissionsCreateReportInLightning`|Report Builder (Lightning Experience)|boolean| | | | |
|`MaximumPermissionsCreateStandardCadence`|Create and Edit Standard Cadences|boolean| | | | |
|`MaximumPermissionsCreateTask`|Create Task|boolean| | | | |
|`MaximumPermissionsCreateTopics`|Create Topics|boolean| | | | |
|`MaximumPermissionsCreateUpdateSDDDataset`|Create and Update Einstein Discovery Datasets|boolean| | | | |
|`MaximumPermissionsCreateUpdateSDDStory`|Create and Update Einstein Discovery Models|boolean| | | | |
|`MaximumPermissionsCreateWorkBadgeDefinition`|Create custom Badge Definitions|boolean| | | | |
|`MaximumPermissionsCreateWorkspaces`|Create Libraries|boolean| | | | |
|`MaximumPermissionsCreditMemoAPIUser`|Credit Memo API User|boolean| | | | |
|`MaximumPermissionsCreditMemoRefundApiUser`|Process Unreferenced Refunds|boolean| | | | |
|`MaximumPermissionsCrisisCenterUserAccess`|Manage Crisis Support Center Management App|boolean| | | | |
|`MaximumPermissionsCustomAppsOnFSMobile`|Custom Applications for Field Service Mobile|boolean| | | | |
|`MaximumPermissionsCustomMobileAppsAccess`|Access Custom Mobile Apps|boolean| | | | |
|`MaximumPermissionsCustomSidebarOnAllPages`|Show Custom Sidebar On All Pages|boolean| | | | |
|`MaximumPermissionsCustomizeApplication`|Customize Application|boolean| | | | |
|`MaximumPermissionsDFODesignerUser`|Grants Fulfillment Designer access to DRO|boolean| | | | |
|`MaximumPermissionsDFOManagerOperatorUser`|Grants Fulfillment Manager or Fulfillment Operator access to DRO|boolean| | | | |
|`MaximumPermissionsDPEOnDemandAccess`|DPEOnDemandAccess|boolean| | | | |
|`MaximumPermissionsDROOrchestrateTransactionUser`|Submit Transactions and Orchestrate User|boolean| | | | |
|`MaximumPermissionsDROOrderSubmitInitiateUser`|Submit Transactions User|boolean| | | | |
|`MaximumPermissionsDataCleanRoomQueryAccess`|Run Clean Room Queries|boolean| | | | |
|`MaximumPermissionsDataCleanRoomReadAccess`|Access Clean Rooms|boolean| | | | |
|`MaximumPermissionsDataCleanRoomSetupAccess`|Manage Clean Room Packages|boolean| | | | |
|`MaximumPermissionsDataCleanRoomWriteAccess`|Manage Clean Room Collaborations and Mapped Templates|boolean| | | | |
|`MaximumPermissionsDataCloudIngestionApi`|Send Data to Data Cloud|boolean| | | | |
|`MaximumPermissionsDataExport`|Weekly Data Export|boolean| | | | |
|`MaximumPermissionsDataPipelinesAppConsumer`|Permission to access Data Pipelines license|boolean| | | | |
|`MaximumPermissionsDebitMemoAPIUser`|Manage Debit Memos|boolean| | | | |
|`MaximumPermissionsDecimalQuantityDesigntime`|Decimal Quantity Design time Access|boolean| | | | |
|`MaximumPermissionsDecimalQuantityRuntime`|Decimal Quantity Runtime Access|boolean| | | | |
|`MaximumPermissionsDecisionTableExecUserAccess`|Run Decision Tables|boolean| | | | |
|`MaximumPermissionsDecodePreferenceCenterToken`|Decode Preference Manager Token|boolean| | | | |
|`MaximumPermissionsDelegatedContactCenterAdmin`|Salesforce Voice Delegated Contact Center Admin|boolean| | | | |
|`MaximumPermissionsDelegatedPortalUserAdmin`|Delegated External User Administrator|boolean| | | | |
|`MaximumPermissionsDelegatedTwoFactor`|Manage MFA in User Interface|boolean| | | | |
|`MaximumPermissionsDeleteActivatedContract`|Delete Activated Contracts|boolean| | | | |
|`MaximumPermissionsDeleteChangeRequest`|Delete Change Request|boolean| | | | |
|`MaximumPermissionsDeleteCrMemoAndInvoice`|Delete Credit Memo and Invoice|boolean| | | | |
|`MaximumPermissionsDeleteIncident`|Delete Incident|boolean| | | | |
|`MaximumPermissionsDeleteNonSetupFlow`|Delete Flows|boolean| | | | |
|`MaximumPermissionsDeleteProblem`|Delete Problem|boolean| | | | |
|`MaximumPermissionsDeleteRevenueRecords`|Allow Revenue Records Deletion|boolean| | | | |
|`MaximumPermissionsDeleteSalesforceFiles`|Delete Salesforce Files|boolean| | | | |
|`MaximumPermissionsDeleteTopics`|Delete Topics|boolean| | | | |
|`MaximumPermissionsDerivedPricing`|Provides create, read, and edit access to all derived pricing objects and features.|boolean| | | | |
|`MaximumPermissionsDesignContextRule`|Manage Context Rules|boolean| | | | |
|`MaximumPermissionsDesignOrigWkstDef`|Design Origination Worksheet Definitions|boolean| | | | |
|`MaximumPermissionsDetermineCrmRecordForIndv`|Individual Preferred Record Decision|boolean| | | | |
|`MaximumPermissionsDfoAdminUser`|Grants administrator access to DRO|boolean| | | | |
|`MaximumPermissionsDigitalAgentUser`|Use Custom Agents|boolean| | | | |
|`MaximumPermissionsDigitalHealthInsMedicareUser`|Digital Health Insurance Medicare Sales|boolean| | | | |
|`MaximumPermissionsDigitalHealthInsPCMedicareUser`|Digital Health Insurance Medicare Sales Partner Community|boolean| | | | |
|`MaximumPermissionsDigitalHealthInsUser`|Digital Health Insurance User|boolean| | | | |
|`MaximumPermissionsDigitalLendingAdminUser`|Digital Lending Admin User|boolean| | | | |
|`MaximumPermissionsDigitalLendingEditReadOnly`|Digital Lending Edit Read Only Party Related Records|boolean| | | | |
|`MaximumPermissionsDigitalLendingIndiaAdminUser`|Digital Lending India Admin User|boolean| | | | |
|`MaximumPermissionsDigitalLendingUser`|Digital Lending User|boolean| | | | |
|`MaximumPermissionsDigitalLendingWorkbench`|Digital Lending Workbench|boolean| | | | |
|`MaximumPermissionsDisbursementUserAccess`|Grant users access to Benefit Disbursement features.|boolean| | | | |
|`MaximumPermissionsDiscoUser`|Customize Distributed Marketing and Alerts|boolean| | | | |
|`MaximumPermissionsDiseaseSurveillance`|Disease Surveillance|boolean| | | | |
|`MaximumPermissionsDiseaseSurveillanceCmtyAccess`|Enables the use of objects in the Disease Surveillance data model by Experience cloud site users.|boolean| | | | |
|`MaximumPermissionsDistributeFromPersWksp`|Create Content Deliveries|boolean| | | | |
|`MaximumPermissionsDocGenDesigner`|Enables Designers to create Document Templates.|boolean| | | | |
|`MaximumPermissionsDocGenRuntimeCCUser`|Enables Customers and Partners to generate documents via communities.|boolean| | | | |
|`MaximumPermissionsDocGenRuntimeUser`|Enables Business users to generate documents.|boolean| | | | |
|`MaximumPermissionsDocumentAutomationUserAccess`|User license to access IntelligentDocumentAutomation in Financial Services Cloud.|boolean| | | | |
|`MaximumPermissionsDocumentBuilder`|Document Builder|boolean| | | | |
|`MaximumPermissionsDocumentChecklistUserAccess`|User license to access the Document Checklist features.|boolean| | | | |
|`MaximumPermissionsDocumentWorkspaceCmtyAccess`|Permission to access Intelligent Document Workspace for community users|boolean| | | | |
|`MaximumPermissionsDocumentWorkspaceUserAccess`|Permission to access Intelligent Document Workspace|boolean| | | | |
|`MaximumPermissionsDownloadMaliciousFiles`|Download Malicious Files|boolean| | | | |
|`MaximumPermissionsDownloadPackageVersionZips`|Download Package Version Zip Files|boolean| | | | |
|`MaximumPermissionsDynamicAssessmentAccess`|Access Dynamic Assessments|boolean| | | | |
|`MaximumPermissionsDynamicAssessmentCmtyAccess`|Access Dynamic Assessments for Community Users|boolean| | | | |
|`MaximumPermissionsDynamicAssessmentMigrationAccess`|Migrate Dynamic Assessments Data|boolean| | | | |
|`MaximumPermissionsDynamicCommonOrchestratorUser`|Dynamic Common Orchestrator User|boolean| | | | |
|`MaximumPermissionsEGPTSalesSummariesUser`|Einstein Sales Summaries User|boolean| | | | |
|`MaximumPermissionsEGPTServiceEmailUser`|Use Einstein Service Email Assistant|boolean| | | | |
|`MaximumPermissionsEMIAdmin`|Marketing Intelligence Admin permissions|boolean| | | | |
|`MaximumPermissionsEMIMarketingDataSpecialist`|Marketing Intelligence Marketing Data Specialist permissions|boolean| | | | |
|`MaximumPermissionsEMIMarketingManager`|Marketing Intelligence Marketing Manager permissions|boolean| | | | |
|`MaximumPermissionsEditASEFields`|Update One Sync Engine Data|boolean| | | | |
|`MaximumPermissionsEditAccountScoreFields`|View Account Scores|boolean| | | | |
|`MaximumPermissionsEditActivatedOrders`|Edit Activated Orders|boolean| | | | |
|`MaximumPermissionsEditBillingInfo`|Manage Billing|boolean| | | | |
|`MaximumPermissionsEditBrandTemplates`|Manage Letterheads|boolean| | | | |
|`MaximumPermissionsEditCalculationStatusOnQuoteOrder`|Edit Calculation Status on Quote and Order|boolean| | | | |
|`MaximumPermissionsEditCaseComments`|Edit Case Comments|boolean| | | | |
|`MaximumPermissionsEditDeliveryInformation`|Edit Delivery Information|boolean| | | | |
|`MaximumPermissionsEditEvent`|Edit Events|boolean| | | | |
|`MaximumPermissionsEditHtmlTemplates`|Edit HTML Templates|boolean| | | | |
|`MaximumPermissionsEditIQFields`|Update Activity Metrics Data|boolean| | | | |
|`MaximumPermissionsEditKnowledge`|Manage Articles|boolean| | | | |
|`MaximumPermissionsEditManagedOrderSummaries`|Edit Managed Order Summaries|boolean| | | | |
|`MaximumPermissionsEditMyDashboards`|Edit My Dashboards|boolean| | | | |
|`MaximumPermissionsEditMyReports`|Edit My Reports|boolean| | | | |
|`MaximumPermissionsEditOppLineItemUnitPrice`|Edit Opportunity Product Sales Price|boolean| | | | |
|`MaximumPermissionsEditOrderManagementBillingType`|Edit the OrderManagementBillingType field in the SalesChannel object.|boolean| | | | |
|`MaximumPermissionsEditOrigWkstResult`|Edit Origination Worksheet Results|boolean| | | | |
|`MaximumPermissionsEditPublicDocuments`|Manage Public Documents|boolean| | | | |
|`MaximumPermissionsEditPublicFilters`|Manage Public List Views|boolean| | | | |
|`MaximumPermissionsEditPublicTemplates`|Manage Public Classic Email Templates|boolean| | | | |
|`MaximumPermissionsEditReadonlyFields`|Edit Read Only Fields|boolean| | | | |
|`MaximumPermissionsEditRepricing`|Edit Repricing Information|boolean| | | | |
|`MaximumPermissionsEditTask`|Edit Tasks|boolean| | | | |
|`MaximumPermissionsEditTopics`|Edit Topics|boolean| | | | |
|`MaximumPermissionsEditTranslation`|Article Translation - Edit|boolean| | | | |
|`MaximumPermissionsEditUnmanagedOrderSummaries`|Edit Unmanaged Order Summaries|boolean| | | | |
|`MaximumPermissionsEinsteinAgentPlatformBuilder`|Manage AI Agents|boolean| | | | |
|`MaximumPermissionsEinsteinCopilotBuilder`|Manage Agentforce Default Agent|boolean| | | | |
|`MaximumPermissionsEinsteinCopilotUser`|Use Agentforce Default Agent|boolean| | | | |
|`MaximumPermissionsEinsteinDecidePath`|Einstein Decide Path|boolean| | | | |
|`MaximumPermissionsEinsteinGPTSalesEmailsUser`|Use Einstein Sales Emails|boolean| | | | |
|`MaximumPermissionsEinsteinMCDesignerUser`|Access Marketing Cloud Campaign Designer|boolean| | | | |
|`MaximumPermissionsEinsteinReplyManager`|Manage Replies for Einstein Reply Recommendations|boolean| | | | |
|`MaximumPermissionsEinsteinSalesCoachAgent`|Agentforce Sales Coach|boolean| | | | |
|`MaximumPermissionsEinsteinSalesRepFdbkUser`|Use Einstein Coach|boolean| | | | |
|`MaximumPermissionsEinsteinSdrAAPerm`|Enables users to assign EinsteinSdr Automated Action rule.|boolean| | | | |
|`MaximumPermissionsEinsteinSdrAccessPerm`|Use Agentforce SDR Agent App|boolean| | | | |
|`MaximumPermissionsEinsteinSdrConfigPerm`|Configure Agentforce SDR Agent App|boolean| | | | |
|`MaximumPermissionsEinsteinSdrWorkerPerm`|Engage Prospects as an Agentforce Sales Development Agent|boolean| | | | |
|`MaximumPermissionsEmailAdministration`|Email Administration|boolean| | | | |
|`MaximumPermissionsEmailMass`|Mass Email|boolean| | | | |
|`MaximumPermissionsEmailSingle`|Send Email|boolean| | | | |
|`MaximumPermissionsEmailTemplateManagement`|Manage Email Templates|boolean| | | | |
|`MaximumPermissionsEmbeddedMessagingAgent`|Enhanced Chat Rep|boolean| | | | |
|`MaximumPermissionsEmployee2Access`|Access Employee2|boolean| | | | |
|`MaximumPermissionsEmployeeAccess`|Access Employee|boolean| | | | |
|`MaximumPermissionsEmployeeExperience`|Access Employee Experience|boolean| | | | |
|`MaximumPermissionsEnableBCTransactionPolling`|Enable blockchain transaction polling API|boolean| | | | |
|`MaximumPermissionsEnableCommunityAppLauncher`|Show App Launcher in Experience Cloud Sites|boolean| | | | |
|`MaximumPermissionsEnableConfigurationLogAccess`|Read and write configuration logs|boolean| | | | |
|`MaximumPermissionsEnableIPFSUpload`|Allow blockchain data upload|boolean| | | | |
|`MaximumPermissionsEnableNotifications`|Send Outbound Messages|boolean| | | | |
|`MaximumPermissionsEnablementAdmin`|Design and Deliver Enablement Programs|boolean| | | | |
|`MaximumPermissionsEnablementUser`|Take Enablement Programs|boolean| | | | |
|`MaximumPermissionsEngagementConfigUser`|Engagement Config User|boolean| | | | |
|`MaximumPermissionsEnhancedSalesMobileExp`|Salesforce Mobile App: Native Seller Experience|boolean| | | | |
|`MaximumPermissionsEnteredJourneyBuilder`|Journey Builder Contact Entered|boolean| | | | |
|`MaximumPermissionsEntityAccessHealthCloudCommunity`|Additional Objects for Health Cloud Features in Experience Cloud|boolean| | | | |
|`MaximumPermissionsEvidenceManagementAccess`|Provides access to the Evidence Management feature and objects.|boolean| | | | |
|`MaximumPermissionsExecuteContentAgentWorkflows`|Execute Content Agent Workflows|boolean| | | | |
|`MaximumPermissionsExecutePromptTemplates`|Execute Prompt Templates|boolean| | | | |
|`MaximumPermissionsExitedJourneyBuilder`|Journey Builder Contact Exited|boolean| | | | |
|`MaximumPermissionsExplainabilityCmtyAccess`|Provides site users with access to Decision Explainers features and APIs.|boolean| | | | |
|`MaximumPermissionsExplainabilityUserAccess`|Provides internal Org users with access to Decision Explainer features and APIs.|boolean| | | | |
|`MaximumPermissionsExportReport`|Export Reports|boolean| | | | |
|`MaximumPermissionsExternalClientAppAdmin`|View all External Client Apps, view their settings, and edit their policies|boolean| | | | |
|`MaximumPermissionsExternalClientAppDeveloper`|Create, edit, and delete External Client Apps|boolean| | | | |
|`MaximumPermissionsExternalClientAppViewer`|View all External Client Apps|boolean| | | | |
|`MaximumPermissionsFHIRCmtyAccess`|Use objects in the Clinical data model via Experience Cloud sites|boolean| | | | |
|`MaximumPermissionsFSCAlertFrameworkUserAccess`|Access Record Alerts|boolean| | | | |
|`MaximumPermissionsFSCArcGraphCommunityUser`|Access Actionable Relationship Center for partner users|boolean| | | | |
|`MaximumPermissionsFSCB2BUserAccess`|Grants access to B2B features|boolean| | | | |
|`MaximumPermissionsFSCInsClaimMgmtPlatformUser`|Insurance Claim Management Platform User|boolean| | | | |
|`MaximumPermissionsFSCInsPolicyAdminPlatformUser`|Insurance Policy Administration Platform User|boolean| | | | |
|`MaximumPermissionsFSCInsuranceCmpCmtyAccess`|Access Insurance Lightning Components|boolean| | | | |
|`MaximumPermissionsFSCInsuranceCmpLexOnlyAccess`|Access Insurance Lightning Components|boolean| | | | |
|`MaximumPermissionsFSCInsurancePlatformUser`|Access Insurance Objects|boolean| | | | |
|`MaximumPermissionsFSCIntegrationUser`|Manage Financial Services Standard Objects via Integration User|boolean| | | | |
|`MaximumPermissionsFSCReferralAdminPerm`|Administer FSC Referral Settings|boolean| | | | |
|`MaximumPermissionsFSCReferralUserPerm`|Manage FSC Referral|boolean| | | | |
|`MaximumPermissionsFeedPinning`|Pin Posts in Feeds|boolean| | | | |
|`MaximumPermissionsFetchTenantSchemaChanges`|Fetch schema changes for a given tenant.|boolean| | | | |
|`MaximumPermissionsFieldServiceAccess`|Field Service Standard|boolean| | | | |
|`MaximumPermissionsFieldServiceCopilotActions`|Access Agent Topics and Actions for Field Service|boolean| | | | |
|`MaximumPermissionsFieldServiceDispatcher`|Field Service Dispatcher|boolean| | | | |
|`MaximumPermissionsFieldServiceLastMile`|Field Service Appointment Assistant|boolean| | | | |
|`MaximumPermissionsFieldServiceMobileApp`|Field Service Mobile|boolean| | | | |
|`MaximumPermissionsFieldServiceScheduling`|Field Service Scheduling|boolean| | | | |
|`MaximumPermissionsFieldServiceVoiceToForm`|Access Field Service Data Capture Voice to Form|boolean| | | | |
|`MaximumPermissionsFieldServiceVoiceToRecordEdit`|Access Field Service Voice to Record Edit|boolean| | | | |
|`MaximumPermissionsFinancialServices2UserAccess`|Access Actionable Relationship Center|boolean| | | | |
|`MaximumPermissionsFindPastCollaborators`|Allow access to Find Past Collaborators in Einstein Copilot.|boolean| | | | |
|`MaximumPermissionsFlowUFLRequired`|Require Flow User Feature License|boolean| | | | |
|`MaximumPermissionsForceTwoFactor`|Multi-Factor Authentication for User Interface Logins|boolean| | | | |
|`MaximumPermissionsForecastingAgentUser`|Guide Forecasting with AI Agents|boolean| | | | |
|`MaximumPermissionsForwardToBotOrAgent`|Forward to Bot or Agent|boolean| | | | |
|`MaximumPermissionsFreezeUsers`|Freeze Users|boolean| | | | |
|`MaximumPermissionsFscPlansAndGoalsUser`|Plans and Goals User|boolean| | | | |
|`MaximumPermissionsGenEmailResponseUser`|View, Edit, and Post Service Emails|boolean| | | | |
|`MaximumPermissionsGenReplyRecommendationUser`|View, Edit, and Post Service Replies|boolean| | | | |
|`MaximumPermissionsGetConversationTranscripts`|Get Conversation Transcripts|boolean| | | | |
|`MaximumPermissionsGetProductPricing`|Allow access to Get Product Pricing in Einstein Copilot|boolean| | | | |
|`MaximumPermissionsGetRecordDetailsUserAccess`|Get Record Details|boolean| | | | |
|`MaximumPermissionsGetSmartDataDiscovery`|View Einstein Discovery Recommendations|boolean| | | | |
|`MaximumPermissionsGetSmartDataDiscoveryExternal`|View Einstein Discovery Recommendations Via Connect API|boolean| | | | |
|`MaximumPermissionsGiveRecognitionBadge`|Give Recognition Badges in Experience Builder Sites|boolean| | | | |
|`MaximumPermissionsGovernNetworks`|Manage Experiences|boolean| | | | |
|`MaximumPermissionsGrantOutboundBundling`|Grant Outbound Bundling|boolean| | | | |
|`MaximumPermissionsGroupMembershipCmtyUsr`|Group Membership Experience Cloud User|boolean| | | | |
|`MaximumPermissionsGroupMembershipPsl`|Group Membership|boolean| | | | |
|`MaximumPermissionsHCMedTherapyMgmtUser`|Manage your Medication Therapy Reviews with Medication Management.|boolean| | | | |
|`MaximumPermissionsHasUnlimitedErbScoringRequests`|User Has Unlimited Erb Model Scoring|boolean| | | | |
|`MaximumPermissionsHasUnlimitedNBAExecutions`|User Has Unlimited Next Best Action Strategy Executions|boolean| | | | |
|`MaximumPermissionsHcAdvancedTherapyUser`|Manage Advanced Therapy Orchestration features|boolean| | | | |
|`MaximumPermissionsHcMedReconciliationUser`|Perform Medication Reconciliation with Medication Management.|boolean| | | | |
|`MaximumPermissionsHcPnmSiteUser`|Use objects in the Provider Network Management data model via Experience Cloud sites|boolean| | | | |
|`MaximumPermissionsHeadlessCMSAccess`|Enable Salesforce CMS Integration|boolean| | | | |
|`MaximumPermissionsHeadlessConfiguratorUser`|Product Configurator API User|boolean| | | | |
|`MaximumPermissionsHeadlessPublishNudges`|Headless Publish Nudges User|boolean| | | | |
|`MaximumPermissionsHealthAgent`|Health Assistive Agent|boolean| | | | |
|`MaximumPermissionsHealthCloudCmtyAccess`|Provides access to Health Cloud data for Community users.|boolean| | | | |
|`MaximumPermissionsHealthCloudPnmReadAccess`|Use Health Cloud Provider Network Management Objects|boolean| | | | |
|`MaximumPermissionsHealthCloudStarter`|Health Cloud Starter|boolean| | | | |
|`MaximumPermissionsHealthCloudUtilizationMgmtUser`|Manage Health Cloud Utilization Management|boolean| | | | |
|`MaximumPermissionsHideReadByList`|Hide the Seen By List|boolean| | | | |
|`MaximumPermissionsHighVelocitySalesUser`|Sales Engagement User|boolean| | | | |
|`MaximumPermissionsHydratePromptTemplateIA`|Hydrate Prompt Template IA|boolean| | | | |
|`MaximumPermissionsIcmCmtyAccess`|Enables the use of objects in the Integrated Care Management data model by Experience cloud site users.|boolean| | | | |
|`MaximumPermissionsIdentityConnect`|Use Identity Connect|boolean| | | | |
|`MaximumPermissionsIdentityEnabled`|Use Identity Features|boolean| | | | |
|`MaximumPermissionsIdentityVerificationUserAccess`|Permission to access Identity Verification|boolean| | | | |
|`MaximumPermissionsImportCustomObjects`|Import Custom Objects|boolean| | | | |
|`MaximumPermissionsImportLeads`|Import Leads|boolean| | | | |
|`MaximumPermissionsImportPersonal`|Import Personal Contacts|boolean| | | | |
|`MaximumPermissionsInboundLeadGenAgentConfigurePerm`|Set Up Inbound Lead Generation|boolean| | | | |
|`MaximumPermissionsInboundLeadGenAgentPerm`|Inbound Lead Generation Autonomous User|boolean| | | | |
|`MaximumPermissionsInboundMigrationToolsUser`|Deploy Change Sets|boolean| | | | |
|`MaximumPermissionsIndustriesCausalAnalysisAdmin`|Industries Causal Analysis Admin|boolean| | | | |
|`MaximumPermissionsIndustriesCausalAnalysisUser`|Industries Causal Analysis User|boolean| | | | |
|`MaximumPermissionsIndustriesEpcNextPilot`|Industries Epc Next Pilot|boolean| | | | |
|`MaximumPermissionsIndustryMilestonePlatformUser`|Access Life Events or Business Milestones Component|boolean| | | | |
|`MaximumPermissionsInsightsAppAdmin`|Manage CRM Analytics|boolean| | | | |
|`MaximumPermissionsInsightsAppDashboardEditor`|Create and Edit CRM Analytics Dashboards|boolean| | | | |
|`MaximumPermissionsInsightsAppEltEditor`|Edit CRM Analytics Dataflows|boolean| | | | |
|`MaximumPermissionsInsightsAppUploadUser`|Upload External Data to CRM Analytics|boolean| | | | |
|`MaximumPermissionsInsightsAppUser`|Use CRM Analytics|boolean| | | | |
|`MaximumPermissionsInsightsCreateApplication`|Create CRM Analytics Apps|boolean| | | | |
|`MaximumPermissionsInsightsIntelAppUser`|Use Intelligent Apps|boolean| | | | |
|`MaximumPermissionsInstallPackaging`|Download AppExchange Packages|boolean| | | | |
|`MaximumPermissionsInsuranceBrokerageCommissionMgmtUser`|Insurance Brokerage Commission Management User|boolean| | | | |
|`MaximumPermissionsInsuranceBrokerageFoundationUser`|Insurance Brokerage Foundation User|boolean| | | | |
|`MaximumPermissionsInsuranceBrokeragePolicyMgmtUser`|Insurance Brokerage Policy Management User|boolean| | | | |
|`MaximumPermissionsInsuranceBrokerageUser`|Insurance Brokerage User|boolean| | | | |
|`MaximumPermissionsInsuranceGroupBenefitsUser`|Insurance Group Benefits User|boolean| | | | |
|`MaximumPermissionsIntegrationIntelligenceUser`|Integration Intelligence User|boolean| | | | |
|`MaximumPermissionsIntelligentDocumentProcessing`|Use generic Intelligent Document Processing|boolean| | | | |
|`MaximumPermissionsInteractionCalcAdminPerm`|Grant administrators access to Industries Interaction Calculation features.|boolean| | | | |
|`MaximumPermissionsInteractionCalcUserPerm`|Grant users access to Industries Interaction Calculation features.|boolean| | | | |
|`MaximumPermissionsInteractionCommunityUser`|Access Interaction features on Experience cloud|boolean| | | | |
|`MaximumPermissionsInteractionExplorerViewer`|Gives users permission to view Agentforce Optimization.|boolean| | | | |
|`MaximumPermissionsInteractionObjStateDefUserPerm`|Grant users access to Industries Interaction Object State Definition features.|boolean| | | | |
|`MaximumPermissionsInteractionSummaryCompUser`|Interaction Summary Component User|boolean| | | | |
|`MaximumPermissionsInteractionSummaryUser`|Interaction Summary User|boolean| | | | |
|`MaximumPermissionsInterestTaggingUserAccess`|Access Interest Tags for Financial Services Cloud.|boolean| | | | |
|`MaximumPermissionsInvestigativeCaseMgmntAccess`|Allows internal org users to access Investigative Case Management objects and features.|boolean| | | | |
|`MaximumPermissionsInviteBuyerToReorderPortal`|Invite Buyer to Reorder Portal|boolean| | | | |
|`MaximumPermissionsInvoiceOrErrorRecoveryAPI`|Invoice or Recovery API|boolean| | | | |
|`MaximumPermissionsInvoicePreview`|Preview Invoices|boolean| | | | |
|`MaximumPermissionsInvoiceSchedulerUser`|Invoice Scheduler User|boolean| | | | |
|`MaximumPermissionsIsContactCenterAdmin`|Salesforce Voice Contact Center Admin|boolean| | | | |
|`MaximumPermissionsIsContactCenterAdminBYOT`|Salesforce Voice Contact Center Admin (Partner Telephony)|boolean| | | | |
|`MaximumPermissionsIsContactCenterAgent`|Salesforce Voice Contact Center Rep|boolean| | | | |
|`MaximumPermissionsIsContactCenterAgentBYOT`|Salesforce Voice Contact Center Rep (Partner Telephony)|boolean| | | | |
|`MaximumPermissionsIsContactCenterSupervisor`|Salesforce Voice Contact Center Supervisor|boolean| | | | |
|`MaximumPermissionsIsSsoEnabled`|Is Single Sign-On Enabled|boolean| | | | |
|`MaximumPermissionsIsotopeAccess`|Salesforce Anywhere on Mobile|boolean| | | | |
|`MaximumPermissionsIsotopeCToCUser`|Salesforce Anywhere Integration Access|boolean| | | | |
|`MaximumPermissionsIsotopeLEX`|Salesforce Anywhere in Lightning Experience|boolean| | | | |
|`MaximumPermissionsKycPlatformUser`|Identity Verification and Screening User|boolean| | | | |
|`MaximumPermissionsLMEndMessagingSessionUserPerm`|End Messaging Session|boolean| | | | |
|`MaximumPermissionsLMOutboundMessagingUserPerm`|Agent Initiated Outbound Messaging|boolean| | | | |
|`MaximumPermissionsLPICommunityAccess`|Grant community users access to LPI features.|boolean| | | | |
|`MaximumPermissionsLeadInspectorUser`|Access Lead Intelligence View in Partner Sites|boolean| | | | |
|`MaximumPermissionsLeadScoreResultPublisher`|Publish Einstein Lead Scoring results|boolean| | | | |
|`MaximumPermissionsLeadScoreUser`|Use Einstein Lead Scoring|boolean| | | | |
|`MaximumPermissionsLightningConsoleAllowedForUser`|Lightning Console User|boolean| | | | |
|`MaximumPermissionsLightningExperienceUser`|Lightning Experience User|boolean| | | | |
|`MaximumPermissionsLightningOnFSMobile`|Lightning SDK for Field Service Mobile|boolean| | | | |
|`MaximumPermissionsLightningSchedulerUserAccess`|Let a user be included in appointments in Salesforce Scheduler.|boolean| | | | |
|`MaximumPermissionsListEmailSend`|Allow sending of List Emails|boolean| | | | |
|`MaximumPermissionsLiveMessageAgent`|Messaging Agent|boolean| | | | |
|`MaximumPermissionsLobbyManagementUserAccess`|Let greeters access the Lobby Management tab.|boolean| | | | |
|`MaximumPermissionsLtngPromoReserved01UserPerm`|Remain in Salesforce Classic|boolean| | | | |
|`MaximumPermissionsMCGSetupUserPerm`|Access to Marketing Cloud Growth Setup|boolean| | | | |
|`MaximumPermissionsMCPMetadataApi`|MCPMetadataApi|boolean| | | | |
|`MaximumPermissionsMakePayments`|Make Payments|boolean| | | | |
|`MaximumPermissionsManageAccessPolicies`|Manage Access Policies|boolean| | | | |
|`MaximumPermissionsManageAdvancedConfigurator`|Manage Configurator with Constraint Rules Engine|boolean| | | | |
|`MaximumPermissionsManageAgentforceServiceAgent`|Manage Agentforce Service Agents|boolean| | | | |
|`MaximumPermissionsManageAllContentAgentWorkspaces`|Manage All Content Agent Workspaces|boolean| | | | |
|`MaximumPermissionsManageAnalyticSnapshots`|Manage Reporting Snapshots|boolean| | | | |
|`MaximumPermissionsManageApiNamedQueries`|Allows users to create, read, update and delete Named Query records|boolean| | | | |
|`MaximumPermissionsManageAppraisalsAndValuations`|Manage Appraisals and Valuations|boolean| | | | |
|`MaximumPermissionsManageAssets`|Manage Assets|boolean| | | | |
|`MaximumPermissionsManageAuthProviders`|Manage Auth. Providers|boolean| | | | |
|`MaximumPermissionsManageB2bReferrals`|B2B Referral Management App|boolean| | | | |
|`MaximumPermissionsManageBrandKitCloning`|Clone and share brand kit content.|boolean| | | | |
|`MaximumPermissionsManageBrandKits`|Grants user access to view/create/update brand kits|boolean| | | | |
|`MaximumPermissionsManageBriefs`|Manage Briefs|boolean| | | | |
|`MaximumPermissionsManageBusinessHourHolidays`|Manage Business Hours Holidays|boolean| | | | |
|`MaximumPermissionsManageBusinessUnit`|View/Create/Update(Restricted) Business Unit|boolean| | | | |
|`MaximumPermissionsManageC2CHighVolumePriming`|Manage Cross-Cloud High-Volume Priming|boolean| | | | |
|`MaximumPermissionsManageC360AConnections`|Connect Org to Data 360|boolean| | | | |
|`MaximumPermissionsManageCMS`|Create CMS Workspaces and Channels|boolean| | | | |
|`MaximumPermissionsManageCallCenters`|Manage Call Centers|boolean| | | | |
|`MaximumPermissionsManageCampaigns`|Manage Campaigns|boolean| | | | |
|`MaximumPermissionsManageCases`|Manage Cases|boolean| | | | |
|`MaximumPermissionsManageCategories`|Manage Categories|boolean| | | | |
|`MaximumPermissionsManageCdpMlModels`|Allow users to manage models in Einstein Studio|boolean| | | | |
|`MaximumPermissionsManageCertificates`|Manage Certificates|boolean| | | | |
|`MaximumPermissionsManageCertificatesExpiration`|Receive Certificate Expiration Notifications|boolean| | | | |
|`MaximumPermissionsManageChannelMarketingEligibility`|Manage Channel Marketing Eligibility|boolean| | | | |
|`MaximumPermissionsManageChatterMessages`|Manage Chatter Messages and Direct Messages|boolean| | | | |
|`MaximumPermissionsManageClinicalDataModel`|Provides access to Clinical Data Model entities for LifeSciences Users|boolean| | | | |
|`MaximumPermissionsManageClinicalDecisionSupt`|Manage Clinical Decision Support|boolean| | | | |
|`MaximumPermissionsManageClinicalTrials`|Design and run clinical trials.|boolean| | | | |
|`MaximumPermissionsManageConsumptionTags`|Manage Consumption Tags|boolean| | | | |
|`MaximumPermissionsManageContentAgentSettings`|Manage Content Agent Settings|boolean| | | | |
|`MaximumPermissionsManageContentAgentWorkflows`|Manage Content Agent Workflows|boolean| | | | |
|`MaximumPermissionsManageContentAgentWorkspace`|Manage Content Agent Workspace|boolean| | | | |
|`MaximumPermissionsManageContentLinks`|Manage Content Links|boolean| | | | |
|`MaximumPermissionsManageContentPermissions`|Manage Content Permissions|boolean| | | | |
|`MaximumPermissionsManageContentProperties`|Manage Content Properties|boolean| | | | |
|`MaximumPermissionsManageContentTaxonomy`|Manage Content Taxonomy|boolean| | | | |
|`MaximumPermissionsManageContentTypes`|Manage record types and layouts for Files|boolean| | | | |
|`MaximumPermissionsManageConvMiningReports`|View and generate Einstein Conversation Mining reports|boolean| | | | |
|`MaximumPermissionsManageCoreGovernance`|Manage Core Governance|boolean| | | | |
|`MaximumPermissionsManageCssUsers`|Manage Customer Users|boolean| | | | |
|`MaximumPermissionsManageCustomDomains`|Manage Custom Domains|boolean| | | | |
|`MaximumPermissionsManageCustomPermissions`|Manage Custom Permissions|boolean| | | | |
|`MaximumPermissionsManageCustomReportTypes`|Manage Custom Report Types|boolean| | | | |
|`MaximumPermissionsManageCustomerDataOptOut`|Manage Opt Out for Customer Data Access|boolean| | | | |
|`MaximumPermissionsManageCustomerExperienceAnalytics`|Manage Customer Experience Analytics|boolean| | | | |
|`MaximumPermissionsManageDashbdsInPubFolders`|Manage Dashboards in Public Folders|boolean| | | | |
|`MaximumPermissionsManageDataAnalyticsGroups`|Manage Data Analytics Groups|boolean| | | | |
|`MaximumPermissionsManageDataCategories`|Manage Data Categories|boolean| | | | |
|`MaximumPermissionsManageDataCloudSegmentsGPM`|Lets users select a Data Cloud segment as the target audience for promotions created using Global Promotions Management.|boolean| | | | |
|`MaximumPermissionsManageDataIntegrations`|Manage Data Integrations|boolean| | | | |
|`MaximumPermissionsManageDataProcessingEngine`|Allow users to access the features of Data Processing Engine to transform data that’s available in your Salesforce org.|boolean| | | | |
|`MaximumPermissionsManageDataspaceScope`|Manage Dataspace Scope|boolean| | | | |
|`MaximumPermissionsManageDevSandboxes`|Manage Dev Sandboxes|boolean| | | | |
|`MaximumPermissionsManageDynamicDashboards`|Manage Dynamic Dashboards|boolean| | | | |
|`MaximumPermissionsManageEinsteinSalesCoach`|Configure Agentforce Sales Coach|boolean| | | | |
|`MaximumPermissionsManageEmailClientConfig`|Manage Email Client Configurations|boolean| | | | |
|`MaximumPermissionsManageEmailMessagingSetup`|Manage Email Messaging Setup|boolean| | | | |
|`MaximumPermissionsManageEncryptionKeys`|Manage Encryption Keys|boolean| | | | |
|`MaximumPermissionsManageEntitlements`|Manage Entitlements|boolean| | | | |
|`MaximumPermissionsManageExchangeConfig`|Manage Lightning Sync|boolean| | | | |
|`MaximumPermissionsManageExternalConnections`|Allow user to modify Private Connections|boolean| | | | |
|`MaximumPermissionsManageFhirSubscription`|Manage Fhir Subscription|boolean| | | | |
|`MaximumPermissionsManageFilesAndAttachments`|Manage Policies' Files And Attachments|boolean| | | | |
|`MaximumPermissionsManageForecastingCustomData`|Manage Forecasts Custom Data|boolean| | | | |
|`MaximumPermissionsManageGlobalPrivacyCenterVO`|Manage Cross Cloud Privacy Center|boolean| | | | |
|`MaximumPermissionsManageGoodsReceivedNotes`|Allows the user to view and modify Goods Received Note records and related settings.|boolean| | | | |
|`MaximumPermissionsManageHcProviderNtwkMgmt`|Manage Health Cloud Provider Network Management|boolean| | | | |
|`MaximumPermissionsManageHcProviderRelMgmt`|Manage Health Cloud Provider Relationship Management|boolean| | | | |
|`MaximumPermissionsManageHealthAssessments`|Manage Health Assessments|boolean| | | | |
|`MaximumPermissionsManageHealthCheck`|Manage Health Check|boolean| | | | |
|`MaximumPermissionsManageHealthCloud`|Manage Health Cloud|boolean| | | | |
|`MaximumPermissionsManageHealthCloudFinancialData`|Manage Health Cloud Financial Data|boolean| | | | |
|`MaximumPermissionsManageHerokuAppLink`|Manage Heroku AppLink|boolean| | | | |
|`MaximumPermissionsManageHubConnections`|Connect Org to Customer 360 Data Manager|boolean| | | | |
|`MaximumPermissionsManageIdentityProvider`|Manage Identity Provider|boolean| | | | |
|`MaximumPermissionsManageIdentityVerification`|Manage Identity Verification|boolean| | | | |
|`MaximumPermissionsManageInAppGuidanceForSites`|Design and Deliver In-App Guidance for Partners|boolean| | | | |
|`MaximumPermissionsManageIndustriesVisit`|Manage Industries Visit|boolean| | | | |
|`MaximumPermissionsManageIntegrationConnections`|Manage Integration Connections|boolean| | | | |
|`MaximumPermissionsManageIntegrationPortals`|Manage Integration Portals|boolean| | | | |
|`MaximumPermissionsManageIntelligenceApp`|Manage Commerce Intelligence App|boolean| | | | |
|`MaximumPermissionsManageInteraction`|Manage Flow|boolean| | | | |
|`MaximumPermissionsManageInternalUsers`|Manage Internal Users|boolean| | | | |
|`MaximumPermissionsManageInventoryAllocation`|Manage Inventory Allocation|boolean| | | | |
|`MaximumPermissionsManageInventoryAllocationInExprcCloud`|Manage Inventory Allocation in Experience Cloud|boolean| | | | |
|`MaximumPermissionsManageInventoryCount`|Manage Inventory Count|boolean| | | | |
|`MaximumPermissionsManageInventoryReplenishment`|Manage Inventory Replenishment|boolean| | | | |
|`MaximumPermissionsManageIpAddresses`|Manage IP Addresses|boolean| | | | |
|`MaximumPermissionsManageJourneys`|Manage Journeys|boolean| | | | |
|`MaximumPermissionsManageKnowledge`|Manage Salesforce Knowledge|boolean| | | | |
|`MaximumPermissionsManageKnowledgeImportExport`|Manage Knowledge Article Import/Export|boolean| | | | |
|`MaximumPermissionsManageLeads`|Manage Leads|boolean| | | | |
|`MaximumPermissionsManageLiteLoyaltyProgram`|Create, manage, and run a lite loyalty program.|boolean| | | | |
|`MaximumPermissionsManageLoginAccessPolicies`|Manage Login Access Policies|boolean| | | | |
|`MaximumPermissionsManageLoginFlows`|Manage Login Flows|boolean| | | | |
|`MaximumPermissionsManageLoyalty`|Allow users to access the features of Loyalty that’s available in your Salesforce org.|boolean| | | | |
|`MaximumPermissionsManageLoyaltyAnalytics`|Manage Loyalty Analytics|boolean| | | | |
|`MaximumPermissionsManageLoyaltyPrograms`|Lets users design loyalty programs.|boolean| | | | |
|`MaximumPermissionsManageLoyaltyPromotionsGPM`|Lets users create and run promotions for a loyalty program using capabilities of Global Promotion Management.|boolean| | | | |
|`MaximumPermissionsManageMCEEmails`|Manage Marketing Cloud Engagement Emails|boolean| | | | |
|`MaximumPermissionsManageMaliciousFiles`|Manage Malicious Files|boolean| | | | |
|`MaximumPermissionsManageMarketingObjects`|Gives users create, edit, and delete access on Marketing Objects in setup.|boolean| | | | |
|`MaximumPermissionsManageMobile`|Manage Mobile Configurations|boolean| | | | |
|`MaximumPermissionsManageMobileAppSecurity`|Manage Enhanced Mobile App Security|boolean| | | | |
|`MaximumPermissionsManageMyExternalUsers`|Manage External Users (Limited)|boolean| | | | |
|`MaximumPermissionsManageMySavedPaymentMethods`|Manage My Saved Payment Methods|boolean| | | | |
|`MaximumPermissionsManageNamedCredentials`|Allows users to modify Named Credentials and External Credentials|boolean| | | | |
|`MaximumPermissionsManageNetworks`|Create and Set Up Experiences|boolean| | | | |
|`MaximumPermissionsManageOCIRecords`|Manage Omnichannel Inventory Records|boolean| | | | |
|`MaximumPermissionsManageOauthScopes`|Manage OAuth Custom Scopes|boolean| | | | |
|`MaximumPermissionsManageOrchInstsAndWorkItems`|Manage Orchestration Runs and Work Items|boolean| | | | |
|`MaximumPermissionsManageOrchestrationRuns`|Manage Orchestration Runs|boolean| | | | |
|`MaximumPermissionsManageOutcomeManagement`|Manage Outcomes|boolean| | | | |
|`MaximumPermissionsManagePackageLicenses`|Manage Package Licenses|boolean| | | | |
|`MaximumPermissionsManagePartners`|Manage External Users|boolean| | | | |
|`MaximumPermissionsManagePasswordPolicies`|Manage Password Policies|boolean| | | | |
|`MaximumPermissionsManagePatientProgramOutcomes`|Manage Patient Program Outcomes|boolean| | | | |
|`MaximumPermissionsManagePaymentLinks`|Manage Payment Links|boolean| | | | |
|`MaximumPermissionsManagePharmacyBenefitsVerf`|Gives users access to verify and reverify pharmacy benefits.|boolean| | | | |
|`MaximumPermissionsManagePreferenceCenter`|Manage Preference Manager|boolean| | | | |
|`MaximumPermissionsManageProductCatalog`|Manage Product Catalog|boolean| | | | |
|`MaximumPermissionsManageProductDetailsApiCache`|Product Catalog Management Cache Access|boolean| | | | |
|`MaximumPermissionsManageProductDiscovery`|Manage Product Discovery|boolean| | | | |
|`MaximumPermissionsManageProductIndexAndSearch`|Create and delete indexes for Product Catalog Management, and configure product browsing options.|boolean| | | | |
|`MaximumPermissionsManageProfilesPermissionsets`|Manage Profiles and Permission Sets|boolean| | | | |
|`MaximumPermissionsManageProgramManagement`|Advanced Program Management|boolean| | | | |
|`MaximumPermissionsManageProgramsBenefitsCases`|Manage Programs and Cases|boolean| | | | |
|`MaximumPermissionsManagePromotionDistributionGPM`|Lets users design emails and select the Marketing Cloud business unit for promotions created using Global Promotions Management.|boolean| | | | |
|`MaximumPermissionsManagePromotionWithGPM`|Lets users create and run promotions using the capabilities of Global Promotions Management.|boolean| | | | |
|`MaximumPermissionsManagePromptTemplates`|Manage Prompt Templates|boolean| | | | |
|`MaximumPermissionsManagePropositions`|Manage Next Best Action Recommendations|boolean| | | | |
|`MaximumPermissionsManageProviderSearch`|Manage Provider Search|boolean| | | | |
|`MaximumPermissionsManagePurchaseOrders`|Allows the user to view and modify Purchase Order Management settings, including org preferences and custom logic, in Setup.|boolean| | | | |
|`MaximumPermissionsManagePushMessagingSetup`|Manage UMA Mobile App Setup|boolean| | | | |
|`MaximumPermissionsManagePvtRptsAndDashbds`|Manage All Private Reports and Dashboards|boolean| | | | |
|`MaximumPermissionsManageQuickAttributes`|Manage Quick Attributes|boolean| | | | |
|`MaximumPermissionsManageQuotas`|Manage Quotas|boolean| | | | |
|`MaximumPermissionsManageRecommendationStrategies`|Manage Next Best Action Strategies|boolean| | | | |
|`MaximumPermissionsManageRecruitingHiring`|Manage Recruiting and Hiring|boolean| | | | |
|`MaximumPermissionsManageReferralRecords`|Manage Referral Record|boolean| | | | |
|`MaximumPermissionsManageReleaseUpdates`|Manage Release Updates|boolean| | | | |
|`MaximumPermissionsManageRemoteAccess`|Manage Connected Apps|boolean| | | | |
|`MaximumPermissionsManageReportsInPubFolders`|Manage Reports in Public Folders|boolean| | | | |
|`MaximumPermissionsManageRoles`|Manage Roles|boolean| | | | |
|`MaximumPermissionsManageSALifecycle`|Manage Service Appointment Lifecycle|boolean| | | | |
|`MaximumPermissionsManageSMSDomainSetup`|Manage URL Shorteners|boolean| | | | |
|`MaximumPermissionsManageSMSMessagingSetup`|Manage SMS Messaging Setup|boolean| | | | |
|`MaximumPermissionsManageSandboxes`|Manage Sandboxes|boolean| | | | |
|`MaximumPermissionsManageSavedPaymentMethods`|Manage Saved Payment Methods|boolean| | | | |
|`MaximumPermissionsManageSearchPromotionRules`|Manage Promoted Search Terms|boolean| | | | |
|`MaximumPermissionsManageSessionPermissionSets`|Manage Session Permission Set Activations|boolean| | | | |
|`MaximumPermissionsManageSessionSettings`|Manage Session Settings|boolean| | | | |
|`MaximumPermissionsManageSharedListViews`|Manage Shared List Views|boolean| | | | |
|`MaximumPermissionsManageSharing`|Manage Sharing|boolean| | | | |
|`MaximumPermissionsManageSingleSignOn`|Manage Single Sign-On Settings|boolean| | | | |
|`MaximumPermissionsManageSiteManagement`|Manage Site Management|boolean| | | | |
|`MaximumPermissionsManageSiteProfile`|Manage Site and Investigator Profile|boolean| | | | |
|`MaximumPermissionsManageSmartDataDiscovery`|Manage Einstein Discovery|boolean| | | | |
|`MaximumPermissionsManageSmartDataDiscoveryModel`|Can Deploy and Manage Einstein Discovery predictions|boolean| | | | |
|`MaximumPermissionsManageSocialDeterminant`|Enable access to the Manage Social Determinants Data Model for Life Sciences users in a Salesforce org.|boolean| | | | |
|`MaximumPermissionsManageSocialPosting`|Manage Social Posting|boolean| | | | |
|`MaximumPermissionsManageSolutions`|Manage Published Solutions|boolean| | | | |
|`MaximumPermissionsManageStores`|Manage Stores|boolean| | | | |
|`MaximumPermissionsManageSubscriber`|Manage Subscriber|boolean| | | | |
|`MaximumPermissionsManageSubscriptions`|Manage CRM Analytics Subscriptions|boolean| | | | |
|`MaximumPermissionsManageSurveys`|Manage Surveys|boolean| | | | |
|`MaximumPermissionsManageSvcCatalog`|Manage Service Catalog|boolean| | | | |
|`MaximumPermissionsManageSynonyms`|Manage Synonyms|boolean| | | | |
|`MaximumPermissionsManageTemplatedApp`|Manage CRM Analytics Templated Apps|boolean| | | | |
|`MaximumPermissionsManageTrialMgmtRandomization`|Manage Trial Management Randomization|boolean| | | | |
|`MaximumPermissionsManageTrustMeasures`|Manage Trust Measures|boolean| | | | |
|`MaximumPermissionsManageTrustedUrls`|Manage Trusted URLs|boolean| | | | |
|`MaximumPermissionsManageTwoFactor`|Manage MFA in API|boolean| | | | |
|`MaximumPermissionsManageUmaCoupons`|Allows users to create, edit, and delete UMA Coupons records.|boolean| | | | |
|`MaximumPermissionsManageUnlistedGroups`|Manage Unlisted Groups|boolean| | | | |
|`MaximumPermissionsManageUsers`|Manage Users|boolean| | | | |
|`MaximumPermissionsManageWarrantyClaims`|Manage Warranty Claims|boolean| | | | |
|`MaximumPermissionsManageWhatsAppMessagingSetup`|Manage WhatsApp Messaging Setup|boolean| | | | |
|`MaximumPermissionsMarketingActionableListUser`|Manage Actionable Lists for Marketing|boolean| | | | |
|`MaximumPermissionsMassInlineEdit`|Mass Edits from Lists|boolean| | | | |
|`MaximumPermissionsMcScoringRulesConfig`|Configure Marketing Cloud Scoring Rules|boolean| | | | |
|`MaximumPermissionsMedMgmtExperienceCloudUser`|Use objects in the Medication Management data model via Experience Cloud sites|boolean| | | | |
|`MaximumPermissionsMeetingEngagementUser`|Agentforce Meeting Concierge User|boolean| | | | |
|`MaximumPermissionsMemberSelfServiceAgentAccess`|Member Self Service Agent Access|boolean| | | | |
|`MaximumPermissionsMemberSelfServiceProviderDirAccess`|Member Self Service Provider Directory Access|boolean| | | | |
|`MaximumPermissionsMergeAndSplitGroups`|Merge and Split Groups|boolean| | | | |
|`MaximumPermissionsMergeTopics`|Merge Topics|boolean| | | | |
|`MaximumPermissionsMetJourneyBuilderGoal`|Journey Builder Contact Met Goal|boolean| | | | |
|`MaximumPermissionsMetadataStudioUser`|Metadata studio User|boolean| | | | |
|`MaximumPermissionsMicrobatching`|Use Micro-Batching to Create Records|boolean| | | | |
|`MaximumPermissionsMilestoneBillingAccess`|Manage Milestone Billing Plans|boolean| | | | |
|`MaximumPermissionsMngApplicationsAndEvaluations`|Manage Applications and Evaluations|boolean| | | | |
|`MaximumPermissionsMngBenVerfForAssistiveAgnt`|Gives AI agents access to the objects and fields required to reverify benefits.|boolean| | | | |
|`MaximumPermissionsMngFinancialAssistanceProgram`|Access PSP Financial Assistance|boolean| | | | |
|`MaximumPermissionsMngWrntySupplierRcvrClaims`|Manage Warranty Supplier Recovery Claims|boolean| | | | |
|`MaximumPermissionsMobileAppSecurity`|Enforce Enhanced Mobile App Security|boolean| | | | |
|`MaximumPermissionsMobileMessagingAgent`|Message on Mobile|boolean| | | | |
|`MaximumPermissionsModerateChatter`|Moderate Chatter|boolean| | | | |
|`MaximumPermissionsModerateNetworkFeeds`|Moderate Experience Cloud Site Feeds|boolean| | | | |
|`MaximumPermissionsModerateNetworkFiles`|Moderate Files in Experience Cloud Sites|boolean| | | | |
|`MaximumPermissionsModerateNetworkMessages`|Moderate Chatter Messages in Experience Cloud Sites|boolean| | | | |
|`MaximumPermissionsModerateNetworkUsers`|Moderate Experience Cloud Site Users|boolean| | | | |
|`MaximumPermissionsModifyAccessAllowPolicies`|Modify Allow Data Governance Policies|boolean| | | | |
|`MaximumPermissionsModifyAccessDenyPolicies`|Modify Deny Data Governance Policies|boolean| | | | |
|`MaximumPermissionsModifyAllData`|Modify All Data|boolean| | | | |
|`MaximumPermissionsModifyAllDataGovClassif`|Modify All Data Governance Classification Tags|boolean| | | | |
|`MaximumPermissionsModifyAllDataGovClsfTax`|Modify All Data Governance Classification Taxonomies|boolean| | | | |
|`MaximumPermissionsModifyAllDataGovPolicies`|Modify All Data Governance Policies|boolean| | | | |
|`MaximumPermissionsModifyAllDataGovTagAssign`|Modify All Data Governance Tag Assignments|boolean| | | | |
|`MaximumPermissionsModifyAllDataGovTagPropagation`|Enable editing the propagation of tags in the Data Governance tab.|boolean| | | | |
|`MaximumPermissionsModifyAllDataGovTags`|Modify All Data Governance Tags|boolean| | | | |
|`MaximumPermissionsModifyAllDataGovTax`|Modify All Data Governance Tag Taxonomies|boolean| | | | |
|`MaximumPermissionsModifyAllMarketingObjectRecords`|Allows user to modify all Marketing Object records.|boolean| | | | |
|`MaximumPermissionsModifyAllPolicyCenterPolicies`|Modify All Policy Center Policies|boolean| | | | |
|`MaximumPermissionsModifyDataClassification`|Modify Data Classification|boolean| | | | |
|`MaximumPermissionsModifyMetadata`|Modify Metadata Through Metadata API Functions|boolean| | | | |
|`MaximumPermissionsMonitorLoginHistory`|Monitor Login History|boolean| | | | |
|`MaximumPermissionsMortgageUserAccess`|User license to access Mortgage in Financial Services Cloud.|boolean| | | | |
|`MaximumPermissionsMultiStepSchedulingUser`|Manage Multi-Step Scheduling features|boolean| | | | |
|`MaximumPermissionsMustUseSso`|Must Use Single Sign-On|boolean| | | | |
|`MaximumPermissionsMyTrailheadBranding`|Manage Site Settings|boolean| | | | |
|`MaximumPermissionsMyTrailheadContentAccess`|View All Content|boolean| | | | |
|`MaximumPermissionsMyTrailheadContentCreation`|Create Content|boolean| | | | |
|`MaximumPermissionsMyTrailheadCustomSteps`|Manage Trailmix Custom Steps|boolean| | | | |
|`MaximumPermissionsMyTrailheadManageCollections`|Manage Content Collections|boolean| | | | |
|`MaximumPermissionsMyTrailheadPreviewMode`|Preview Release|boolean| | | | |
|`MaximumPermissionsMyTrailheadReleaseMgmt`|Manage Releases|boolean| | | | |
|`MaximumPermissionsNativeWebviewScrolling`|Salesforce Mobile App: Native scrolling on webviews|boolean| | | | |
|`MaximumPermissionsNewReportBuilder`|Report Builder|boolean| | | | |
|`MaximumPermissionsObligationAssignee`|Allows the obligation assignees to manage obligations within a parent object. For example, in the Contract object, monitor tasks and compliance status.|boolean| | | | |
|`MaximumPermissionsObligationDEAssignee`|Allows the obligation assignees to manage obligations in a parent object on Digital Experience sites. For example, in the Contract object, monitor tasks and compliance status.|boolean| | | | |
|`MaximumPermissionsObligationDEManager`|Allows obligation managers to create and define obligations in a parent object on Digital Experience sites. For example, in the Contract object, extract and define obligations, and assign obligations to an assignee.|boolean| | | | |
|`MaximumPermissionsObligationDEUser`|Allows users to only view obligations in a parent object on Digital Experience sites. For example, Contract.|boolean| | | | |
|`MaximumPermissionsObligationManager`|Allows obligation managers to create and define obligations in a parent object. For example, in the Contract object, extract and define obligations, and assign obligations to an assignee.|boolean| | | | |
|`MaximumPermissionsObligationUser`|Allows users to only view obligations.|boolean| | | | |
|`MaximumPermissionsOmniAssistiveActionUser`|Use Service Assistive Actions|boolean| | | | |
|`MaximumPermissionsOmniStudioDesigner`|Enables admin/developer to create new OS/DR/VIP instances.|boolean| | | | |
|`MaximumPermissionsOmniStudioRuntime`|Enables business users to execute OmniScripts, DRs, Cards, etc, in employee facing apps.|boolean| | | | |
|`MaximumPermissionsOmniStudioRuntimeCC`|Enables consumers and partners to execute OmniScripts, DRs, Cards through a Community or off platform.|boolean| | | | |
|`MaximumPermissionsOmniSupervisorManageQueue`|Manage Queue Memberships|boolean| | | | |
|`MaximumPermissionsOmnichannelInventoryBasic`|Omnichannel Inventory Basic|boolean| | | | |
|`MaximumPermissionsOmnichannelInventorySync`|Omnichannel Inventory Sync|boolean| | | | |
|`MaximumPermissionsOnbrdDataGrpMDDsgnr`|Edit Onboarding Data Object Group Configuration|boolean| | | | |
|`MaximumPermissionsOnbrdDataGrpMDReader`|View Onboarding Data Object Group Configuration|boolean| | | | |
|`MaximumPermissionsOpportunityInfluence`|Access to Opportunity Influence|boolean| | | | |
|`MaximumPermissionsOpportunityScoreUser`|Use Einstein Opportunity Scoring|boolean| | | | |
|`MaximumPermissionsOpportunityScoringDCUser`|Opportunity Scoring|boolean| | | | |
|`MaximumPermissionsOptOutGeoLocationTracking`|Exclude Technician from Geolocation Tracking|boolean| | | | |
|`MaximumPermissionsOrderSubmitUser`|Submit Transactions and Fulfillment User|boolean| | | | |
|`MaximumPermissionsOrderToBSAPIUser`|Access Order to Billing Schedule API|boolean| | | | |
|`MaximumPermissionsOrgPerformanceAccess`|Org Performance Access|boolean| | | | |
|`MaximumPermissionsOutboundMigrationToolsUser`|Create and Upload Change Sets|boolean| | | | |
|`MaximumPermissionsOverrideForecasts`|Override Forecasts|boolean| | | | |
|`MaximumPermissionsPRMChannelMgmtConsoleUser`|View Channel Management Console|boolean| | | | |
|`MaximumPermissionsPackaging2`|Create and Update Second-Generation Packages|boolean| | | | |
|`MaximumPermissionsPackaging2Delete`|Delete Second-Generation Packages|boolean| | | | |
|`MaximumPermissionsPackaging2PromoteVersion`|Promote a package version to released|boolean| | | | |
|`MaximumPermissionsParticipateClinicalTrials`|Let external users view and enroll in research studies.|boolean| | | | |
|`MaximumPermissionsPartnerEACUser`|Partner EAC User|boolean| | | | |
|`MaximumPermissionsPasswordNeverExpires`|Password Never Expires|boolean| | | | |
|`MaximumPermissionsPaymentSchedulerUser`|Payments Scheduler User|boolean| | | | |
|`MaximumPermissionsPaymentsAPIUser`|Payments API User|boolean| | | | |
|`MaximumPermissionsPerformanceAnalysisAccess`|Performance Analysis Access|boolean| | | | |
|`MaximumPermissionsPersonalizationDecisioningUser`|Provides users access to the Personalization Decisions invocable action.|boolean| | | | |
|`MaximumPermissionsPersonalizationIntelUser`|Personalization Intelligence User|boolean| | | | |
|`MaximumPermissionsPersonalizationPlatform`|Access Personalization Platform|boolean| | | | |
|`MaximumPermissionsPersonalizedFinanceUserAccess`|Data Cloud FlexCards for Financial Services Cloud|boolean| | | | |
|`MaximumPermissionsPipelineInspectorUser`|Pipeline Inspection User|boolean| | | | |
|`MaximumPermissionsPlaceSupplementalTransactions`|Place Supplemental Transactions|boolean| | | | |
|`MaximumPermissionsPlatformWebIdeUser`|Web Console User|boolean| | | | |
|`MaximumPermissionsPlaybookDesigner`|Document Playbook Designer|boolean| | | | |
|`MaximumPermissionsPlaybookUser`|Document Playbook User|boolean| | | | |
|`MaximumPermissionsPortalSuperUser`|Portal Super User|boolean| | | | |
|`MaximumPermissionsPreventClassicExperience`|Hide Option to Switch to Salesforce Classic|boolean| | | | |
|`MaximumPermissionsPreviewExperienceUser`|Allow access to Preview Experience|boolean| | | | |
|`MaximumPermissionsPreviewTestSendEmail`|Send Test Email|boolean| | | | |
|`MaximumPermissionsPreviewTestSendPush`|Test Send UMA Push Notifications|boolean| | | | |
|`MaximumPermissionsPreviewTestSendSMS`|Send Test SMS|boolean| | | | |
|`MaximumPermissionsPreviewTestSendWhatsApp`|Send Test WhatsApp|boolean| | | | |
|`MaximumPermissionsPricingDiscovery`|Provides create, read, and edit access to all pricing discovery objects and features.|boolean| | | | |
|`MaximumPermissionsPrismBackofficeUser`|Prism Backoffice User|boolean| | | | |
|`MaximumPermissionsPrismPlaygroundUser`|Prism Playground User|boolean| | | | |
|`MaximumPermissionsPrivacyDataAccess`|Allow user to access privacy data|boolean| | | | |
|`MaximumPermissionsPrmEnhancedPortalUser`|PRM Enhanced Portal User|boolean| | | | |
|`MaximumPermissionsPrmExtIntPrtnrAdminUser`|Set Up Partner Connect for a Partner Org|boolean| | | | |
|`MaximumPermissionsProcessWebStoreUserRgstr`|Web Store User Registration|boolean| | | | |
|`MaximumPermissionsProductAdmin`|Product Admin|boolean| | | | |
|`MaximumPermissionsProductCatalogApiAccess`|View Product Catalog via API|boolean| | | | |
|`MaximumPermissionsProductCatalogMgmtApiCCAccess`|View Product Catalog via API for Customer Community User|boolean| | | | |
|`MaximumPermissionsProductCatalogMgmtApiPCAccess`|View Product Catalog via API for Partner Community User|boolean| | | | |
|`MaximumPermissionsProductCatalogMgmtBaseCCUser`|View Product Catalog for Customer Community User|boolean| | | | |
|`MaximumPermissionsProductCatalogMgmtBasePCUser`|View Product Catalog for Partner Community User|boolean| | | | |
|`MaximumPermissionsProductConfigurationRuleAccess`|Manage Configurator with Business Rules Engine|boolean| | | | |
|`MaximumPermissionsProductConfiguratorUser`|Product Configurator|boolean| | | | |
|`MaximumPermissionsProductDiscoveryUser`|Allow access to Product Discovery|boolean| | | | |
|`MaximumPermissionsProposeMajorIncidents`|Propose Major Incidents|boolean| | | | |
|`MaximumPermissionsProviderManagementAccess`|Allows internal org users to access Provider Management objects and features.|boolean| | | | |
|`MaximumPermissionsProviderMgmtCmtyAccess`|Allows partner users to access Provider Management objects and features.|boolean| | | | |
|`MaximumPermissionsProviderSearchUserAccess`|Permission to access internal entities for provider search|boolean| | | | |
|`MaximumPermissionsPublicSectorAgentforceCmtyAccess`|Use Agentforce for Public Sector as a Constituent|boolean| | | | |
|`MaximumPermissionsPublicSectorAgentforceCoCmtyAccess`|Use Agentforce for Public Sector as an Employee|boolean| | | | |
|`MaximumPermissionsPublicSectorPlatformUserAccess`|Grant users access to Public Sector features.|boolean| | | | |
|`MaximumPermissionsPublicSectorTabNextAccess`|Use Tableau Next capabilities as Public Sector Caseworker|boolean| | | | |
|`MaximumPermissionsPublishArticles`|Publish Articles|boolean| | | | |
|`MaximumPermissionsPublishPackaging`|Upload AppExchange Packages|boolean| | | | |
|`MaximumPermissionsPublishTranslation`|Article Translation - Publish|boolean| | | | |
|`MaximumPermissionsPulseRuntimeUser`|Pulse Runtime user|boolean| | | | |
|`MaximumPermissionsQrCodeGeneratorMobilePublisherPlayground`|Mobile Publisher QR Code Generator Playground User|boolean| | | | |
|`MaximumPermissionsQueryAllFiles`|Query All Files|boolean| | | | |
|`MaximumPermissionsQueryNonVetoedFiles`|Query Non Vetoed Files|boolean| | | | |
|`MaximumPermissionsQuipMetricsAccess`|Quip Metrics|boolean| | | | |
|`MaximumPermissionsQuipUserEngagementMetrics`|Quip User Engagement Metrics|boolean| | | | |
|`MaximumPermissionsQuoteToOrderUser`|Create Orders from Quotes|boolean| | | | |
|`MaximumPermissionsRatingAdmin`|Rate Management: Admin user|boolean| | | | |
|`MaximumPermissionsRatingDesignTimeUser`|Rate Management: Design time user|boolean| | | | |
|`MaximumPermissionsRatingManager`|Rate Management: Manager|boolean| | | | |
|`MaximumPermissionsRatingRunTimeUser`|Rate Management: Run time user|boolean| | | | |
|`MaximumPermissionsReadConfigurationItemInformation`|Allows user to read CMDB associations details.|boolean| | | | |
|`MaximumPermissionsReadOrigWkstDef`|View Origination Worksheet Definitions|boolean| | | | |
|`MaximumPermissionsReadOrigWkstResult`|View Origination Worksheet Results|boolean| | | | |
|`MaximumPermissionsReassignOrchestrationWorkItems`|Reassign Orchestration Work Items|boolean| | | | |
|`MaximumPermissionsRebookWithAgentforceFromDispatchConsole`|Rebook with Agentforce from Dispatch Console|boolean| | | | |
|`MaximumPermissionsRecommendedActions`|Recommended Actions|boolean| | | | |
|`MaximumPermissionsRecordAggregationAccess`|Record Aggregation Access|boolean| | | | |
|`MaximumPermissionsRecordVisibilityAPI`|Enable RecordVisibility API|boolean| | | | |
|`MaximumPermissionsRecoverForecastBillingSchedules`|Recover Forecast Billing Schedules|boolean| | | | |
|`MaximumPermissionsRecoveryAPIUser`|Access Credit Memo Recovery API|boolean| | | | |
|`MaximumPermissionsRefundPayments`|Refund Payments|boolean| | | | |
|`MaximumPermissionsRemoteMediaVirtualDesktop`|Remote Media for Virtual Desktop|boolean| | | | |
|`MaximumPermissionsRemoveDirectMessageMembers`|Remove People from Direct Messages|boolean| | | | |
|`MaximumPermissionsRemoveFromActionableList`|Remove from Actionable List|boolean| | | | |
|`MaximumPermissionsRenewAssets`|Renew Assets|boolean| | | | |
|`MaximumPermissionsReopenProblems`|Reopen Problems|boolean| | | | |
|`MaximumPermissionsReplyRecommendationUser`|View and Act on Einstein Reply Recommendations|boolean| | | | |
|`MaximumPermissionsResetPasswords`|Reset User Passwords and Unlock Users|boolean| | | | |
|`MaximumPermissionsResolveBillingServiceRequestsAccess`|Resolve Service Requests|boolean| | | | |
|`MaximumPermissionsResolveChgRqstAssoc`|Resolve Change Request Associations|boolean| | | | |
|`MaximumPermissionsResolveIncAssoc`|Resolve Incident Associations|boolean| | | | |
|`MaximumPermissionsResolveProbAssoc`|Resolve Problem Associations|boolean| | | | |
|`MaximumPermissionsRespondToSocialInsuranceClaims`|Respond to Social Insurance Claims|boolean| | | | |
|`MaximumPermissionsRevenueIntelligenceUser`|Revenue Intelligence User|boolean| | | | |
|`MaximumPermissionsReviewBuyingCommittee`|Allow access to Review Buying Committee in Einstein Copilot|boolean| | | | |
|`MaximumPermissionsReviewMyDay`|Review My Day|boolean| | | | |
|`MaximumPermissionsRlmBillingAccess`|Manage Billing Access|boolean| | | | |
|`MaximumPermissionsRosterFileDataUploadAccess`|Allows a user to do data uploads through Roster file.|boolean| | | | |
|`MaximumPermissionsRunCatalogItemsOnBehalfOf`|Run Catalog Items As User|boolean| | | | |
|`MaximumPermissionsRunContextRule`|Run Context Rules|boolean| | | | |
|`MaximumPermissionsRunDPEDefForNextGenBilling`|Run Data Processing Engine Definitions for Billing|boolean| | | | |
|`MaximumPermissionsRunDecisionMatrix`|Run Decision Matrices|boolean| | | | |
|`MaximumPermissionsRunExpressionSet`|Run Expression Sets|boolean| | | | |
|`MaximumPermissionsRunFlow`|Run Flows|boolean| | | | |
|`MaximumPermissionsRunGlobalOptimization`|Run Global Optimization|boolean| | | | |
|`MaximumPermissionsRunInDayOptimization`|Run In-Day Optimization|boolean| | | | |
|`MaximumPermissionsRunMyDayUser`|Run My Day User|boolean| | | | |
|`MaximumPermissionsRunReports`|Run Reports|boolean| | | | |
|`MaximumPermissionsRunResourceScheduleOptimization`|Run Resource Schedule Optimization|boolean| | | | |
|`MaximumPermissionsRunTrialMgmtRandomization`|Run Trial Management Randomization|boolean| | | | |
|`MaximumPermissionsSCEViewAllData`|View Opportunity Scoring Model Factors|boolean| | | | |
|`MaximumPermissionsSCVVoicemailDropUser`|Use Voicemail Drops|boolean| | | | |
|`MaximumPermissionsSCVVoicemailGreetingUser`|Manage Voicemail greetings|boolean| | | | |
|`MaximumPermissionsSDCommunityAccess`|Use objects in the Social Determinants data model via Experience Cloud sites|boolean| | | | |
|`MaximumPermissionsSalesActionPlansUserAccess`|Permission to access the Sales Action Plans feature|boolean| | | | |
|`MaximumPermissionsSalesAnalyticsUser`|Access Sales Cloud Analytics Templates and Apps|boolean| | | | |
|`MaximumPermissionsSalesConsole`|Sales Console|boolean| | | | |
|`MaximumPermissionsSalesInsightsUser`|Sales Insights Admin|boolean| | | | |
|`MaximumPermissionsSalesManagementAutonomousUser`|Sales Management Autonomous User|boolean| | | | |
|`MaximumPermissionsSalesMeetingFollowUpEmail`|Sales Meeting Follow-Up Emails|boolean| | | | |
|`MaximumPermissionsSalesforceForecastingUser`|Forecast on Any Business Model|boolean| | | | |
|`MaximumPermissionsSalesforceIQInbox`|Use Inbox|boolean| | | | |
|`MaximumPermissionsSalesforceIQInternal`|Allows the Cloud Integration User to perform SalesforceIQ internal operations|boolean| | | | |
|`MaximumPermissionsSandboxTestingInCommunityApp`|Test Sandboxes in Mobile Publisher for Experience Cloud|boolean| | | | |
|`MaximumPermissionsScheduleJob`|Schedule Dashboards|boolean| | | | |
|`MaximumPermissionsScheduleReports`|Schedule Reports|boolean| | | | |
|`MaximumPermissionsSchedulingFacilityManager`|Facility Manager|boolean| | | | |
|`MaximumPermissionsSchedulingLineAmbassador`|Queue Manager|boolean| | | | |
|`MaximumPermissionsScoringFrameworkAdmin`|Scoring Framework Admin|boolean| | | | |
|`MaximumPermissionsScoringFrameworkUser`|Scoring Framework User|boolean| | | | |
|`MaximumPermissionsSearchAndApplyJobs`|Search and Apply for Jobs|boolean| | | | |
|`MaximumPermissionsSegmentIntelligenceUser`|Segment Intelligence User|boolean| | | | |
|`MaximumPermissionsSelectFilesFromSalesforce`|Select Files from Salesforce|boolean| | | | |
|`MaximumPermissionsSendAnnouncementEmails`|Send announcement emails|boolean| | | | |
|`MaximumPermissionsSendCustomNotifications`|Send Custom Notifications|boolean| | | | |
|`MaximumPermissionsSendDistMktgMessageEvent`|Send Distributed Marketing Message Event|boolean| | | | |
|`MaximumPermissionsSendEmail`|Send Unified Messaging Email|boolean| | | | |
|`MaximumPermissionsSendMeetingRequest`|Permission for Send Meeting Request.|boolean| | | | |
|`MaximumPermissionsSendMobileAppInAppMessage`|Send Mobile App In-App Message|boolean| | | | |
|`MaximumPermissionsSendMobileAppMessage`|Send Mobile App Message|boolean| | | | |
|`MaximumPermissionsSendMobileAppNewsflashMessage`|Send Mobile App Newsflash Message|boolean| | | | |
|`MaximumPermissionsSendPushNotification`|Send UMA Push Notifications|boolean| | | | |
|`MaximumPermissionsSendSMS`|Send Unified Messaging SMS|boolean| | | | |
|`MaximumPermissionsSendSitRequests`|Send Stay-in-Touch Requests|boolean| | | | |
|`MaximumPermissionsSendWhatsApp`|Send Unified Messaging WhatsApp|boolean| | | | |
|`MaximumPermissionsSequenceNumberingSetUp`|Turn on Sequential Numbering|boolean| | | | |
|`MaximumPermissionsServiceECIUser`|Use Conversation Insights for Service|boolean| | | | |
|`MaximumPermissionsServiceExcellencePlatformUser`|Service Excellence Platform User|boolean| | | | |
|`MaximumPermissionsSessionScopeContext`|Provides access to create session scope context.|boolean| | | | |
|`MaximumPermissionsSetAdvancedOptimizationFilters`|Set Advanced Optimization Filters|boolean| | | | |
|`MaximumPermissionsSetupAgentBuilder`|Legacy placeholder for Setup Agent Builder, do NOT use it or add any dependencies to it.|boolean| | | | |
|`MaximumPermissionsSetupAgentUser`|Legacy placeholder for Setup Agent User, do NOT use it or add any dependencies to it.|boolean| | | | |
|`MaximumPermissionsShareFilesWithNetworks`|Share Files with People in Experience Cloud sites|boolean| | | | |
|`MaximumPermissionsShareInternalArticles`|Share internal Knowledge articles externally|boolean| | | | |
|`MaximumPermissionsShareSmartDataDiscoveryStory`|Share Einstein Discovery Models|boolean| | | | |
|`MaximumPermissionsShowCompanyNameAsUserBadge`|Show Company Name as Site Role|boolean| | | | |
|`MaximumPermissionsShowExplanationsForCandidateResults`|View Explanations for Scheduling Actions|boolean| | | | |
|`MaximumPermissionsShowPlannedRoute`|Show Planned Route|boolean| | | | |
|`MaximumPermissionsShowPreWorkBriefGA`|Show Pre-Work Brief|boolean| | | | |
|`MaximumPermissionsSimpleCsvDataImportUser`|Basic Csv Data Import User Permission|boolean| | | | |
|`MaximumPermissionsSkillManager`|Manage AI Skills|boolean| | | | |
|`MaximumPermissionsSkillUser`|Create AI Skills|boolean| | | | |
|`MaximumPermissionsSkipIdentityConfirmation`|Skip Device Activation at Login|boolean| | | | |
|`MaximumPermissionsSlackCibUser`|Financial Services Cloud for Slack User|boolean| | | | |
|`MaximumPermissionsSlackFromTableau`|Slack from Tableau Next|boolean| | | | |
|`MaximumPermissionsSlackbotUi`|Slackbot UI|boolean| | | | |
|`MaximumPermissionsSmartDataDiscoveryForCommunity`|Smart Data Discovery for experience users|boolean| | | | |
|`MaximumPermissionsSolutionImport`|Import Solutions|boolean| | | | |
|`MaximumPermissionsSonicConsumer`|Use Data Pipeline Base|boolean| | | | |
|`MaximumPermissionsStageManagementAdhocUser`|Stage Management On-Demand Step User|boolean| | | | |
|`MaximumPermissionsStageManagementDesignUser`|Stage Management Designer User|boolean| | | | |
|`MaximumPermissionsStageManagementRunNowUser`|Stage Management Run Now Step User|boolean| | | | |
|`MaximumPermissionsStageManagementUser`|Stage Management User|boolean| | | | |
|`MaximumPermissionsStandaloneTxToBSAPIApiUser`|Create Billing Schedules for Standalone Transactions|boolean| | | | |
|`MaximumPermissionsStdAutomaticActivityCapture`|Use Einstein Activity Capture Standard|boolean| | | | |
|`MaximumPermissionsStoryOnDSWithPredicate`|Ignore predicate when creating model from dataset|boolean| | | | |
|`MaximumPermissionsStudentCommunityPages`|Student Community Pages|boolean| | | | |
|`MaximumPermissionsSubmitForTranslation`|Article Translation - Submit for Translation|boolean| | | | |
|`MaximumPermissionsSubmitMacrosAllowed`|Manage Macros Users Can't Undo|boolean| | | | |
|`MaximumPermissionsSubscrMgmtPymtSchedAutomation`|Automate Payment Scheduling|boolean| | | | |
|`MaximumPermissionsSubscrMgmtRefundAutomation`|Automate Refunds|boolean| | | | |
|`MaximumPermissionsSubscribeDashboardRolesGrps`|Subscribe to Dashboards: Send to Groups and Roles|boolean| | | | |
|`MaximumPermissionsSubscribeDashboardToOtherUsers`|Subscribe to Dashboards: Add Recipients|boolean| | | | |
|`MaximumPermissionsSubscribeReportRolesGrps`|Subscribe to Reports: Send to Groups and Roles|boolean| | | | |
|`MaximumPermissionsSubscribeReportToOtherUsers`|Subscribe to Reports: Add Recipients|boolean| | | | |
|`MaximumPermissionsSubscribeReportsRunAsUser`|Subscribe to Reports: Set Running User|boolean| | | | |
|`MaximumPermissionsSubscribeToLightningDashboards`|Subscribe to Dashboards|boolean| | | | |
|`MaximumPermissionsSubscribeToLightningReports`|Subscribe to Reports|boolean| | | | |
|`MaximumPermissionsSuggestedAssessmentGenAIUserAccess`|Manage Generative AI Suggested Assessments|boolean| | | | |
|`MaximumPermissionsSuggestedAssessmentRespGenAIUserAccess`|Manage Suggested Assessment Responses|boolean| | | | |
|`MaximumPermissionsSuitesAgentEscalationPerm`|Suites Agent Edit Escalation|boolean| | | | |
|`MaximumPermissionsSummarizationUser`|View, Edit, and Save Work Summaries|boolean| | | | |
|`MaximumPermissionsSuspendResumeBilling`|Suspend and Resume Billing|boolean| | | | |
|`MaximumPermissionsSvcInnovationsEinsteinFeatr`|Summarize record details using Einstein generative AI.|boolean| | | | |
|`MaximumPermissionsTableauAdministerPromotion`|Allow access to approve, reject, and view all Tableau Next promotion requests|boolean| | | | |
|`MaximumPermissionsTableauAdministration`|Access to Tableau Next admin settings and user management|boolean| | | | |
|`MaximumPermissionsTableauApp`|Access to the Tableau Next App in Salesforce|boolean| | | | |
|`MaximumPermissionsTableauAuthorInPersonalOrg`|Allows user to own Personal Org.|boolean| | | | |
|`MaximumPermissionsTableauBrowseMetrics`|Tableau Next Browse|boolean| | | | |
|`MaximumPermissionsTableauCreateAnalyticsFeedback`|Access to create Tableau Next analytics utterance feedback|boolean| | | | |
|`MaximumPermissionsTableauCreateAnalyticsInteraction`|Access to create Tableau Next analytics interactions|boolean| | | | |
|`MaximumPermissionsTableauCreateDashboard`|Access to create Tableau Next dashboards|boolean| | | | |
|`MaximumPermissionsTableauCreateVisualization`|Access to create Tableau Next visualizations|boolean| | | | |
|`MaximumPermissionsTableauCreateWorkspace`|Access to create Tableau Next workspaces|boolean| | | | |
|`MaximumPermissionsTableauDeleteAnalyticsInteraction`|Access to delete Tableau Next analytics interactions|boolean| | | | |
|`MaximumPermissionsTableauDeleteDashboard`|Access to delete Tableau Next dashboards|boolean| | | | |
|`MaximumPermissionsTableauDeleteVisualization`|Access to delete Tableau Next visualizations|boolean| | | | |
|`MaximumPermissionsTableauDeleteWorkspace`|Access to delete Tableau Next workspaces|boolean| | | | |
|`MaximumPermissionsTableauEditAnalyticsInteraction`|Access to edit Tableau Next analytics interactions|boolean| | | | |
|`MaximumPermissionsTableauEditDashboard`|Access to edit Tableau Next Dashboard|boolean| | | | |
|`MaximumPermissionsTableauEditVisualization`|Access to edit Tableau Next visualizations|boolean| | | | |
|`MaximumPermissionsTableauEditWorkspace`|Access to edit Tableau Next workspaces|boolean| | | | |
|`MaximumPermissionsTableauExploreData`|Explore Data in Tableau|boolean| | | | |
|`MaximumPermissionsTableauExploreMetrics`|Explore Tableau Next Metrics|boolean| | | | |
|`MaximumPermissionsTableauFollowMetrics`|Follow Tableau Next Metrics|boolean| | | | |
|`MaximumPermissionsTableauListAssetInMarketplace`|Access to list Tableau Next Marketplace assets|boolean| | | | |
|`MaximumPermissionsTableauManageSharing`|Manage Access for Tableau Next Assets|boolean| | | | |
|`MaximumPermissionsTableauMetricCards`|View Tableau Next Metrics|boolean| | | | |
|`MaximumPermissionsTableauReservedUserPerm1`|Access to TableauReservedUserPerm1|boolean| | | | |
|`MaximumPermissionsTableauReservedUserPerm2`|Access to TableauReservedUserPerm2|boolean| | | | |
|`MaximumPermissionsTableauReservedUserPerm3`|Access to TableauReservedUserPerm3|boolean| | | | |
|`MaximumPermissionsTableauShareSnapshot`|Tableau Next Share Snapshot|boolean| | | | |
|`MaximumPermissionsTableauSubmitPromotion`|Allow access to submit, cancel, and view Tableau Next promotion requests, filtered by user|boolean| | | | |
|`MaximumPermissionsTableauUseConversations`|Use Tableau Conversations|boolean| | | | |
|`MaximumPermissionsTableauViewAllMetadata`|View Tableau Next Metadata|boolean| | | | |
|`MaximumPermissionsTableauViewAnalyticsInteraction`|Access to view Tableau Next analytics interactions|boolean| | | | |
|`MaximumPermissionsTableauViewConsumerGuidanceCenter`|Access to view Tableau Next consumer guidance center|boolean| | | | |
|`MaximumPermissionsTableauViewCreatorGuidanceCenter`|Access to view Tableau Next creator guidance center|boolean| | | | |
|`MaximumPermissionsTableauViewDashboard`|Access to view Tableau Next dashboards|boolean| | | | |
|`MaximumPermissionsTableauViewMarketplaceAsset`|Access to view Tableau Next Marketplace assets|boolean| | | | |
|`MaximumPermissionsTableauViewPromotion`|Allow access to view Tableau Next promotion requests, filtered by user|boolean| | | | |
|`MaximumPermissionsTableauViewVisualization`|Access to view Tableau Next visualizations|boolean| | | | |
|`MaximumPermissionsTableauViewWorkspace`|Access to view Tableau Next workspaces|boolean| | | | |
|`MaximumPermissionsTakePartnerProgram`|Take Partner Enablement Programs|boolean| | | | |
|`MaximumPermissionsTerritoryOperations`|Administer territory operations|boolean| | | | |
|`MaximumPermissionsTlntRcrtMgmtAgentforceCmtyAccess`|Use Agentforce for Talent Recruitment Management as a Job Seeker|boolean| | | | |
|`MaximumPermissionsTlntRcrtMgmtAgentforceCoCmtyAccess`|Use Agentforce for Talent Recruitment Management as an Employee|boolean| | | | |
|`MaximumPermissionsTraceXdsQueries`|Access Tracer for External Data Sources|boolean| | | | |
|`MaximumPermissionsTrackApplicationsUser`|Track Applications|boolean| | | | |
|`MaximumPermissionsTransactionalEmailSend`|Send Non-Commercial Email|boolean| | | | |
|`MaximumPermissionsTransferAnyCase`|Transfer Cases|boolean| | | | |
|`MaximumPermissionsTransferAnyEntity`|Transfer Record|boolean| | | | |
|`MaximumPermissionsTransferAnyLead`|Transfer Leads|boolean| | | | |
|`MaximumPermissionsTrgrOnAbandonedBrowse`|Abandoned Browse|boolean| | | | |
|`MaximumPermissionsTrgrOnAbandonedPage`|Abandoned Page|boolean| | | | |
|`MaximumPermissionsTrgrOnAbandonedShoppingCart`|Abandoned Shopping Cart|boolean| | | | |
|`MaximumPermissionsTrgrOnBackInStock`|Back in Stock|boolean| | | | |
|`MaximumPermissionsTrgrOnBirthday`|Birthday|boolean| | | | |
|`MaximumPermissionsTrgrOnCustomEvent`|Custom Event|boolean| | | | |
|`MaximumPermissionsTrgrOnEmailBounceEngagement`|Email Bounce Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnEmailLinkClickEngagement`|Email Click Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnEmailOpenEngagement`|Email Open Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnEmailResponseEngagement`|Email Response Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnEmailSubscription`|Email Channel Subscription|boolean| | | | |
|`MaximumPermissionsTrgrOnFirstPurchaseAnniversary`|First Purchase Anniversary|boolean| | | | |
|`MaximumPermissionsTrgrOnFormSubmission`|Form Submission|boolean| | | | |
|`MaximumPermissionsTrgrOnLowInventory`|Low Inventory|boolean| | | | |
|`MaximumPermissionsTrgrOnMngEventPtcpAtnd`|Managed Event Participant Attendance|boolean| | | | |
|`MaximumPermissionsTrgrOnMngEventPtcpResp`|Managed Event Participant Response|boolean| | | | |
|`MaximumPermissionsTrgrOnMngEventPtcpRgst`|Managed Event Participant Registration|boolean| | | | |
|`MaximumPermissionsTrgrOnMngEventSessPtcpRgst`|Managed Event Session Participant Registration|boolean| | | | |
|`MaximumPermissionsTrgrOnMngEventStatusChg`|Managed Event Status Change|boolean| | | | |
|`MaximumPermissionsTrgrOnNewProdtInHighEngmtCatg`|New Product in High Engagement Category|boolean| | | | |
|`MaximumPermissionsTrgrOnOrderPlacement`|Order Summary Created|boolean| | | | |
|`MaximumPermissionsTrgrOnOrderReturn`|Order Return API|boolean| | | | |
|`MaximumPermissionsTrgrOnOrderShipment`|Order Shipment API|boolean| | | | |
|`MaximumPermissionsTrgrOnOrderStatusChange`|Order Status API|boolean| | | | |
|`MaximumPermissionsTrgrOnPaymentTransaction`|Payment Transaction|boolean| | | | |
|`MaximumPermissionsTrgrOnPriceDrop`|Price Drop|boolean| | | | |
|`MaximumPermissionsTrgrOnRcsDeliveredEngagement`|RCS Delivered Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnRcsDlvrFailureEngmt`|RCS Delivery Failure Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnRcsReadEngagement`|RCS Read Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnRcsResponseEngagement`|RCS Response Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnRcsSubscription`|RCS Channel Subscription|boolean| | | | |
|`MaximumPermissionsTrgrOnReengagement`|Re-Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnReferralEventSubmission`|Referral Event Submission|boolean| | | | |
|`MaximumPermissionsTrgrOnReplenishment`|Replenishment|boolean| | | | |
|`MaximumPermissionsTrgrOnSmsDeliveryFailureEngagement`|SMS Delivery Failure Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnSmsLinkClickEngagement`|SMS Link Click Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnSmsResponseEngagement`|SMS Response Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnSmsSubscription`|SMS Channel Subscription|boolean| | | | |
|`MaximumPermissionsTrgrOnVisitorConversion`|Visitor Conversion|boolean| | | | |
|`MaximumPermissionsTrgrOnVoucherStsChgOtbdEngmt`|Voucher Status Change Outbound Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnWebCartAbandoned`|Abandoned Cart|boolean| | | | |
|`MaximumPermissionsTrgrOnWhatsAppDeliveredEngagement`|WhatsApp Delivered Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnWhatsAppDlvrFailureEngmt`|WhatsApp Delivery Failure Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnWhatsAppLinkClickEngmt`|WhatsApp Link Click Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnWhatsAppReadEngagement`|WhatsApp Read Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnWhatsAppResponseEngmt`|WhatsApp Response Engagement|boolean| | | | |
|`MaximumPermissionsTrgrOnWhatsAppSubscription`|WhatsApp Channel Subscription|boolean| | | | |
|`MaximumPermissionsTriggerDataGovAutoTagging`|Enable Data Governance Suggest Tags|boolean| | | | |
|`MaximumPermissionsTwoFactorApi`|Multi-Factor Authentication for API Logins|boolean| | | | |
|`MaximumPermissionsUMAStandaloneUserPerm`|Access the Marketing App|boolean| | | | |
|`MaximumPermissionsUMAWebTrackingSetup`|Setup Web Tracking|boolean| | | | |
|`MaximumPermissionsUmaEditConsentSettings`|Edit Marketing Consent Settings|boolean| | | | |
|`MaximumPermissionsUmaQueryCMSEmailContent`|Query CMS Email Content|boolean| | | | |
|`MaximumPermissionsUnifiedCatalogAdminPerm`|Unified Catalog Admin Perm|boolean| | | | |
|`MaximumPermissionsUnifiedCatalogAgentPerm`|Unified Catalog Agent Perm|boolean| | | | |
|`MaximumPermissionsUnifiedCatalogDesignGAPerm`|Unified Catalog Design Perm|boolean| | | | |
|`MaximumPermissionsUnifiedCatalogRuntimePerm`|Unified Catalog Runtime Perm|boolean| | | | |
|`MaximumPermissionsUnifiedEHDViewer`|Viewer access to Unified Engagement History Dashboards|boolean| | | | |
|`MaximumPermissionsUnifiedHealthScoringUser`|View and assign scores for accounts, contacts, and leads using the Unified Health Scoring feature.|boolean| | | | |
|`MaximumPermissionsUnmeteredUserBasedAI`|Unmetered User Based AI|boolean| | | | |
|`MaximumPermissionsUnmeteredUserBasedAnalytics`|Access includes unmetered Analytical Insights and Agentic Analytics workloads|boolean| | | | |
|`MaximumPermissionsUnstructuredDocProcAccess`|Unstructured Document Processing|boolean| | | | |
|`MaximumPermissionsUnstructuredDocProcCmtyAccess`|Access Unstructured Document Processing as a Constituent|boolean| | | | |
|`MaximumPermissionsUnstructuredDocProcCoCmtyAccess`|Document AI Access for Internal Employees|boolean| | | | |
|`MaximumPermissionsUpdateReportTypeReferences`|Update Report Type References in Semantic Search|boolean| | | | |
|`MaximumPermissionsUsageDesignUser`|Usage: Design User|boolean| | | | |
|`MaximumPermissionsUsageManagementDesigner`|Usage Management: Designer|boolean| | | | |
|`MaximumPermissionsUsageManagementRunTimeUser`|Usage Management: Run Time User|boolean| | | | |
|`MaximumPermissionsUseAddOrderItemSummary`|Add additional items to an order summary.|boolean| | | | |
|`MaximumPermissionsUseAddOrderItemSummaryAPIs`|Use Order Management Add Order Item Summary APIs|boolean| | | | |
|`MaximumPermissionsUseAdvancedDeliveryEstimationAPI`|Use Advanced Delivery Estimation Service APIs|boolean| | | | |
|`MaximumPermissionsUseAgentforceSalesManagement`|Use Agentforce Sales Management|boolean| | | | |
|`MaximumPermissionsUseAnyApiAuth`|Use Any API Auth|boolean| | | | |
|`MaximumPermissionsUseAssistantDialog`|Instant Actionable Results|boolean| | | | |
|`MaximumPermissionsUseBulkUpdtSalesAgrExprcCloud`|Use Bulk Update for Sales Agreements in Experience Cloud|boolean| | | | |
|`MaximumPermissionsUseCanCancelInProgressChange`|Can cancel Order Management in-progress async calls.|boolean| | | | |
|`MaximumPermissionsUseChannelPartnerInvExprcCloud`|Use Channel Partner Inventory in Experience Cloud|boolean| | | | |
|`MaximumPermissionsUseChannelPartnerInventory`|Channel Partner Inventory User|boolean| | | | |
|`MaximumPermissionsUseCompliantDataSharing`|Use Compliant Data Sharing|boolean| | | | |
|`MaximumPermissionsUseCreateCreditMemo`|Create credit memos.|boolean| | | | |
|`MaximumPermissionsUseCreateOrderSummary`|Create order summaries by using APIs.|boolean| | | | |
|`MaximumPermissionsUseCriteriaBasedSearchFilter`|Use Criteria-Based Search and Filter|boolean| | | | |
|`MaximumPermissionsUseCustomerExperienceAnalytics`|Use Customer Experience Analytics|boolean| | | | |
|`MaximumPermissionsUseDataCloudMtrcsVisualization`|Use Data Cloud Visualization Metrics|boolean| | | | |
|`MaximumPermissionsUseDeliveryEstimationAPIs`|Use Delivery Estimation Service APIs|boolean| | | | |
|`MaximumPermissionsUseDesignRegChannelManagerUser`|Approve Registered Designs|boolean| | | | |
|`MaximumPermissionsUseDesignRegExpCloudUser`|Register Designs|boolean| | | | |
|`MaximumPermissionsUseDesignRegReadOnlyUser`|View Registered Designs|boolean| | | | |
|`MaximumPermissionsUseDocumentBuilder`|Generate documents using Document Builder templates.|boolean| | | | |
|`MaximumPermissionsUseEducationCloudComp`|Access Education Cloud Components|boolean| | | | |
|`MaximumPermissionsUseEinsteinSalesCoach`|Use Agentforce Sales Coach|boolean| | | | |
|`MaximumPermissionsUseEnsureFunds`|Execute ensure funds.|boolean| | | | |
|`MaximumPermissionsUseExpCloudCBSF`|Use Criteria-Based Search and Filter for Experience Cloud|boolean| | | | |
|`MaximumPermissionsUseFormFramework`|Use Form Framework|boolean| | | | |
|`MaximumPermissionsUseFulfillmentAPIs`|Use Order Management Fulfillment APIs|boolean| | | | |
|`MaximumPermissionsUseGoodsReceivedNoteMgmtInExprcCloud`|Use Goods Received Note Management in Experience Cloud|boolean| | | | |
|`MaximumPermissionsUseInboxSchedulingOnBehalfOf`|Inbox Scheduling Proxy User|boolean| | | | |
|`MaximumPermissionsUseIndustriesManufacturing`|Use Manufacturing Foundation|boolean| | | | |
|`MaximumPermissionsUseInventorySearchInExprcCloud`|Use Inventory Search in Experience Cloud|boolean| | | | |
|`MaximumPermissionsUseLoyaltyAnalytics`|Use Loyalty Analytics|boolean| | | | |
|`MaximumPermissionsUseMfgServiceConsole`|Service Console for Manufacturing|boolean| | | | |
|`MaximumPermissionsUseMySearch`|Einstein Search|boolean| | | | |
|`MaximumPermissionsUseOMAnalytics`|Use Order Management Analytics|boolean| | | | |
|`MaximumPermissionsUseOmnichannelInventoryAPIs`|Use Omnichannel Inventory APIs|boolean| | | | |
|`MaximumPermissionsUseOrderEntry`|Use Order Entry|boolean| | | | |
|`MaximumPermissionsUseOrderItemSummaryCancel`|Cancel order item summaries.|boolean| | | | |
|`MaximumPermissionsUseOrderItemSummaryReturn`|Execute blind returns.|boolean| | | | |
|`MaximumPermissionsUseOrderManagementAPIs`|Use Order Management APIs|boolean| | | | |
|`MaximumPermissionsUseOrderManagementSetupAPIs`|Use Order Management Setup APIs|boolean| | | | |
|`MaximumPermissionsUseOrderSummaryCreateAPI`|Create Order Summaries via API|boolean| | | | |
|`MaximumPermissionsUsePartnerMessagingChannels`|Message Customers with Bring Your Own Channel|boolean| | | | |
|`MaximumPermissionsUsePaymentCreditAPIs`|Use Order Management Payment Credit APIs|boolean| | | | |
|`MaximumPermissionsUseProdtSvcCmpnMgmtForExprcCloud`|Use Product Service Campaign Management For Experience Cloud|boolean| | | | |
|`MaximumPermissionsUseProductSvcCampaignMgmt`|Use Product Service Campaign Management|boolean| | | | |
|`MaximumPermissionsUsePurchaseOrderMgmtInExprcCloud`|Use Purchase Order Management in Experience Cloud|boolean| | | | |
|`MaximumPermissionsUseQuerySuggestions`|Natural Language Search|boolean| | | | |
|`MaximumPermissionsUseRegisterGuestBuyerAPI`|Use Register Guest Buyer API|boolean| | | | |
|`MaximumPermissionsUseRepricing`|Use Repricing Objects and APIs|boolean| | | | |
|`MaximumPermissionsUseRestrictedTheme`|Use restricted theme|boolean| | | | |
|`MaximumPermissionsUseReturnOrder`|Use Order Management Return Order|boolean| | | | |
|`MaximumPermissionsUseReturnOrderAPIs`|Use Order Management Return APIs|boolean| | | | |
|`MaximumPermissionsUseRouting`|Access the Fulfillment Order routing APIs.|boolean| | | | |
|`MaximumPermissionsUseServiceCatalogForGuest`|Use Service Catalog As A Guest User|boolean| | | | |
|`MaximumPermissionsUseServicePartReturn`|Manufacturing Cloud Service Part Return Management User|boolean| | | | |
|`MaximumPermissionsUseSetupWithAgentforce`|Use Setup with Agentforce|boolean| | | | |
|`MaximumPermissionsUseShipment`|Use Shipment Objects|boolean| | | | |
|`MaximumPermissionsUseSmartDataDiscovery`|Use Einstein Discovery|boolean| | | | |
|`MaximumPermissionsUseSubscriptionEmails`|Subscribe to CRM Analytics Assets|boolean| | | | |
|`MaximumPermissionsUseSvcCatalog`|Use Service Catalog|boolean| | | | |
|`MaximumPermissionsUseTeamReassignWizards`|Use Team Reassignment Wizards|boolean| | | | |
|`MaximumPermissionsUseTeamsForEmployee`|Gives employee users the ability to use Microsoft Teams to manage and resolve IT issues and service requests|boolean| | | | |
|`MaximumPermissionsUseTeamsForItSrvcs`|Manage ITSM Teams|boolean| | | | |
|`MaximumPermissionsUseTemplatedApp`|Use CRM Analytics Templated Apps|boolean| | | | |
|`MaximumPermissionsUseWarrantyLifecycleMgmt`|Manufacturing Cloud Warranty Lifecycle Management User|boolean| | | | |
|`MaximumPermissionsUseWebLink`|Allow Access to Customized Actions|boolean| | | | |
|`MaximumPermissionsUserBatchManagement`|Batch Management User|boolean| | | | |
|`MaximumPermissionsUserCanAccessNLPResult`|View Natural Language Process Results|boolean| | | | |
|`MaximumPermissionsUserCanDeployStore`|Users can perform the deployment operation on a store.|boolean| | | | |
|`MaximumPermissionsUserCanPerformNLPOperation`|Manage Natural Language Process Results|boolean| | | | |
|`MaximumPermissionsUserHasBillingAccount`|Access EU User Billing Account|boolean| | | | |
|`MaximumPermissionsUserHasDevOpsCore`|Enable DevOps Core User Permission|boolean| | | | |
|`MaximumPermissionsUserHasEAndUProgramAccess`|EU User Program Access|boolean| | | | |
|`MaximumPermissionsUserHasEUCore`|Access EU Objects|boolean| | | | |
|`MaximumPermissionsUserHasMilestoneWorkAccess`|Allows users to access the tasks tied to a milestone.|boolean| | | | |
|`MaximumPermissionsUserHasSendToListFilterAccess`|Send Marketing Emails|boolean| | | | |
|`MaximumPermissionsUserHasUsageImpactAccess`|EU User Impact Access|boolean| | | | |
|`MaximumPermissionsUserHasWorkReportAccess`|Manage User Work Report|boolean| | | | |
|`MaximumPermissionsUserInteractionInsights`|Collect User Engagement Data for Insight Calculation|boolean| | | | |
|`MaximumPermissionsUtilMgmtExperienceCloudUser`|Provides access to Utilization Management features and objects from an Experience Cloud site.|boolean| | | | |
|`MaximumPermissionsUtilMgmtProviderExprcCloudUser`|Use Utilization Management for Providers via Experience Cloud sites|boolean| | | | |
|`MaximumPermissionsUtilizationMgmtProviderUser`|Provides access to provider users to manage prior authorization requests with Utilization Management|boolean| | | | |
|`MaximumPermissionsVideoCallsUserAccess`|Video Calls User|boolean| | | | |
|`MaximumPermissionsVideoConferenceMeetUser`|Use Video Conferencing with Google Meet|boolean| | | | |
|`MaximumPermissionsVideoConferenceTeamsUser`|Use Video Conferencing with Teams|boolean| | | | |
|`MaximumPermissionsVideoConferenceZoomUser`|Use Video Conferencing with Zoom|boolean| | | | |
|`MaximumPermissionsViewAccessPolicies`|View Access Policies|boolean| | | | |
|`MaximumPermissionsViewAgtfrceAnlytDshbrd`|View Agentforce Analytics Dashboard|boolean| | | | |
|`MaximumPermissionsViewAllActivities`|View All Activities|boolean| | | | |
|`MaximumPermissionsViewAllCalls`|View All Voice And Video Calls|boolean| | | | |
|`MaximumPermissionsViewAllCustomSettings`|View All Custom Settings|boolean| | | | |
|`MaximumPermissionsViewAllData`|View All Data|boolean| | | | |
|`MaximumPermissionsViewAllDataGovPolicies`|View All Data Governance Policies|boolean| | | | |
|`MaximumPermissionsViewAllDataGovTags`|View All Data Governance Tags, Classifications, and Taxonomies|boolean| | | | |
|`MaximumPermissionsViewAllFieldsGlobal`|View All Fields (Global)|boolean| | | | |
|`MaximumPermissionsViewAllForecasts`|View All Forecasts|boolean| | | | |
|`MaximumPermissionsViewAllForeignKeyNames`|View All Lookup Record Names|boolean| | | | |
|`MaximumPermissionsViewAllMarketingObjectRecords`|Allows user to view all Marketing Object records.|boolean| | | | |
|`MaximumPermissionsViewAllNonSetupFlows`|View All Non-Admin Flows|boolean| | | | |
|`MaximumPermissionsViewAllPolicyCenterPolicies`|View All Policy Center Policies|boolean| | | | |
|`MaximumPermissionsViewAllProfiles`|View All Profiles|boolean| | | | |
|`MaximumPermissionsViewAllUsers`|View All Users|boolean| | | | |
|`MaximumPermissionsViewApiNamedQueries`|Allows users to view Named Query records|boolean| | | | |
|`MaximumPermissionsViewArchivedArticles`|View Archived Articles|boolean| | | | |
|`MaximumPermissionsViewArchivedFiles`|View Archived Files|boolean| | | | |
|`MaximumPermissionsViewBrandKits`|Grants user access to view brand kits|boolean| | | | |
|`MaximumPermissionsViewBusinessUnit`|View Business Unit|boolean| | | | |
|`MaximumPermissionsViewCaseAnlytDshbrd`|View Case Analytics Dashboard|boolean| | | | |
|`MaximumPermissionsViewChangeRequestAnlytDshbrd`|View Change Request Analytics Dashboard|boolean| | | | |
|`MaximumPermissionsViewChangeRequestDshbrd`|View Change Request Dashboard|boolean| | | | |
|`MaximumPermissionsViewChannelMarketingEligibility`|View Channel Marketing Eligibility|boolean| | | | |
|`MaximumPermissionsViewClientSecret`|View External Client App Consumer Secrets in Metadata|boolean| | | | |
|`MaximumPermissionsViewConsumption`|View Consumption|boolean| | | | |
|`MaximumPermissionsViewConsumptionTags`|View Consumption Tags|boolean| | | | |
|`MaximumPermissionsViewContent`|View Content in Portals|boolean| | | | |
|`MaximumPermissionsViewContentTaxonomy`|View Content Taxonomy|boolean| | | | |
|`MaximumPermissionsViewCoreGovernance`|View Core Governance|boolean| | | | |
|`MaximumPermissionsViewCustomerSentiment`|View Customer Insights|boolean| | | | |
|`MaximumPermissionsViewDataAssessment`|Access to view Data Assessment|boolean| | | | |
|`MaximumPermissionsViewDataCategories`|View Data Categories in Setup|boolean| | | | |
|`MaximumPermissionsViewDataGovTab`|View the Data Governance Tab|boolean| | | | |
|`MaximumPermissionsViewDeveloperName`|View Developer Name|boolean| | | | |
|`MaximumPermissionsViewDraftArticles`|View Draft Articles|boolean| | | | |
|`MaximumPermissionsViewEmailMessagingSetup`|View Email Messaging Setup|boolean| | | | |
|`MaximumPermissionsViewEnablementAnalytics`|View Enablement Analytics|boolean| | | | |
|`MaximumPermissionsViewEncryptedData`|View Encrypted Data|boolean| | | | |
|`MaximumPermissionsViewEventLogFiles`|View Event Log Files|boolean| | | | |
|`MaximumPermissionsViewForecastingPredictive`|Use Einstein Forecasting|boolean| | | | |
|`MaximumPermissionsViewGlobalHeader`|View Global Header|boolean| | | | |
|`MaximumPermissionsViewHealthAssessments`|View Health Assessments|boolean| | | | |
|`MaximumPermissionsViewHealthCheck`|View Health Check|boolean| | | | |
|`MaximumPermissionsViewHelpLink`|View Help Link|boolean| | | | |
|`MaximumPermissionsViewInAppGuidanceForSites`|Take In-App Guidance for Partners|boolean| | | | |
|`MaximumPermissionsViewIncidentAnlytDshbrd`|View Incident Analytics Dashboard|boolean| | | | |
|`MaximumPermissionsViewIncidentFulfrDshbrd`|View Incident Fulfiller Dashboard|boolean| | | | |
|`MaximumPermissionsViewIncidentMgrDshbrd`|View Incident Manager Dashboard|boolean| | | | |
|`MaximumPermissionsViewIntelligenceApp`|View Commerce Intelligence App|boolean| | | | |
|`MaximumPermissionsViewItLeaderAnlytDshbrd`|View IT Leader Analytics Dashboard|boolean| | | | |
|`MaximumPermissionsViewItsmConsoleAsFulfr`|View Agentic IT Service Desk App as Fulfillers|boolean| | | | |
|`MaximumPermissionsViewItsmConsoleHmpg`|View Agentic IT Service Desk App Home Page|boolean| | | | |
|`MaximumPermissionsViewKnwlgAnlytDshbrd`|View Knowledge Analytics Dashboard|boolean| | | | |
|`MaximumPermissionsViewLicenseUtilization`|View License Utilization|boolean| | | | |
|`MaximumPermissionsViewMLModels`|Allow users to view MLModels and related Entities|boolean| | | | |
|`MaximumPermissionsViewMyTeamsDashboards`|View My Team's Dashboards|boolean| | | | |
|`MaximumPermissionsViewNonSetupFlow`|View Flows|boolean| | | | |
|`MaximumPermissionsViewOmnichnlAnlytDshbrd`|View Omnichannel Analytics Dashboard|boolean| | | | |
|`MaximumPermissionsViewOnlyEmbeddedAppUser`|Access to View-Only Licensed Templates and Apps|boolean| | | | |
|`MaximumPermissionsViewOrchestrationsInAutomApp`|View Orchestrations in Automation App|boolean| | | | |
|`MaximumPermissionsViewPayments`|Use Payments or Access Payments|boolean| | | | |
|`MaximumPermissionsViewPrivateStaticResources`|View Private Static Resources|boolean| | | | |
|`MaximumPermissionsViewProblemFulfrDshbrd`|View Problem Fulfiller Dashboard|boolean| | | | |
|`MaximumPermissionsViewProblemMgrDshbrd`|View Problem Manager Dashboard|boolean| | | | |
|`MaximumPermissionsViewProductCatalogObjects`|View Product Catalog|boolean| | | | |
|`MaximumPermissionsViewProductLimits`|View Product Limits|boolean| | | | |
|`MaximumPermissionsViewPromotions`|Lets users view promotions and their configurations.|boolean| | | | |
|`MaximumPermissionsViewPublicCapstoneFolders`|View Public Capstone Folder|boolean| | | | |
|`MaximumPermissionsViewPublicDashboards`|View Dashboards in Public Folders|boolean| | | | |
|`MaximumPermissionsViewPublicReports`|View Reports in Public Folders|boolean| | | | |
|`MaximumPermissionsViewPushMessagingSetup`|View UMA Push Mobile App Setup|boolean| | | | |
|`MaximumPermissionsViewRecommendations`|View Recommendations|boolean| | | | |
|`MaximumPermissionsViewRestrictionAndScopingRules`|View Restriction and Scoping Rules|boolean| | | | |
|`MaximumPermissionsViewRoles`|View Roles and Role Hierarchy|boolean| | | | |
|`MaximumPermissionsViewSALifecycle`|View Service Appointment Lifecycle|boolean| | | | |
|`MaximumPermissionsViewSMSMessagingSetup`|View SMS Messaging Setup|boolean| | | | |
|`MaximumPermissionsViewSecurityCommandCenter`|View Security Center pages|boolean| | | | |
|`MaximumPermissionsViewServiceGroundingConfig`|View Service AI Grounding Configuration|boolean| | | | |
|`MaximumPermissionsViewSetup`|View Setup and Configuration|boolean| | | | |
|`MaximumPermissionsViewSetupAuditTrail`|View Setup Audit Trail|boolean| | | | |
|`MaximumPermissionsViewShieldApp`|View Shield App Pages|boolean| | | | |
|`MaximumPermissionsViewTrustMeasures`|View Trust Measures|boolean| | | | |
|`MaximumPermissionsViewUMACalendar`|Access Marketing Calendar|boolean| | | | |
|`MaximumPermissionsViewUserPII`|View Concealed Field Data|boolean| | | | |
|`MaximumPermissionsViewWhatsAppMessagingSetup`|View WhatsApp Messaging Setup|boolean| | | | |
|`MaximumPermissionsVoiceCoach`|Access Dialer Monitoring|boolean| | | | |
|`MaximumPermissionsVoiceInbound`|Access Dialer Inbound Calls|boolean| | | | |
|`MaximumPermissionsVoiceMinutes`|Access Dialer Minutes|boolean| | | | |
|`MaximumPermissionsVoiceOutbound`|Access Dialer Outbound Calls|boolean| | | | |
|`MaximumPermissionsVoidInvoiceAPIUser`|Void Invoice API|boolean| | | | |
|`MaximumPermissionsVoidPostedCreditMemoAPIUser`|Void Posted Credit Memo API|boolean| | | | |
|`MaximumPermissionsWalletManagementUser`|Usage Management: Wallet Management User|boolean| | | | |
|`MaximumPermissionsWarrantyClaimsForFieldService`|Warranty Claims for Field Service|boolean| | | | |
|`MaximumPermissionsWaveCommunityUser`|View CRM Analytics on Experience Cloud site pages.|boolean| | | | |
|`MaximumPermissionsWaveManagePrivateAssetsUser`|Manage CRM Analytics Private Assets|boolean| | | | |
|`MaximumPermissionsWaveTabularDownload`|Download CRM Analytics Data|boolean| | | | |
|`MaximumPermissionsWaveTrendReports`|Trend Report Data in CRM Analytics|boolean| | | | |
|`MaximumPermissionsYourAccountCDAPublishEvents`|Your Account Cache Durable Architecture Publish Events|boolean| | | | |
|`MigratableLicenses`|Licenses to Migrate|int|9| | | |
|`PermissionSetLicenseKey`|Permission Set License Key|string| |81| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalLicenses`|Total Licenses|int|9| | | |
|`UsedLicenses`|Used Licenses|int|9| | | |

