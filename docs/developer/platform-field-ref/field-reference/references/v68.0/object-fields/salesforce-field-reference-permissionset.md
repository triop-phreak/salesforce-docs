---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de078dd6e34cc2d8ef73582f4a8773a53d4a2e619bdece9ec257bfab4d090017
title: PermissionSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-permissionset.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-permissionset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0aeb547e44776af02607d8e98e8e65267612b98914443fd12c099e70ecc6d1b
products:
  - Salesforce Platform
---

# PermissionSet

Represents a set of permissions that’s used to grant more access to one or more users without changing their profile or reassigning profiles. This object is available in API version 22.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PermissionSet](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_permissionset.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`HasActivationRequired`|Session Activation Required|boolean| | | | |
|`Id`|Permission Set ID|id| |18| | |
|`IsCustom`|Custom|boolean| | | | |
|`IsOwnedByProfile`|Is Owned By Profile|boolean| | | | |
|`Label`|Permission Set Name|string| |80| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LicenseId`|License ID|reference| |18| | |
|`Name`|API Name|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`PermissionSetGroupId`|Permission Set Group ID|reference| |18| | |
|`PermissionsAECommunityAccess`|Use Assessment Envelope objects via Experience Cloud sites|boolean| | | | |
|`PermissionsAIAgentAccessContactCenter`|Access Contact Center for AI Agents|boolean| | | | |
|`PermissionsAIAgentAccessProviderMatching`|AI Agent Access Provider Matching|boolean| | | | |
|`PermissionsAICreateInsightObjects`|Create AI Insight Objects|boolean| | | | |
|`PermissionsAITestingUser`|Manage Agentforce Testing|boolean| | | | |
|`PermissionsAIViewInsightObjects`|View AI Insight Objects|boolean| | | | |
|`PermissionsAIWorkbenchUser`|Manage Agentforce Grids|boolean| | | | |
|`PermissionsAIWorkbenchViewer`|View Agentforce Grids|boolean| | | | |
|`PermissionsAbxAccountSelectionCenterUser`|Access ABX Account Selection Center|boolean| | | | |
|`PermissionsAcceptInboundBundling`|Accept Inbound Bundling|boolean| | | | |
|`PermissionsAcceptRiskForProblems`|Accept Risk For Problems|boolean| | | | |
|`PermissionsAccessActivation`|Allows user access activations|boolean| | | | |
|`PermissionsAccessApplicationFormObjects`|Access Application Form-Related Functionality|boolean| | | | |
|`PermissionsAccessBankingRelationshipAssistance`|Access Banking Relationship Assistance|boolean| | | | |
|`PermissionsAccessBankingServiceAgent`|Access Banking Service Agent|boolean| | | | |
|`PermissionsAccessBudgetManagement`|Manage Budgets|boolean| | | | |
|`PermissionsAccessBuilderCentral`|Access Builder Central|boolean| | | | |
|`PermissionsAccessCMC`|Access Experience Management|boolean| | | | |
|`PermissionsAccessCdpApp`|Allows user access Data Cloud|boolean| | | | |
|`PermissionsAccessCdpDataExplorer`|Access Data Cloud Data Explorer|boolean| | | | |
|`PermissionsAccessCdpProfileExplorer`|Access Data Cloud Profile Explorer|boolean| | | | |
|`PermissionsAccessCommandCenter`|Access Command Center|boolean| | | | |
|`PermissionsAccessContentBuilder`|Access drag-and-drop content builder|boolean| | | | |
|`PermissionsAccessCustomerDataCloudSetup`|Allows user access Data Cloud setup menu|boolean| | | | |
|`PermissionsAccessDispatchConsoleMap`|Access Scheduling Console Map|boolean| | | | |
|`PermissionsAccessDisputePrompts`|Provides access to Financial Services Email prompt templates|boolean| | | | |
|`PermissionsAccessEduCloudAdvncdAcadOperExprcCloud`|Access Education Cloud Advanced Academic Operations for Experience Cloud users|boolean| | | | |
|`PermissionsAccessEducationCloud`|Access Education Cloud Objects|boolean| | | | |
|`PermissionsAccessEducationCloudAsGuest`|Access Education Cloud as Guest|boolean| | | | |
|`PermissionsAccessEducationCloudCmty`|Education Cloud for Experience Cloud User|boolean| | | | |
|`PermissionsAccessEducationCloudReview`|Access Education Cloud Review Features|boolean| | | | |
|`PermissionsAccessEinsteinAutofill`|Access Einstein Autofill|boolean| | | | |
|`PermissionsAccessEpidemiologistDshbrd`|Access Epidemiological Insights for Disease Surveillance|boolean| | | | |
|`PermissionsAccessFinancialAccounts`|Financial Accounts User|boolean| | | | |
|`PermissionsAccessGeniePlatform`|Allows user access Data Cloud|boolean| | | | |
|`PermissionsAccessGuidanceCatalog`|Access Guidance Catalog|boolean| | | | |
|`PermissionsAccessKnowledgeSpace`|Create, edit, and delete knowledge spaces|boolean| | | | |
|`PermissionsAccessOrchestrationObjects`|Access Orchestration Objects|boolean| | | | |
|`PermissionsAccessPSPasCaseAgents`|Access Patient Support Programs as a Case Agent|boolean| | | | |
|`PermissionsAccessPSPasProgramLead`|Access Patient Support Programs as a Program Lead|boolean| | | | |
|`PermissionsAccessPolicyAgent`|Access Policy Agent|boolean| | | | |
|`PermissionsAccessProgramManagementAsGuest`|Access Program Management as Guest|boolean| | | | |
|`PermissionsAccessPublicSectorAgentforce`|Access Agentforce for Public Sector|boolean| | | | |
|`PermissionsAccessPublicSectrAdvGenerativeAI`|Access Advanced Einstein Generative AI for Public Sector|boolean| | | | |
|`PermissionsAccessRecordEngagementActions`|Access Record Engagement Actions|boolean| | | | |
|`PermissionsAccessRevCmnyUnmetered`|Revenue Management: Community user access|boolean| | | | |
|`PermissionsAccessSCRM`|Access Supply Chain Risk Management|boolean| | | | |
|`PermissionsAccessSegment`|Allows user access segments|boolean| | | | |
|`PermissionsAccessServiceEinstein`|Access Service Einstein|boolean| | | | |
|`PermissionsAccessSfDrive`|Grant users permission to SfDrive|boolean| | | | |
|`PermissionsAccessStuFinancials`|Access Education Cloud Student Financials|boolean| | | | |
|`PermissionsAccessStuFinancialsCmty`|Access Education Cloud Student Financials for Experience Cloud users|boolean| | | | |
|`PermissionsAccessSubscriber`|Access Subscriber|boolean| | | | |
|`PermissionsAccessTlntRcrtMgmtAgentforce`|Access Agentforce for Talent Recruitment Management|boolean| | | | |
|`PermissionsAccessToComplaintAgent`|Provides access to Complaint Fulfilment Agent|boolean| | | | |
|`PermissionsAccessToComplaintMgmt`|Public Complaint Management User|boolean| | | | |
|`PermissionsAccessToDisputeManagement`|Dispute Management User|boolean| | | | |
|`PermissionsAccessToServiceProcess`|Service Process User|boolean| | | | |
|`PermissionsAccessTrialInfoGuestUser`|Access Clinical Trial Information as Guest User|boolean| | | | |
|`PermissionsAccessWalkthroughs`|Take Custom Walkthroughs|boolean| | | | |
|`PermissionsAccessWealthAdvisorAgent`|Financial Advisor Assistance Agent|boolean| | | | |
|`PermissionsAccountAddressManager`|Manage Account Addresses|boolean| | | | |
|`PermissionsAccountBasedExperienceUser`|Account Based Experience User|boolean| | | | |
|`PermissionsAccountSwitcherUser`|Account Switcher User|boolean| | | | |
|`PermissionsAccsPtntSuptPgmUseEinstein`|Expose patient support programs powered by Einstein generative AI|boolean| | | | |
|`PermissionsActionPlansUserAccess`|Permission to access the Action Plans feature|boolean| | | | |
|`PermissionsActionableListCompUser`|Actionable Segmentation Outreach|boolean| | | | |
|`PermissionsActionableListConfigUser`|Actionable Segmentation Admin|boolean| | | | |
|`PermissionsActionableListCreator`|Actionable Segmentation List Manager|boolean| | | | |
|`PermissionsActionableListUser`|Actionable Segmentation Objects|boolean| | | | |
|`PermissionsActivateContract`|Activate Contracts|boolean| | | | |
|`PermissionsActivateDeactivateNonSetupFlow`|Activate or Deactivate Flows|boolean| | | | |
|`PermissionsActivateOrder`|Activate Orders|boolean| | | | |
|`PermissionsActivateSystemModeFlows`|Enable System Mode Flow Activation|boolean| | | | |
|`PermissionsActivateTenantSchemaChanges`|Activate schema changes for a given tenant.|boolean| | | | |
|`PermissionsActivationWrite`|Allows use to hit cleanroom API while creating activations.|boolean| | | | |
|`PermissionsActivitiesAccess`|Access Activities|boolean| | | | |
|`PermissionsAddAnalyticsRemoteConnections`|Add CRM Analytics Remote Connections|boolean| | | | |
|`PermissionsAddAsgntElmntToNonSetupFlow`|Add Assignment Element to Flows|boolean| | | | |
|`PermissionsAddCollFltrElmntToNonSetupFlow`|Add Collection Filter Element to Flows|boolean| | | | |
|`PermissionsAddCollSrtElmntToNonSetupFlow`|Add Collection Sort Element to Flows|boolean| | | | |
|`PermissionsAddCreaRecElmntToNonSetupFlow`|Add Create Records Element to Flows|boolean| | | | |
|`PermissionsAddDecisionElmntNonSetupFlow`|Add Decision Element to Flows|boolean| | | | |
|`PermissionsAddDelRecElmntToNonSetupFlow`|Add Delete Records Element to Flows|boolean| | | | |
|`PermissionsAddDirectMessageMembers`|Add People to Direct Messages|boolean| | | | |
|`PermissionsAddGetRecElmntToNonSetupFlow`|Add Get Records Element to Flows|boolean| | | | |
|`PermissionsAddLoopElmntToNonSetupFlow`|Add Loop Element to Flows|boolean| | | | |
|`PermissionsAddPathExprmElmntNonSetupFlow`|Add Path Experiment Element to Flows|boolean| | | | |
|`PermissionsAddSendToFlowElmntToNonSetupFlow`|Add Send to a Flow Element to Flows|boolean| | | | |
|`PermissionsAddSubflowElmntToNonSetupFlow`|Add Subflow Element to Flows|boolean| | | | |
|`PermissionsAddToActionableList`|Add to Actionable List|boolean| | | | |
|`PermissionsAddToCampaign`|Add to Campaign|boolean| | | | |
|`PermissionsAddTrfmElmntToNonSetupFlow`|Add Transform Element to Flows|boolean| | | | |
|`PermissionsAddUpdtRecElmntToNonSetupFlow`|Add Update Records Element to Flows|boolean| | | | |
|`PermissionsAddWaitToNonSetupFlow`|Add Wait Element to Flows|boolean| | | | |
|`PermissionsAddWaveNotificationRecipients`|Add Recipients to CRM Analytics Notifications|boolean| | | | |
|`PermissionsAdoptionAnalyticsUser`|Access Adoption Analytics Templates and Apps|boolean| | | | |
|`PermissionsAdvancedCsvDataImportUser`|Advanced Csv Data Import User Permission|boolean| | | | |
|`PermissionsAgentforceSalesChatGPT`|Use Agentforce Sales ChatGPT App|boolean| | | | |
|`PermissionsAgentforceSchedulingSupervisorView`|Access Agentforce Scheduling Supervisor View|boolean| | | | |
|`PermissionsAgentforceScorerActivation`|Gives users permission to activate Agentforce Scorer (Beta)|boolean| | | | |
|`PermissionsAgentforceServiceAgentUser`|Agentforce Service Agent User|boolean| | | | |
|`PermissionsAiGenActionItemCreationUser`|Create AI-Generated Action Items|boolean| | | | |
|`PermissionsAllowAIAccelerator`|View AI Accelerator Predictions.|boolean| | | | |
|`PermissionsAllowEmailIC`|Email-Based Identity Verification Option|boolean| | | | |
|`PermissionsAllowLightningLogin`|Lightning Login User|boolean| | | | |
|`PermissionsAllowOCIAvailabilityAPIs`|Use Omnichannel Inventory Availability APIs|boolean| | | | |
|`PermissionsAllowSurveyAdvancedFeatures`|Salesforce Surveys Advanced Features|boolean| | | | |
|`PermissionsAllowSurveyLimitedAdvFeatures`|Surveys Advanced Features Starter|boolean| | | | |
|`PermissionsAllowUniversalSearch`|Knowledge One|boolean| | | | |
|`PermissionsAllowViewEditConvertedLeads`|View and Edit Converted Leads|boolean| | | | |
|`PermissionsAllowViewKnowledge`|Allow View Knowledge|boolean| | | | |
|`PermissionsAlumniCommunityPages`|Alumni Community Pages|boolean| | | | |
|`PermissionsAmendAssets`|Amend Assets|boolean| | | | |
|`PermissionsAnalyticsQueryServiceConsumer`|Allow the user to run queries with the Analytics Query Service|boolean| | | | |
|`PermissionsApexRestServices`|Apex REST Services|boolean| | | | |
|`PermissionsApiEnabled`|API Enabled|boolean| | | | |
|`PermissionsApiUserOnly`|API Only User|boolean| | | | |
|`PermissionsAppFrameworkManageApp`|Access to manage the template framework apps|boolean| | | | |
|`PermissionsAppFrameworkManageTemplate`|Access to manage the template framework templates|boolean| | | | |
|`PermissionsAppFrameworkViewApp`|Access to view templated apps and assets|boolean| | | | |
|`PermissionsApplicantCommunityPages`|Applicant Community Pages|boolean| | | | |
|`PermissionsAppointmentBookingUserAccess`|Enables the Appointment Booking feature|boolean| | | | |
|`PermissionsApprovalAdmin`|Approval Admin|boolean| | | | |
|`PermissionsApprovalDesigner`|Approval Designer|boolean| | | | |
|`PermissionsArchiveArticles`|Archive Articles|boolean| | | | |
|`PermissionsAssessmentPlatformUser`|Discovery Framework Platform User|boolean| | | | |
|`PermissionsAssessmentSummaryGenAiUserAccess`|Manage Generative AI Assessment Summary|boolean| | | | |
|`PermissionsAssignConsumptionTags`|Assign Consumption Tags|boolean| | | | |
|`PermissionsAssignPermissionSets`|Assign Permission Sets|boolean| | | | |
|`PermissionsAssignTopics`|Assign Topics|boolean| | | | |
|`PermissionsAssignUserToSkill`|Assign Chat Skills to Users|boolean| | | | |
|`PermissionsAssocChgRqstAndProb`|Associate Change Requests and Problems|boolean| | | | |
|`PermissionsAssocIncAndChgRqst`|Associate Incidents and Change Requests|boolean| | | | |
|`PermissionsAssocIncAndProb`|Associate Incidents and Problems|boolean| | | | |
|`PermissionsAssocRelAndChgRqst`|Associate Releases and Change Requests|boolean| | | | |
|`PermissionsAssocRelAndInc`|Associate Releases and Incidents|boolean| | | | |
|`PermissionsAssocRelAndProb`|Associate Releases and Problems|boolean| | | | |
|`PermissionsAssociationEngineUserAccess`|User license to access Record Association Builder in Financial Services Cloud.|boolean| | | | |
|`PermissionsAttributionModelUser`|Attribution Model User|boolean| | | | |
|`PermissionsAuthorApex`|Author Apex|boolean| | | | |
|`PermissionsAuthorizePayments`|Authorize Payments|boolean| | | | |
|`PermissionsAutomatedActionsUser`|Automated Actions User|boolean| | | | |
|`PermissionsAutomaticActivityCapture`|Use Einstein Activity Capture|boolean| | | | |
|`PermissionsAutonomousAnalyticsPrivacy`|Manage Autonomous Insights Data Privacy|boolean| | | | |
|`PermissionsB2BCommerceIntegrator`|Commerce Integrator User|boolean| | | | |
|`PermissionsB2BCommerceSuperUser`|B2B Commerce Super User|boolean| | | | |
|`PermissionsB2BCommerceUser`|Commerce User|boolean| | | | |
|`PermissionsB2BMarketingAnalyticsUser`|Create B2B Marketing Analytics Apps|boolean| | | | |
|`PermissionsB2CCommerceUser`|B2C Commerce User|boolean| | | | |
|`PermissionsBACommunityAccess`|Enable community users to access Benefit Assistance objects and features.|boolean| | | | |
|`PermissionsBREAlertsUserAccess`|Access Record Alerts for Business Rules Engine|boolean| | | | |
|`PermissionsBVCommunityAccess`|Use objects in the Benefit Verification data model via Experience Cloud sites|boolean| | | | |
|`PermissionsBatchManagementUser`|Batch Management User|boolean| | | | |
|`PermissionsBehavioralHealthAppUserAccess`|Manage Behavioral Health App|boolean| | | | |
|`PermissionsBenefitManagementAccess`|Allows internal org users to access Programs, Benefits, and Goal objects and features.|boolean| | | | |
|`PermissionsBillingBatchFilterCriteriaAccess`|Billing Batch Filter Criteria Access|boolean| | | | |
|`PermissionsBillingCheckoutApiUser`|Allow users to access the Billing Checkout API.|boolean| | | | |
|`PermissionsBillingInvoiceSuperUser`|Delete Invoice and Invoice Lines|boolean| | | | |
|`PermissionsBillingParameterUpdateAccess`|Edit Billing Fields|boolean| | | | |
|`PermissionsBillingPaymentApiUser`|Apply and Unapply Payments Using APIs|boolean| | | | |
|`PermissionsBillingRefundApiUser`|Apply and Unapply Refunds Using APIs|boolean| | | | |
|`PermissionsBillingSetupAccess`|Configure Billing Settings|boolean| | | | |
|`PermissionsBillingTransactionToBSApiUser`|Access Billing Transaction to Billing Schedule API|boolean| | | | |
|`PermissionsBotManageBots`|Manage Bots|boolean| | | | |
|`PermissionsBotManageBotsTrainingData`|Manage Bots Training Data|boolean| | | | |
|`PermissionsBranchManagementUserAccess`|User license to access Branch Management in Financial Services Cloud.|boolean| | | | |
|`PermissionsBreakGlassLoginAllowed`|Break-Glass Login Allowed|boolean| | | | |
|`PermissionsBroadcaster`|Send One-to-Many Messages|boolean| | | | |
|`PermissionsBuildAgentWithSimplifiedAgentConfig`|Build Agents with Simplified Agent Configuration|boolean| | | | |
|`PermissionsBulkApiHardDelete`|Bulk API Hard Delete|boolean| | | | |
|`PermissionsBulkMacrosAllowed`|Run Macros on Multiple Records|boolean| | | | |
|`PermissionsCCMCommunityAccess`|Allows community users to access Composable Case Management objects and features.|boolean| | | | |
|`PermissionsCCMFieldAccess`|Allows internal org users to access Composable Case Management objects and features for mobile inspection.|boolean| | | | |
|`PermissionsCCUserHasBillingAccount`|Manage Energy & Utilities Billing Accounts for Experience Cloud|boolean| | | | |
|`PermissionsCCUserHasEAndUProgramAccess`|EU Experience Cloud User Program Access|boolean| | | | |
|`PermissionsCCUserHasEUCore`|Manage Energy & Utilities Objects for Experience Cloud|boolean| | | | |
|`PermissionsCCUserHasMilestoneWorkAccess`|Allows Experience Cloud users to access the tasks tied to a milestone.|boolean| | | | |
|`PermissionsCMSECEAuthoringAccess`|Migrate Enablement Content|boolean| | | | |
|`PermissionsCallCoachingUser`|Use Conversation Insights for Sales|boolean| | | | |
|`PermissionsCallExplorer`|Einstein Question and Answer for ECI Calls|boolean| | | | |
|`PermissionsCalmSobjectAccessUser`|Access Lifecycle-Managed Assets|boolean| | | | |
|`PermissionsCampDesignerSettingsSetup`|Edit Campaign Designer Settings Setup|boolean| | | | |
|`PermissionsCampaignInfluence2`|Campaign Influence|boolean| | | | |
|`PermissionsCanAccessCE`|Access Conversation Entries|boolean| | | | |
|`PermissionsCanApproveFeedPost`|Can Approve Feed Post and Comment|boolean| | | | |
|`PermissionsCanApproveUninstalledApps`|Approve Uninstalled Connected Apps|boolean| | | | |
|`PermissionsCanDoActAsUser`|Act As User|boolean| | | | |
|`PermissionsCanEditDataPrepRecipe`|Edit Dataset Recipes|boolean| | | | |
|`PermissionsCanEditPrompts`|Design and Deliver In-App Guidance|boolean| | | | |
|`PermissionsCanExitFlowViaAPI`|Exit Flow Via API|boolean| | | | |
|`PermissionsCanInitiateMessagingSessions`|Initiate Messaging Sessions|boolean| | | | |
|`PermissionsCanInsertFeedSystemFields`|Insert System Field Values for Chatter Feeds|boolean| | | | |
|`PermissionsCanManageMaps`|Manage CRM Analytics Custom Maps|boolean| | | | |
|`PermissionsCanMarketingUserDebugFlow`|Can Marketing User Debug Marketing Flows|boolean| | | | |
|`PermissionsCanQueryForeignTables`|Ungoverned External Table Access|boolean| | | | |
|`PermissionsCanRunAnalysis`|Can Run Einstein Discovery for Reports|boolean| | | | |
|`PermissionsCanSendInitialSMSToIndividual`|Send Initial SMS Message to Individual|boolean| | | | |
|`PermissionsCanToggleCallRecordings`|Control Call Recording|boolean| | | | |
|`PermissionsCanUpdateEmailMessage`|Update Email Messages|boolean| | | | |
|`PermissionsCanUseNewDashboardBuilder`|Drag-and-Drop Dashboard Builder|boolean| | | | |
|`PermissionsCanVerifyComment`|Verify Answers to Chatter Questions|boolean| | | | |
|`PermissionsCanViewDataPrepRecipe`|Recipes View Only|boolean| | | | |
|`PermissionsCancelAssets`|Cancel Assets|boolean| | | | |
|`PermissionsCaptureAndReversePayments`|Capture and Reverse Payments|boolean| | | | |
|`PermissionsCareManagementUserAccess`|Enable the Integrated Care Management User Access in a Salesforce org.|boolean| | | | |
|`PermissionsCarePlansAccess`|Allows internal org users to access Care Plans objects and features.|boolean| | | | |
|`PermissionsCaseProceedingsAccess`|Allows internal org users to access case proceedings feature.|boolean| | | | |
|`PermissionsCaseReferralAccess`|Allows internal org users to access referral feature.|boolean| | | | |
|`PermissionsCdcReportingCreateReports`|Allow access to creating and editing reports in Data Cloud Reporting|boolean| | | | |
|`PermissionsCdcReportingManageFolders`|Allow access to managing folders in Data Cloud Reporting|boolean| | | | |
|`PermissionsCdcReportingViewReports`|Allow access to viewing reports in Data Cloud Reporting|boolean| | | | |
|`PermissionsCdpConnectionManagementUser`|Manage Data Cloud connections|boolean| | | | |
|`PermissionsCdpPerUserConnectionManagement`|Manage Data Cloud Per User connections|boolean| | | | |
|`PermissionsChainOfCustodyUser`|Manage Chain Of Custody Features|boolean| | | | |
|`PermissionsChangeDashboardColors`|Change Dashboard Colors|boolean| | | | |
|`PermissionsChangeTargetAssignee`|Change Cadence Target Assignees|boolean| | | | |
|`PermissionsChannelPartnerInventoryReadOnlyUser`|View Channel Partner Inventory|boolean| | | | |
|`PermissionsChatterComposeUiCodesnippet`|Allow Inclusion of Code Snippets from UI|boolean| | | | |
|`PermissionsChatterEditOwnPost`|Edit My Own Posts|boolean| | | | |
|`PermissionsChatterEditOwnRecordPost`|Edit Posts on Records I Own|boolean| | | | |
|`PermissionsChatterFileLink`|Create Public Links|boolean| | | | |
|`PermissionsChatterInternalUser`|Chatter Internal User|boolean| | | | |
|`PermissionsChatterInviteExternalUsers`|Invite Customers To Chatter|boolean| | | | |
|`PermissionsChatterOwnGroups`|Create and Own New Chatter Groups|boolean| | | | |
|`PermissionsCitrixVDIPlatform`|Access Virtual Desktop Infrastructure for Voice Calls through Citrix|boolean| | | | |
|`PermissionsClaimUnclaimNumber`|Manage Numbers|boolean| | | | |
|`PermissionsClauseDEUser`|Allows users to use clauses in Digital Experience sites|boolean| | | | |
|`PermissionsClauseDesigner`|Allows clause designers to create and manage clauses|boolean| | | | |
|`PermissionsClauseUser`|Allows users to use clauses within documents|boolean| | | | |
|`PermissionsClientSecretRotation`|Allow consumer key and secret rotation|boolean| | | | |
|`PermissionsCloseConversations`|Close Conversation Threads|boolean| | | | |
|`PermissionsCodeBuilderUser`|Code Builder User|boolean| | | | |
|`PermissionsCollectionsAndRecoveryAdmin`|Create promise to pay records, view collection plan details, and update the status of collections.|boolean| | | | |
|`PermissionsCollectionsAndRecoverySpecialist`|Set up and manage collections.|boolean| | | | |
|`PermissionsCombAuthAndCapPayments`|Allow Sale Payments|boolean| | | | |
|`PermissionsCommerceEntitlementIntegrator`|Commerce Buyer and Entitlements Integrator|boolean| | | | |
|`PermissionsCommerceShipmentIntegrator`|Commerce Shipment User|boolean| | | | |
|`PermissionsCommerceTaxApiUser`|Tax API User|boolean| | | | |
|`PermissionsComplaintsManagementAccess`|Provides access to Complaints Management features and objects.|boolean| | | | |
|`PermissionsConductEvaluations`|Conduct Evaluations|boolean| | | | |
|`PermissionsConfigCompliantDataSharing`|Configure Compliant Data Sharing|boolean| | | | |
|`PermissionsConfigCustomRecs`|Configure Custom Recommendations|boolean| | | | |
|`PermissionsConfigureCCTarget`|Allow user to configure communication capping activation target.|boolean| | | | |
|`PermissionsConfigureCommunicationCapping`|Allow user to configure communication capping.|boolean| | | | |
|`PermissionsConfigureDataspaceScope`|Configure Dataspace Scope|boolean| | | | |
|`PermissionsConfigureLiveMessage`|Configure Messaging|boolean| | | | |
|`PermissionsConfigureMerchantAccounts`|Set up Payments Merchant Accounts|boolean| | | | |
|`PermissionsConfigurePayments`|Configure Payments|boolean| | | | |
|`PermissionsConnectOrgToEnvironmentHub`|Connect Organization to Environment Hub|boolean| | | | |
|`PermissionsConsentApiUpdate`|Update Consent Preferences Using REST API|boolean| | | | |
|`PermissionsConsentBannerSettingsSetup`|Manage Consent Banner Settings|boolean| | | | |
|`PermissionsContactCenterAgentUserAccess`|Manage Contact Center Rep for Health Cloud|boolean| | | | |
|`PermissionsContactCenterUserAccess`|Manage Contact Center for Health Cloud|boolean| | | | |
|`PermissionsContactInspectorUser`|Access Contact Intelligence View in Partner Sites|boolean| | | | |
|`PermissionsContentAdministrator`|Manage Salesforce CRM Content|boolean| | | | |
|`PermissionsContentHubUploadAWSS3User`|Upload Files to Amazon S3|boolean| | | | |
|`PermissionsContentHubUser`|Files Connect Cloud|boolean| | | | |
|`PermissionsContentWorkspaces`|Access Libraries|boolean| | | | |
|`PermissionsContextServiceAdmin`|Context Service Admin user.|boolean| | | | |
|`PermissionsContextServiceEmbedAdmin`|Context Service Embed Admin user.|boolean| | | | |
|`PermissionsContextServiceRuntime`|Context Service Run time user.|boolean| | | | |
|`PermissionsContractorHasEUProgramAccess`|Contractor Program Access|boolean| | | | |
|`PermissionsContractorHasWorkReportAccess`|Manage Contractor Work Report|boolean| | | | |
|`PermissionsConversationCatchupUser`|View Conversation Catch-Up|boolean| | | | |
|`PermissionsConvertLeads`|Convert Leads|boolean| | | | |
|`PermissionsConvertProspect`|Convert Prospect|boolean| | | | |
|`PermissionsCoordinateClinicalTrials`|Coordinate clinical trial tasks like candidate outreach programs.|boolean| | | | |
|`PermissionsCoordinateClnclTrialExprcUsr`|Coordinate clinical trial tasks like candidate outreach programs as an Experience Cloud user.|boolean| | | | |
|`PermissionsCoreCPQUser`|Manage Revenue Cloud|boolean| | | | |
|`PermissionsCorePricingAdmin`|Salesforce Pricing: Admin user|boolean| | | | |
|`PermissionsCorePricingDesignTimeUser`|Salesforce Pricing: Design time user|boolean| | | | |
|`PermissionsCorePricingManager`|Salesforce Pricing: Manager|boolean| | | | |
|`PermissionsCorePricingRunTimeUser`|Salesforce Pricing: Run time user|boolean| | | | |
|`PermissionsCosellAuthSetupUser`|Establish an Approved PRM External Integration|boolean| | | | |
|`PermissionsCosellExportUser`|Export Vendor Records to an Authorized Partner Org|boolean| | | | |
|`PermissionsCountInventory`|Count Inventory|boolean| | | | |
|`PermissionsCreateClosePlan`|Allow access to Einstein Close Plan in Einstein Copilot|boolean| | | | |
|`PermissionsCreateConsent`|Create Consent|boolean| | | | |
|`PermissionsCreateCustomizeDashboards`|Create and Customize Dashboards|boolean| | | | |
|`PermissionsCreateCustomizeFilters`|Create and Customize List Views|boolean| | | | |
|`PermissionsCreateCustomizeReports`|Create and Customize Reports|boolean| | | | |
|`PermissionsCreateDPEDefinitionWithDerivedFields`|Create DPE Definition With Derived Fields|boolean| | | | |
|`PermissionsCreateDashboardFolders`|Create Dashboard Folders|boolean| | | | |
|`PermissionsCreateEditNonSetupFlow`|Create or Edit Flows|boolean| | | | |
|`PermissionsCreateLtngTempFolder`|Create Folders for Lightning Email Templates|boolean| | | | |
|`PermissionsCreateLtngTempInPub`|Manage Public Lightning Email Templates|boolean| | | | |
|`PermissionsCreateModActTrigNonSetupFlow`|Create or Modify Activation-Triggered Flows|boolean| | | | |
|`PermissionsCreateModCadenceNonSetupFlow`|CreateModCadenceNonSetupFlow|boolean| | | | |
|`PermissionsCreateModCampaignMemberTrigNonSetupFlow`|Create or Modify Campaign Member Flows|boolean| | | | |
|`PermissionsCreateModDGTrigNonSetupFlow`|Create or Modify Flows with Data Graph Event Triggers|boolean| | | | |
|`PermissionsCreateModIndRecNonSetupFlow`|Create or Modify Flows with Individual Related Record Event Triggers|boolean| | | | |
|`PermissionsCreateModListTrigNonSetupFlow`|Create or Modify List Triggered Flows|boolean| | | | |
|`PermissionsCreateModRecordQueryFlow`|Create or Modify Record Query Flows|boolean| | | | |
|`PermissionsCreatePackaging`|Create AppExchange Packages|boolean| | | | |
|`PermissionsCreateQuickCadence`|Create and Edit Quick Cadences|boolean| | | | |
|`PermissionsCreateReductionOrder`|Create Reduction Orders|boolean| | | | |
|`PermissionsCreateReportFolders`|Create Report Folders|boolean| | | | |
|`PermissionsCreateReportInLightning`|Report Builder (Lightning Experience)|boolean| | | | |
|`PermissionsCreateStandardCadence`|Create and Edit Standard Cadences|boolean| | | | |
|`PermissionsCreateTask`|Create Task|boolean| | | | |
|`PermissionsCreateTopics`|Create Topics|boolean| | | | |
|`PermissionsCreateUpdateSDDDataset`|Create and Update Einstein Discovery Datasets|boolean| | | | |
|`PermissionsCreateUpdateSDDStory`|Create and Update Einstein Discovery Models|boolean| | | | |
|`PermissionsCreateWorkBadgeDefinition`|Create custom Badge Definitions|boolean| | | | |
|`PermissionsCreateWorkspaces`|Create Libraries|boolean| | | | |
|`PermissionsCreditMemoAPIUser`|Credit Memo API User|boolean| | | | |
|`PermissionsCreditMemoRefundApiUser`|Process Unreferenced Refunds|boolean| | | | |
|`PermissionsCrisisCenterUserAccess`|Manage Crisis Support Center Management App|boolean| | | | |
|`PermissionsCustomAppsOnFSMobile`|Custom Applications for Field Service Mobile|boolean| | | | |
|`PermissionsCustomMobileAppsAccess`|Access Custom Mobile Apps|boolean| | | | |
|`PermissionsCustomSidebarOnAllPages`|Show Custom Sidebar On All Pages|boolean| | | | |
|`PermissionsCustomizeApplication`|Customize Application|boolean| | | | |
|`PermissionsDFODesignerUser`|Grants Fulfillment Designer access to DRO|boolean| | | | |
|`PermissionsDFOManagerOperatorUser`|Grants Fulfillment Manager or Fulfillment Operator access to DRO|boolean| | | | |
|`PermissionsDPEOnDemandAccess`|DPEOnDemandAccess|boolean| | | | |
|`PermissionsDROOrchestrateTransactionUser`|Submit Transactions and Orchestrate User|boolean| | | | |
|`PermissionsDROOrderSubmitInitiateUser`|Submit Transactions User|boolean| | | | |
|`PermissionsDataCleanRoomQueryAccess`|Run Clean Room Queries|boolean| | | | |
|`PermissionsDataCleanRoomReadAccess`|Access Clean Rooms|boolean| | | | |
|`PermissionsDataCleanRoomSetupAccess`|Manage Clean Room Packages|boolean| | | | |
|`PermissionsDataCleanRoomWriteAccess`|Manage Clean Room Collaborations and Mapped Templates|boolean| | | | |
|`PermissionsDataCloudIngestionApi`|Send Data to Data Cloud|boolean| | | | |
|`PermissionsDataExport`|Weekly Data Export|boolean| | | | |
|`PermissionsDataPipelinesAppConsumer`|Permission to access Data Pipelines license|boolean| | | | |
|`PermissionsDebitMemoAPIUser`|Manage Debit Memos|boolean| | | | |
|`PermissionsDecimalQuantityDesigntime`|Decimal Quantity Design time Access|boolean| | | | |
|`PermissionsDecimalQuantityRuntime`|Decimal Quantity Runtime Access|boolean| | | | |
|`PermissionsDecisionTableExecUserAccess`|Run Decision Tables|boolean| | | | |
|`PermissionsDecodePreferenceCenterToken`|Decode Preference Manager Token|boolean| | | | |
|`PermissionsDelegatedContactCenterAdmin`|Salesforce Voice Delegated Contact Center Admin|boolean| | | | |
|`PermissionsDelegatedPortalUserAdmin`|Delegated External User Administrator|boolean| | | | |
|`PermissionsDelegatedTwoFactor`|Manage MFA in User Interface|boolean| | | | |
|`PermissionsDeleteActivatedContract`|Delete Activated Contracts|boolean| | | | |
|`PermissionsDeleteChangeRequest`|Delete Change Request|boolean| | | | |
|`PermissionsDeleteCrMemoAndInvoice`|Delete Credit Memo and Invoice|boolean| | | | |
|`PermissionsDeleteIncident`|Delete Incident|boolean| | | | |
|`PermissionsDeleteNonSetupFlow`|Delete Flows|boolean| | | | |
|`PermissionsDeleteProblem`|Delete Problem|boolean| | | | |
|`PermissionsDeleteRevenueRecords`|Allow Revenue Records Deletion|boolean| | | | |
|`PermissionsDeleteSalesforceFiles`|Delete Salesforce Files|boolean| | | | |
|`PermissionsDeleteTopics`|Delete Topics|boolean| | | | |
|`PermissionsDerivedPricing`|Provides create, read, and edit access to all derived pricing objects and features.|boolean| | | | |
|`PermissionsDesignContextRule`|Manage Context Rules|boolean| | | | |
|`PermissionsDesignOrigWkstDef`|Design Origination Worksheet Definitions|boolean| | | | |
|`PermissionsDetermineCrmRecordForIndv`|Individual Preferred Record Decision|boolean| | | | |
|`PermissionsDfoAdminUser`|Grants administrator access to DRO|boolean| | | | |
|`PermissionsDigitalAgentUser`|Use Custom Agents|boolean| | | | |
|`PermissionsDigitalHealthInsMedicareUser`|Digital Health Insurance Medicare Sales|boolean| | | | |
|`PermissionsDigitalHealthInsPCMedicareUser`|Digital Health Insurance Medicare Sales Partner Community|boolean| | | | |
|`PermissionsDigitalHealthInsUser`|Digital Health Insurance User|boolean| | | | |
|`PermissionsDigitalLendingAdminUser`|Digital Lending Admin User|boolean| | | | |
|`PermissionsDigitalLendingEditReadOnly`|Digital Lending Edit Read Only Party Related Records|boolean| | | | |
|`PermissionsDigitalLendingIndiaAdminUser`|Digital Lending India Admin User|boolean| | | | |
|`PermissionsDigitalLendingUser`|Digital Lending User|boolean| | | | |
|`PermissionsDigitalLendingWorkbench`|Digital Lending Workbench|boolean| | | | |
|`PermissionsDisbursementUserAccess`|Grant users access to Benefit Disbursement features.|boolean| | | | |
|`PermissionsDiscoUser`|Customize Distributed Marketing and Alerts|boolean| | | | |
|`PermissionsDiseaseSurveillance`|Disease Surveillance|boolean| | | | |
|`PermissionsDiseaseSurveillanceCmtyAccess`|Enables the use of objects in the Disease Surveillance data model by Experience cloud site users.|boolean| | | | |
|`PermissionsDistributeFromPersWksp`|Create Content Deliveries|boolean| | | | |
|`PermissionsDocGenDesigner`|Enables Designers to create Document Templates.|boolean| | | | |
|`PermissionsDocGenRuntimeCCUser`|Enables Customers and Partners to generate documents via communities.|boolean| | | | |
|`PermissionsDocGenRuntimeUser`|Enables Business users to generate documents.|boolean| | | | |
|`PermissionsDocumentAutomationUserAccess`|User license to access IntelligentDocumentAutomation in Financial Services Cloud.|boolean| | | | |
|`PermissionsDocumentBuilder`|Document Builder|boolean| | | | |
|`PermissionsDocumentChecklistUserAccess`|User license to access the Document Checklist features.|boolean| | | | |
|`PermissionsDocumentWorkspaceCmtyAccess`|Permission to access Intelligent Document Workspace for community users|boolean| | | | |
|`PermissionsDocumentWorkspaceUserAccess`|Permission to access Intelligent Document Workspace|boolean| | | | |
|`PermissionsDownloadMaliciousFiles`|Download Malicious Files|boolean| | | | |
|`PermissionsDownloadPackageVersionZips`|Download Package Version Zip Files|boolean| | | | |
|`PermissionsDynamicAssessmentAccess`|Access Dynamic Assessments|boolean| | | | |
|`PermissionsDynamicAssessmentCmtyAccess`|Access Dynamic Assessments for Community Users|boolean| | | | |
|`PermissionsDynamicAssessmentMigrationAccess`|Migrate Dynamic Assessments Data|boolean| | | | |
|`PermissionsDynamicCommonOrchestratorUser`|Dynamic Common Orchestrator User|boolean| | | | |
|`PermissionsEGPTSalesSummariesUser`|Einstein Sales Summaries User|boolean| | | | |
|`PermissionsEGPTServiceEmailUser`|Use Einstein Service Email Assistant|boolean| | | | |
|`PermissionsEMIAdmin`|Marketing Intelligence Admin permissions|boolean| | | | |
|`PermissionsEMIMarketingDataSpecialist`|Marketing Intelligence Marketing Data Specialist permissions|boolean| | | | |
|`PermissionsEMIMarketingManager`|Marketing Intelligence Marketing Manager permissions|boolean| | | | |
|`PermissionsEditASEFields`|Update One Sync Engine Data|boolean| | | | |
|`PermissionsEditAccountScoreFields`|View Account Scores|boolean| | | | |
|`PermissionsEditActivatedOrders`|Edit Activated Orders|boolean| | | | |
|`PermissionsEditBillingInfo`|Manage Billing|boolean| | | | |
|`PermissionsEditBrandTemplates`|Manage Letterheads|boolean| | | | |
|`PermissionsEditCalculationStatusOnQuoteOrder`|Edit Calculation Status on Quote and Order|boolean| | | | |
|`PermissionsEditCaseComments`|Edit Case Comments|boolean| | | | |
|`PermissionsEditDeliveryInformation`|Edit Delivery Information|boolean| | | | |
|`PermissionsEditEvent`|Edit Events|boolean| | | | |
|`PermissionsEditHtmlTemplates`|Edit HTML Templates|boolean| | | | |
|`PermissionsEditIQFields`|Update Activity Metrics Data|boolean| | | | |
|`PermissionsEditKnowledge`|Manage Articles|boolean| | | | |
|`PermissionsEditManagedOrderSummaries`|Edit Managed Order Summaries|boolean| | | | |
|`PermissionsEditMyDashboards`|Edit My Dashboards|boolean| | | | |
|`PermissionsEditMyReports`|Edit My Reports|boolean| | | | |
|`PermissionsEditOppLineItemUnitPrice`|Edit Opportunity Product Sales Price|boolean| | | | |
|`PermissionsEditOrderManagementBillingType`|Edit the OrderManagementBillingType field in the SalesChannel object.|boolean| | | | |
|`PermissionsEditOrigWkstResult`|Edit Origination Worksheet Results|boolean| | | | |
|`PermissionsEditPublicDocuments`|Manage Public Documents|boolean| | | | |
|`PermissionsEditPublicFilters`|Manage Public List Views|boolean| | | | |
|`PermissionsEditPublicTemplates`|Manage Public Classic Email Templates|boolean| | | | |
|`PermissionsEditReadonlyFields`|Edit Read Only Fields|boolean| | | | |
|`PermissionsEditRepricing`|Edit Repricing Information|boolean| | | | |
|`PermissionsEditTask`|Edit Tasks|boolean| | | | |
|`PermissionsEditTopics`|Edit Topics|boolean| | | | |
|`PermissionsEditTranslation`|Article Translation - Edit|boolean| | | | |
|`PermissionsEditUnmanagedOrderSummaries`|Edit Unmanaged Order Summaries|boolean| | | | |
|`PermissionsEinsteinAgentPlatformBuilder`|Manage AI Agents|boolean| | | | |
|`PermissionsEinsteinCopilotBuilder`|Manage Agentforce Default Agent|boolean| | | | |
|`PermissionsEinsteinCopilotUser`|Use Agentforce Default Agent|boolean| | | | |
|`PermissionsEinsteinDecidePath`|Einstein Decide Path|boolean| | | | |
|`PermissionsEinsteinGPTSalesEmailsUser`|Use Einstein Sales Emails|boolean| | | | |
|`PermissionsEinsteinMCDesignerUser`|Access Marketing Cloud Campaign Designer|boolean| | | | |
|`PermissionsEinsteinReplyManager`|Manage Replies for Einstein Reply Recommendations|boolean| | | | |
|`PermissionsEinsteinSalesCoachAgent`|Agentforce Sales Coach|boolean| | | | |
|`PermissionsEinsteinSalesRepFdbkUser`|Use Einstein Coach|boolean| | | | |
|`PermissionsEinsteinSdrAAPerm`|Enables users to assign EinsteinSdr Automated Action rule.|boolean| | | | |
|`PermissionsEinsteinSdrAccessPerm`|Use Agentforce SDR Agent App|boolean| | | | |
|`PermissionsEinsteinSdrConfigPerm`|Configure Agentforce SDR Agent App|boolean| | | | |
|`PermissionsEinsteinSdrWorkerPerm`|Engage Prospects as an Agentforce Sales Development Agent|boolean| | | | |
|`PermissionsEmailAdministration`|Email Administration|boolean| | | | |
|`PermissionsEmailMass`|Mass Email|boolean| | | | |
|`PermissionsEmailSingle`|Send Email|boolean| | | | |
|`PermissionsEmailTemplateManagement`|Manage Email Templates|boolean| | | | |
|`PermissionsEmbeddedMessagingAgent`|Enhanced Chat Rep|boolean| | | | |
|`PermissionsEmployee2Access`|Access Employee2|boolean| | | | |
|`PermissionsEmployeeAccess`|Access Employee|boolean| | | | |
|`PermissionsEmployeeExperience`|Access Employee Experience|boolean| | | | |
|`PermissionsEnableBCTransactionPolling`|Enable blockchain transaction polling API|boolean| | | | |
|`PermissionsEnableCommunityAppLauncher`|Show App Launcher in Experience Cloud Sites|boolean| | | | |
|`PermissionsEnableConfigurationLogAccess`|Read and write configuration logs|boolean| | | | |
|`PermissionsEnableIPFSUpload`|Allow blockchain data upload|boolean| | | | |
|`PermissionsEnableNotifications`|Send Outbound Messages|boolean| | | | |
|`PermissionsEnablementAdmin`|Design and Deliver Enablement Programs|boolean| | | | |
|`PermissionsEnablementUser`|Take Enablement Programs|boolean| | | | |
|`PermissionsEngagementConfigUser`|Engagement Config User|boolean| | | | |
|`PermissionsEnhancedSalesMobileExp`|Salesforce Mobile App: Native Seller Experience|boolean| | | | |
|`PermissionsEnteredJourneyBuilder`|Journey Builder Contact Entered|boolean| | | | |
|`PermissionsEntityAccessHealthCloudCommunity`|Additional Objects for Health Cloud Features in Experience Cloud|boolean| | | | |
|`PermissionsEvidenceManagementAccess`|Provides access to the Evidence Management feature and objects.|boolean| | | | |
|`PermissionsExecuteContentAgentWorkflows`|Execute Content Agent Workflows|boolean| | | | |
|`PermissionsExecutePromptTemplates`|Execute Prompt Templates|boolean| | | | |
|`PermissionsExitedJourneyBuilder`|Journey Builder Contact Exited|boolean| | | | |
|`PermissionsExplainabilityCmtyAccess`|Provides site users with access to Decision Explainers features and APIs.|boolean| | | | |
|`PermissionsExplainabilityUserAccess`|Provides internal Org users with access to Decision Explainer features and APIs.|boolean| | | | |
|`PermissionsExportReport`|Export Reports|boolean| | | | |
|`PermissionsExternalClientAppAdmin`|View all External Client Apps, view their settings, and edit their policies|boolean| | | | |
|`PermissionsExternalClientAppDeveloper`|Create, edit, and delete External Client Apps|boolean| | | | |
|`PermissionsExternalClientAppViewer`|View all External Client Apps|boolean| | | | |
|`PermissionsFHIRCmtyAccess`|Use objects in the Clinical data model via Experience Cloud sites|boolean| | | | |
|`PermissionsFSCAlertFrameworkUserAccess`|Access Record Alerts|boolean| | | | |
|`PermissionsFSCArcGraphCommunityUser`|Access Actionable Relationship Center for partner users|boolean| | | | |
|`PermissionsFSCB2BUserAccess`|Grants access to B2B features|boolean| | | | |
|`PermissionsFSCInsClaimMgmtPlatformUser`|Insurance Claim Management Platform User|boolean| | | | |
|`PermissionsFSCInsPolicyAdminPlatformUser`|Insurance Policy Administration Platform User|boolean| | | | |
|`PermissionsFSCInsuranceCmpCmtyAccess`|Access Insurance Lightning Components|boolean| | | | |
|`PermissionsFSCInsuranceCmpLexOnlyAccess`|Access Insurance Lightning Components|boolean| | | | |
|`PermissionsFSCInsurancePlatformUser`|Access Insurance Objects|boolean| | | | |
|`PermissionsFSCIntegrationUser`|Manage Financial Services Standard Objects via Integration User|boolean| | | | |
|`PermissionsFSCReferralAdminPerm`|Administer FSC Referral Settings|boolean| | | | |
|`PermissionsFSCReferralUserPerm`|Manage FSC Referral|boolean| | | | |
|`PermissionsFeedPinning`|Pin Posts in Feeds|boolean| | | | |
|`PermissionsFetchTenantSchemaChanges`|Fetch schema changes for a given tenant.|boolean| | | | |
|`PermissionsFieldServiceAccess`|Field Service Standard|boolean| | | | |
|`PermissionsFieldServiceCopilotActions`|Access Agent Topics and Actions for Field Service|boolean| | | | |
|`PermissionsFieldServiceDispatcher`|Field Service Dispatcher|boolean| | | | |
|`PermissionsFieldServiceLastMile`|Field Service Appointment Assistant|boolean| | | | |
|`PermissionsFieldServiceMobileApp`|Field Service Mobile|boolean| | | | |
|`PermissionsFieldServiceScheduling`|Field Service Scheduling|boolean| | | | |
|`PermissionsFieldServiceVoiceToForm`|Access Field Service Data Capture Voice to Form|boolean| | | | |
|`PermissionsFieldServiceVoiceToRecordEdit`|Access Field Service Voice to Record Edit|boolean| | | | |
|`PermissionsFinancialServices2UserAccess`|Access Actionable Relationship Center|boolean| | | | |
|`PermissionsFindPastCollaborators`|Allow access to Find Past Collaborators in Einstein Copilot.|boolean| | | | |
|`PermissionsFlowUFLRequired`|Require Flow User Feature License|boolean| | | | |
|`PermissionsForceTwoFactor`|Multi-Factor Authentication for User Interface Logins|boolean| | | | |
|`PermissionsForecastingAgentUser`|Guide Forecasting with AI Agents|boolean| | | | |
|`PermissionsForwardToBotOrAgent`|Forward to Bot or Agent|boolean| | | | |
|`PermissionsFreezeUsers`|Freeze Users|boolean| | | | |
|`PermissionsFscPlansAndGoalsUser`|Plans and Goals User|boolean| | | | |
|`PermissionsGenEmailResponseUser`|View, Edit, and Post Service Emails|boolean| | | | |
|`PermissionsGenReplyRecommendationUser`|View, Edit, and Post Service Replies|boolean| | | | |
|`PermissionsGetConversationTranscripts`|Get Conversation Transcripts|boolean| | | | |
|`PermissionsGetProductPricing`|Allow access to Get Product Pricing in Einstein Copilot|boolean| | | | |
|`PermissionsGetRecordDetailsUserAccess`|Get Record Details|boolean| | | | |
|`PermissionsGetSmartDataDiscovery`|View Einstein Discovery Recommendations|boolean| | | | |
|`PermissionsGetSmartDataDiscoveryExternal`|View Einstein Discovery Recommendations Via Connect API|boolean| | | | |
|`PermissionsGiveRecognitionBadge`|Give Recognition Badges in Experience Builder Sites|boolean| | | | |
|`PermissionsGovernNetworks`|Manage Experiences|boolean| | | | |
|`PermissionsGrantOutboundBundling`|Grant Outbound Bundling|boolean| | | | |
|`PermissionsGroupMembershipCmtyUsr`|Group Membership Experience Cloud User|boolean| | | | |
|`PermissionsGroupMembershipPsl`|Group Membership|boolean| | | | |
|`PermissionsHCMedTherapyMgmtUser`|Manage your Medication Therapy Reviews with Medication Management.|boolean| | | | |
|`PermissionsHasUnlimitedErbScoringRequests`|User Has Unlimited Erb Model Scoring|boolean| | | | |
|`PermissionsHasUnlimitedNBAExecutions`|User Has Unlimited Next Best Action Strategy Executions|boolean| | | | |
|`PermissionsHcAdvancedTherapyUser`|Manage Advanced Therapy Orchestration features|boolean| | | | |
|`PermissionsHcMedReconciliationUser`|Perform Medication Reconciliation with Medication Management.|boolean| | | | |
|`PermissionsHcPnmSiteUser`|Use objects in the Provider Network Management data model via Experience Cloud sites|boolean| | | | |
|`PermissionsHeadlessCMSAccess`|Enable Salesforce CMS Integration|boolean| | | | |
|`PermissionsHeadlessConfiguratorUser`|Product Configurator API User|boolean| | | | |
|`PermissionsHeadlessPublishNudges`|Headless Publish Nudges User|boolean| | | | |
|`PermissionsHealthAgent`|Health Assistive Agent|boolean| | | | |
|`PermissionsHealthCloudCmtyAccess`|Provides access to Health Cloud data for Community users.|boolean| | | | |
|`PermissionsHealthCloudPnmReadAccess`|Use Health Cloud Provider Network Management Objects|boolean| | | | |
|`PermissionsHealthCloudStarter`|Health Cloud Starter|boolean| | | | |
|`PermissionsHealthCloudUtilizationMgmtUser`|Manage Health Cloud Utilization Management|boolean| | | | |
|`PermissionsHideReadByList`|Hide the Seen By List|boolean| | | | |
|`PermissionsHighVelocitySalesUser`|Sales Engagement User|boolean| | | | |
|`PermissionsHydratePromptTemplateIA`|Hydrate Prompt Template IA|boolean| | | | |
|`PermissionsIcmCmtyAccess`|Enables the use of objects in the Integrated Care Management data model by Experience cloud site users.|boolean| | | | |
|`PermissionsIdentityConnect`|Use Identity Connect|boolean| | | | |
|`PermissionsIdentityEnabled`|Use Identity Features|boolean| | | | |
|`PermissionsIdentityVerificationUserAccess`|Permission to access Identity Verification|boolean| | | | |
|`PermissionsImportCustomObjects`|Import Custom Objects|boolean| | | | |
|`PermissionsImportLeads`|Import Leads|boolean| | | | |
|`PermissionsImportPersonal`|Import Personal Contacts|boolean| | | | |
|`PermissionsInboundLeadGenAgentConfigurePerm`|Set Up Inbound Lead Generation|boolean| | | | |
|`PermissionsInboundLeadGenAgentPerm`|Inbound Lead Generation Autonomous User|boolean| | | | |
|`PermissionsInboundMigrationToolsUser`|Deploy Change Sets|boolean| | | | |
|`PermissionsIndustriesCausalAnalysisAdmin`|Industries Causal Analysis Admin|boolean| | | | |
|`PermissionsIndustriesCausalAnalysisUser`|Industries Causal Analysis User|boolean| | | | |
|`PermissionsIndustriesEpcNextPilot`|Industries Epc Next Pilot|boolean| | | | |
|`PermissionsIndustryMilestonePlatformUser`|Access Life Events or Business Milestones Component|boolean| | | | |
|`PermissionsInsightsAppAdmin`|Manage CRM Analytics|boolean| | | | |
|`PermissionsInsightsAppDashboardEditor`|Create and Edit CRM Analytics Dashboards|boolean| | | | |
|`PermissionsInsightsAppEltEditor`|Edit CRM Analytics Dataflows|boolean| | | | |
|`PermissionsInsightsAppUploadUser`|Upload External Data to CRM Analytics|boolean| | | | |
|`PermissionsInsightsAppUser`|Use CRM Analytics|boolean| | | | |
|`PermissionsInsightsCreateApplication`|Create CRM Analytics Apps|boolean| | | | |
|`PermissionsInsightsIntelAppUser`|Use Intelligent Apps|boolean| | | | |
|`PermissionsInstallPackaging`|Download AppExchange Packages|boolean| | | | |
|`PermissionsInsuranceBrokerageCommissionMgmtUser`|Insurance Brokerage Commission Management User|boolean| | | | |
|`PermissionsInsuranceBrokerageFoundationUser`|Insurance Brokerage Foundation User|boolean| | | | |
|`PermissionsInsuranceBrokeragePolicyMgmtUser`|Insurance Brokerage Policy Management User|boolean| | | | |
|`PermissionsInsuranceBrokerageUser`|Insurance Brokerage User|boolean| | | | |
|`PermissionsInsuranceGroupBenefitsUser`|Insurance Group Benefits User|boolean| | | | |
|`PermissionsIntegrationIntelligenceUser`|Integration Intelligence User|boolean| | | | |
|`PermissionsIntelligentDocumentProcessing`|Use generic Intelligent Document Processing|boolean| | | | |
|`PermissionsInteractionCalcAdminPerm`|Grant administrators access to Industries Interaction Calculation features.|boolean| | | | |
|`PermissionsInteractionCalcUserPerm`|Grant users access to Industries Interaction Calculation features.|boolean| | | | |
|`PermissionsInteractionCommunityUser`|Access Interaction features on Experience cloud|boolean| | | | |
|`PermissionsInteractionExplorerViewer`|Gives users permission to view Agentforce Optimization.|boolean| | | | |
|`PermissionsInteractionObjStateDefUserPerm`|Grant users access to Industries Interaction Object State Definition features.|boolean| | | | |
|`PermissionsInteractionSummaryCompUser`|Interaction Summary Component User|boolean| | | | |
|`PermissionsInteractionSummaryUser`|Interaction Summary User|boolean| | | | |
|`PermissionsInterestTaggingUserAccess`|Access Interest Tags for Financial Services Cloud.|boolean| | | | |
|`PermissionsInvestigativeCaseMgmntAccess`|Allows internal org users to access Investigative Case Management objects and features.|boolean| | | | |
|`PermissionsInviteBuyerToReorderPortal`|Invite Buyer to Reorder Portal|boolean| | | | |
|`PermissionsInvoiceOrErrorRecoveryAPI`|Invoice or Recovery API|boolean| | | | |
|`PermissionsInvoicePreview`|Preview Invoices|boolean| | | | |
|`PermissionsInvoiceSchedulerUser`|Invoice Scheduler User|boolean| | | | |
|`PermissionsIsContactCenterAdmin`|Salesforce Voice Contact Center Admin|boolean| | | | |
|`PermissionsIsContactCenterAdminBYOT`|Salesforce Voice Contact Center Admin (Partner Telephony)|boolean| | | | |
|`PermissionsIsContactCenterAgent`|Salesforce Voice Contact Center Rep|boolean| | | | |
|`PermissionsIsContactCenterAgentBYOT`|Salesforce Voice Contact Center Rep (Partner Telephony)|boolean| | | | |
|`PermissionsIsContactCenterSupervisor`|Salesforce Voice Contact Center Supervisor|boolean| | | | |
|`PermissionsIsSsoEnabled`|Is Single Sign-On Enabled|boolean| | | | |
|`PermissionsIsotopeAccess`|Salesforce Anywhere on Mobile|boolean| | | | |
|`PermissionsIsotopeCToCUser`|Salesforce Anywhere Integration Access|boolean| | | | |
|`PermissionsIsotopeLEX`|Salesforce Anywhere in Lightning Experience|boolean| | | | |
|`PermissionsKycPlatformUser`|Identity Verification and Screening User|boolean| | | | |
|`PermissionsLMEndMessagingSessionUserPerm`|End Messaging Session|boolean| | | | |
|`PermissionsLMOutboundMessagingUserPerm`|Agent Initiated Outbound Messaging|boolean| | | | |
|`PermissionsLPICommunityAccess`|Grant community users access to LPI features.|boolean| | | | |
|`PermissionsLeadInspectorUser`|Access Lead Intelligence View in Partner Sites|boolean| | | | |
|`PermissionsLeadScoreResultPublisher`|Publish Einstein Lead Scoring results|boolean| | | | |
|`PermissionsLeadScoreUser`|Use Einstein Lead Scoring|boolean| | | | |
|`PermissionsLightningConsoleAllowedForUser`|Lightning Console User|boolean| | | | |
|`PermissionsLightningExperienceUser`|Lightning Experience User|boolean| | | | |
|`PermissionsLightningOnFSMobile`|Lightning SDK for Field Service Mobile|boolean| | | | |
|`PermissionsLightningSchedulerUserAccess`|Let a user be included in appointments in Salesforce Scheduler.|boolean| | | | |
|`PermissionsListEmailSend`|Allow sending of List Emails|boolean| | | | |
|`PermissionsLiveMessageAgent`|Messaging Agent|boolean| | | | |
|`PermissionsLobbyManagementUserAccess`|Let greeters access the Lobby Management tab.|boolean| | | | |
|`PermissionsLtngPromoReserved01UserPerm`|Remain in Salesforce Classic|boolean| | | | |
|`PermissionsMCGSetupUserPerm`|Access to Marketing Cloud Growth Setup|boolean| | | | |
|`PermissionsMCPMetadataApi`|MCPMetadataApi|boolean| | | | |
|`PermissionsMakePayments`|Make Payments|boolean| | | | |
|`PermissionsManageAccessPolicies`|Manage Access Policies|boolean| | | | |
|`PermissionsManageAdvancedConfigurator`|Manage Configurator with Constraint Rules Engine|boolean| | | | |
|`PermissionsManageAgentforceServiceAgent`|Manage Agentforce Service Agents|boolean| | | | |
|`PermissionsManageAllContentAgentWorkspaces`|Manage All Content Agent Workspaces|boolean| | | | |
|`PermissionsManageAnalyticSnapshots`|Manage Reporting Snapshots|boolean| | | | |
|`PermissionsManageApiNamedQueries`|Allows users to create, read, update and delete Named Query records|boolean| | | | |
|`PermissionsManageAppraisalsAndValuations`|Manage Appraisals and Valuations|boolean| | | | |
|`PermissionsManageAssets`|Manage Assets|boolean| | | | |
|`PermissionsManageAuthProviders`|Manage Auth. Providers|boolean| | | | |
|`PermissionsManageB2bReferrals`|B2B Referral Management App|boolean| | | | |
|`PermissionsManageBrandKitCloning`|Clone and share brand kit content.|boolean| | | | |
|`PermissionsManageBrandKits`|Grants user access to view/create/update brand kits|boolean| | | | |
|`PermissionsManageBriefs`|Manage Briefs|boolean| | | | |
|`PermissionsManageBusinessHourHolidays`|Manage Business Hours Holidays|boolean| | | | |
|`PermissionsManageBusinessUnit`|View/Create/Update(Restricted) Business Unit|boolean| | | | |
|`PermissionsManageC2CHighVolumePriming`|Manage Cross-Cloud High-Volume Priming|boolean| | | | |
|`PermissionsManageC360AConnections`|Connect Org to Data 360|boolean| | | | |
|`PermissionsManageCMS`|Create CMS Workspaces and Channels|boolean| | | | |
|`PermissionsManageCallCenters`|Manage Call Centers|boolean| | | | |
|`PermissionsManageCampaigns`|Manage Campaigns|boolean| | | | |
|`PermissionsManageCases`|Manage Cases|boolean| | | | |
|`PermissionsManageCategories`|Manage Categories|boolean| | | | |
|`PermissionsManageCdpMlModels`|Allow users to manage models in Einstein Studio|boolean| | | | |
|`PermissionsManageCertificates`|Manage Certificates|boolean| | | | |
|`PermissionsManageCertificatesExpiration`|Receive Certificate Expiration Notifications|boolean| | | | |
|`PermissionsManageChannelMarketingEligibility`|Manage Channel Marketing Eligibility|boolean| | | | |
|`PermissionsManageChatterMessages`|Manage Chatter Messages and Direct Messages|boolean| | | | |
|`PermissionsManageClinicalDataModel`|Provides access to Clinical Data Model entities for LifeSciences Users|boolean| | | | |
|`PermissionsManageClinicalDecisionSupt`|Manage Clinical Decision Support|boolean| | | | |
|`PermissionsManageClinicalTrials`|Design and run clinical trials.|boolean| | | | |
|`PermissionsManageConsumptionTags`|Manage Consumption Tags|boolean| | | | |
|`PermissionsManageContentAgentSettings`|Manage Content Agent Settings|boolean| | | | |
|`PermissionsManageContentAgentWorkflows`|Manage Content Agent Workflows|boolean| | | | |
|`PermissionsManageContentAgentWorkspace`|Manage Content Agent Workspace|boolean| | | | |
|`PermissionsManageContentLinks`|Manage Content Links|boolean| | | | |
|`PermissionsManageContentPermissions`|Manage Content Permissions|boolean| | | | |
|`PermissionsManageContentProperties`|Manage Content Properties|boolean| | | | |
|`PermissionsManageContentTaxonomy`|Manage Content Taxonomy|boolean| | | | |
|`PermissionsManageContentTypes`|Manage record types and layouts for Files|boolean| | | | |
|`PermissionsManageConvMiningReports`|View and generate Einstein Conversation Mining reports|boolean| | | | |
|`PermissionsManageCoreGovernance`|Manage Core Governance|boolean| | | | |
|`PermissionsManageCssUsers`|Manage Customer Users|boolean| | | | |
|`PermissionsManageCustomDomains`|Manage Custom Domains|boolean| | | | |
|`PermissionsManageCustomPermissions`|Manage Custom Permissions|boolean| | | | |
|`PermissionsManageCustomReportTypes`|Manage Custom Report Types|boolean| | | | |
|`PermissionsManageCustomerDataOptOut`|Manage Opt Out for Customer Data Access|boolean| | | | |
|`PermissionsManageCustomerExperienceAnalytics`|Manage Customer Experience Analytics|boolean| | | | |
|`PermissionsManageDashbdsInPubFolders`|Manage Dashboards in Public Folders|boolean| | | | |
|`PermissionsManageDataAnalyticsGroups`|Manage Data Analytics Groups|boolean| | | | |
|`PermissionsManageDataCategories`|Manage Data Categories|boolean| | | | |
|`PermissionsManageDataCloudSegmentsGPM`|Lets users select a Data Cloud segment as the target audience for promotions created using Global Promotions Management.|boolean| | | | |
|`PermissionsManageDataIntegrations`|Manage Data Integrations|boolean| | | | |
|`PermissionsManageDataProcessingEngine`|Allow users to access the features of Data Processing Engine to transform data that’s available in your Salesforce org.|boolean| | | | |
|`PermissionsManageDataspaceScope`|Manage Dataspace Scope|boolean| | | | |
|`PermissionsManageDevSandboxes`|Manage Dev Sandboxes|boolean| | | | |
|`PermissionsManageDynamicDashboards`|Manage Dynamic Dashboards|boolean| | | | |
|`PermissionsManageEinsteinSalesCoach`|Configure Agentforce Sales Coach|boolean| | | | |
|`PermissionsManageEmailClientConfig`|Manage Email Client Configurations|boolean| | | | |
|`PermissionsManageEmailMessagingSetup`|Manage Email Messaging Setup|boolean| | | | |
|`PermissionsManageEncryptionKeys`|Manage Encryption Keys|boolean| | | | |
|`PermissionsManageEntitlements`|Manage Entitlements|boolean| | | | |
|`PermissionsManageExchangeConfig`|Manage Lightning Sync|boolean| | | | |
|`PermissionsManageExternalConnections`|Allow user to modify Private Connections|boolean| | | | |
|`PermissionsManageFhirSubscription`|Manage Fhir Subscription|boolean| | | | |
|`PermissionsManageFilesAndAttachments`|Manage Policies' Files And Attachments|boolean| | | | |
|`PermissionsManageForecastingCustomData`|Manage Forecasts Custom Data|boolean| | | | |
|`PermissionsManageGlobalPrivacyCenterVO`|Manage Cross Cloud Privacy Center|boolean| | | | |
|`PermissionsManageGoodsReceivedNotes`|Allows the user to view and modify Goods Received Note records and related settings.|boolean| | | | |
|`PermissionsManageHcProviderNtwkMgmt`|Manage Health Cloud Provider Network Management|boolean| | | | |
|`PermissionsManageHcProviderRelMgmt`|Manage Health Cloud Provider Relationship Management|boolean| | | | |
|`PermissionsManageHealthAssessments`|Manage Health Assessments|boolean| | | | |
|`PermissionsManageHealthCheck`|Manage Health Check|boolean| | | | |
|`PermissionsManageHealthCloud`|Manage Health Cloud|boolean| | | | |
|`PermissionsManageHealthCloudFinancialData`|Manage Health Cloud Financial Data|boolean| | | | |
|`PermissionsManageHerokuAppLink`|Manage Heroku AppLink|boolean| | | | |
|`PermissionsManageHubConnections`|Connect Org to Customer 360 Data Manager|boolean| | | | |
|`PermissionsManageIdentityProvider`|Manage Identity Provider|boolean| | | | |
|`PermissionsManageIdentityVerification`|Manage Identity Verification|boolean| | | | |
|`PermissionsManageInAppGuidanceForSites`|Design and Deliver In-App Guidance for Partners|boolean| | | | |
|`PermissionsManageIndustriesVisit`|Manage Industries Visit|boolean| | | | |
|`PermissionsManageIntegrationConnections`|Manage Integration Connections|boolean| | | | |
|`PermissionsManageIntegrationPortals`|Manage Integration Portals|boolean| | | | |
|`PermissionsManageIntelligenceApp`|Manage Commerce Intelligence App|boolean| | | | |
|`PermissionsManageInteraction`|Manage Flow|boolean| | | | |
|`PermissionsManageInternalUsers`|Manage Internal Users|boolean| | | | |
|`PermissionsManageInventoryAllocation`|Manage Inventory Allocation|boolean| | | | |
|`PermissionsManageInventoryAllocationInExprcCloud`|Manage Inventory Allocation in Experience Cloud|boolean| | | | |
|`PermissionsManageInventoryCount`|Manage Inventory Count|boolean| | | | |
|`PermissionsManageInventoryReplenishment`|Manage Inventory Replenishment|boolean| | | | |
|`PermissionsManageIpAddresses`|Manage IP Addresses|boolean| | | | |
|`PermissionsManageJourneys`|Manage Journeys|boolean| | | | |
|`PermissionsManageKnowledge`|Manage Salesforce Knowledge|boolean| | | | |
|`PermissionsManageKnowledgeImportExport`|Manage Knowledge Article Import/Export|boolean| | | | |
|`PermissionsManageLeads`|Manage Leads|boolean| | | | |
|`PermissionsManageLiteLoyaltyProgram`|Create, manage, and run a lite loyalty program.|boolean| | | | |
|`PermissionsManageLoginAccessPolicies`|Manage Login Access Policies|boolean| | | | |
|`PermissionsManageLoginFlows`|Manage Login Flows|boolean| | | | |
|`PermissionsManageLoyalty`|Allow users to access the features of Loyalty that’s available in your Salesforce org.|boolean| | | | |
|`PermissionsManageLoyaltyAnalytics`|Manage Loyalty Analytics|boolean| | | | |
|`PermissionsManageLoyaltyPrograms`|Lets users design loyalty programs.|boolean| | | | |
|`PermissionsManageLoyaltyPromotionsGPM`|Lets users create and run promotions for a loyalty program using capabilities of Global Promotion Management.|boolean| | | | |
|`PermissionsManageMCEEmails`|Manage Marketing Cloud Engagement Emails|boolean| | | | |
|`PermissionsManageMaliciousFiles`|Manage Malicious Files|boolean| | | | |
|`PermissionsManageMarketingObjects`|Gives users create, edit, and delete access on Marketing Objects in setup.|boolean| | | | |
|`PermissionsManageMobile`|Manage Mobile Configurations|boolean| | | | |
|`PermissionsManageMobileAppSecurity`|Manage Enhanced Mobile App Security|boolean| | | | |
|`PermissionsManageMyExternalUsers`|Manage External Users (Limited)|boolean| | | | |
|`PermissionsManageMySavedPaymentMethods`|Manage My Saved Payment Methods|boolean| | | | |
|`PermissionsManageNamedCredentials`|Allows users to modify Named Credentials and External Credentials|boolean| | | | |
|`PermissionsManageNetworks`|Create and Set Up Experiences|boolean| | | | |
|`PermissionsManageOCIRecords`|Manage Omnichannel Inventory Records|boolean| | | | |
|`PermissionsManageOauthScopes`|Manage OAuth Custom Scopes|boolean| | | | |
|`PermissionsManageOrchInstsAndWorkItems`|Manage Orchestration Runs and Work Items|boolean| | | | |
|`PermissionsManageOrchestrationRuns`|Manage Orchestration Runs|boolean| | | | |
|`PermissionsManageOutcomeManagement`|Manage Outcomes|boolean| | | | |
|`PermissionsManagePackageLicenses`|Manage Package Licenses|boolean| | | | |
|`PermissionsManagePartners`|Manage External Users|boolean| | | | |
|`PermissionsManagePasswordPolicies`|Manage Password Policies|boolean| | | | |
|`PermissionsManagePatientProgramOutcomes`|Manage Patient Program Outcomes|boolean| | | | |
|`PermissionsManagePaymentLinks`|Manage Payment Links|boolean| | | | |
|`PermissionsManagePharmacyBenefitsVerf`|Gives users access to verify and reverify pharmacy benefits.|boolean| | | | |
|`PermissionsManagePreferenceCenter`|Manage Preference Manager|boolean| | | | |
|`PermissionsManageProductCatalog`|Manage Product Catalog|boolean| | | | |
|`PermissionsManageProductDetailsApiCache`|Product Catalog Management Cache Access|boolean| | | | |
|`PermissionsManageProductDiscovery`|Manage Product Discovery|boolean| | | | |
|`PermissionsManageProductIndexAndSearch`|Create and delete indexes for Product Catalog Management, and configure product browsing options.|boolean| | | | |
|`PermissionsManageProfilesPermissionsets`|Manage Profiles and Permission Sets|boolean| | | | |
|`PermissionsManageProgramManagement`|Advanced Program Management|boolean| | | | |
|`PermissionsManageProgramsBenefitsCases`|Manage Programs and Cases|boolean| | | | |
|`PermissionsManagePromotionDistributionGPM`|Lets users design emails and select the Marketing Cloud business unit for promotions created using Global Promotions Management.|boolean| | | | |
|`PermissionsManagePromotionWithGPM`|Lets users create and run promotions using the capabilities of Global Promotions Management.|boolean| | | | |
|`PermissionsManagePromptTemplates`|Manage Prompt Templates|boolean| | | | |
|`PermissionsManagePropositions`|Manage Next Best Action Recommendations|boolean| | | | |
|`PermissionsManageProviderSearch`|Manage Provider Search|boolean| | | | |
|`PermissionsManagePurchaseOrders`|Allows the user to view and modify Purchase Order Management settings, including org preferences and custom logic, in Setup.|boolean| | | | |
|`PermissionsManagePushMessagingSetup`|Manage UMA Mobile App Setup|boolean| | | | |
|`PermissionsManagePvtRptsAndDashbds`|Manage All Private Reports and Dashboards|boolean| | | | |
|`PermissionsManageQuickAttributes`|Manage Quick Attributes|boolean| | | | |
|`PermissionsManageQuotas`|Manage Quotas|boolean| | | | |
|`PermissionsManageRecommendationStrategies`|Manage Next Best Action Strategies|boolean| | | | |
|`PermissionsManageRecruitingHiring`|Manage Recruiting and Hiring|boolean| | | | |
|`PermissionsManageReferralRecords`|Manage Referral Record|boolean| | | | |
|`PermissionsManageReleaseUpdates`|Manage Release Updates|boolean| | | | |
|`PermissionsManageRemoteAccess`|Manage Connected Apps|boolean| | | | |
|`PermissionsManageReportsInPubFolders`|Manage Reports in Public Folders|boolean| | | | |
|`PermissionsManageRoles`|Manage Roles|boolean| | | | |
|`PermissionsManageSALifecycle`|Manage Service Appointment Lifecycle|boolean| | | | |
|`PermissionsManageSMSDomainSetup`|Manage URL Shorteners|boolean| | | | |
|`PermissionsManageSMSMessagingSetup`|Manage SMS Messaging Setup|boolean| | | | |
|`PermissionsManageSandboxes`|Manage Sandboxes|boolean| | | | |
|`PermissionsManageSavedPaymentMethods`|Manage Saved Payment Methods|boolean| | | | |
|`PermissionsManageSearchPromotionRules`|Manage Promoted Search Terms|boolean| | | | |
|`PermissionsManageSessionPermissionSets`|Manage Session Permission Set Activations|boolean| | | | |
|`PermissionsManageSessionSettings`|Manage Session Settings|boolean| | | | |
|`PermissionsManageSharedListViews`|Manage Shared List Views|boolean| | | | |
|`PermissionsManageSharing`|Manage Sharing|boolean| | | | |
|`PermissionsManageSingleSignOn`|Manage Single Sign-On Settings|boolean| | | | |
|`PermissionsManageSiteManagement`|Manage Site Management|boolean| | | | |
|`PermissionsManageSiteProfile`|Manage Site and Investigator Profile|boolean| | | | |
|`PermissionsManageSmartDataDiscovery`|Manage Einstein Discovery|boolean| | | | |
|`PermissionsManageSmartDataDiscoveryModel`|Can Deploy and Manage Einstein Discovery predictions|boolean| | | | |
|`PermissionsManageSocialDeterminant`|Enable access to the Manage Social Determinants Data Model for Life Sciences users in a Salesforce org.|boolean| | | | |
|`PermissionsManageSocialPosting`|Manage Social Posting|boolean| | | | |
|`PermissionsManageSolutions`|Manage Published Solutions|boolean| | | | |
|`PermissionsManageStores`|Manage Stores|boolean| | | | |
|`PermissionsManageSubscriber`|Manage Subscriber|boolean| | | | |
|`PermissionsManageSubscriptions`|Manage CRM Analytics Subscriptions|boolean| | | | |
|`PermissionsManageSurveys`|Manage Surveys|boolean| | | | |
|`PermissionsManageSvcCatalog`|Manage Service Catalog|boolean| | | | |
|`PermissionsManageSynonyms`|Manage Synonyms|boolean| | | | |
|`PermissionsManageTemplatedApp`|Manage CRM Analytics Templated Apps|boolean| | | | |
|`PermissionsManageTrialMgmtRandomization`|Manage Trial Management Randomization|boolean| | | | |
|`PermissionsManageTrustMeasures`|Manage Trust Measures|boolean| | | | |
|`PermissionsManageTrustedUrls`|Manage Trusted URLs|boolean| | | | |
|`PermissionsManageTwoFactor`|Manage MFA in API|boolean| | | | |
|`PermissionsManageUmaCoupons`|Allows users to create, edit, and delete UMA Coupons records.|boolean| | | | |
|`PermissionsManageUnlistedGroups`|Manage Unlisted Groups|boolean| | | | |
|`PermissionsManageUsers`|Manage Users|boolean| | | | |
|`PermissionsManageWarrantyClaims`|Manage Warranty Claims|boolean| | | | |
|`PermissionsManageWhatsAppMessagingSetup`|Manage WhatsApp Messaging Setup|boolean| | | | |
|`PermissionsMarketingActionableListUser`|Manage Actionable Lists for Marketing|boolean| | | | |
|`PermissionsMassInlineEdit`|Mass Edits from Lists|boolean| | | | |
|`PermissionsMcScoringRulesConfig`|Configure Marketing Cloud Scoring Rules|boolean| | | | |
|`PermissionsMedMgmtExperienceCloudUser`|Use objects in the Medication Management data model via Experience Cloud sites|boolean| | | | |
|`PermissionsMeetingEngagementUser`|Agentforce Meeting Concierge User|boolean| | | | |
|`PermissionsMemberSelfServiceAgentAccess`|Member Self Service Agent Access|boolean| | | | |
|`PermissionsMemberSelfServiceProviderDirAccess`|Member Self Service Provider Directory Access|boolean| | | | |
|`PermissionsMergeAndSplitGroups`|Merge and Split Groups|boolean| | | | |
|`PermissionsMergeTopics`|Merge Topics|boolean| | | | |
|`PermissionsMetJourneyBuilderGoal`|Journey Builder Contact Met Goal|boolean| | | | |
|`PermissionsMetadataStudioUser`|Metadata studio User|boolean| | | | |
|`PermissionsMicrobatching`|Use Micro-Batching to Create Records|boolean| | | | |
|`PermissionsMilestoneBillingAccess`|Manage Milestone Billing Plans|boolean| | | | |
|`PermissionsMngApplicationsAndEvaluations`|Manage Applications and Evaluations|boolean| | | | |
|`PermissionsMngBenVerfForAssistiveAgnt`|Gives AI agents access to the objects and fields required to reverify benefits.|boolean| | | | |
|`PermissionsMngFinancialAssistanceProgram`|Access PSP Financial Assistance|boolean| | | | |
|`PermissionsMngWrntySupplierRcvrClaims`|Manage Warranty Supplier Recovery Claims|boolean| | | | |
|`PermissionsMobileAppSecurity`|Enforce Enhanced Mobile App Security|boolean| | | | |
|`PermissionsMobileMessagingAgent`|Message on Mobile|boolean| | | | |
|`PermissionsModerateChatter`|Moderate Chatter|boolean| | | | |
|`PermissionsModerateNetworkFeeds`|Moderate Experience Cloud Site Feeds|boolean| | | | |
|`PermissionsModerateNetworkFiles`|Moderate Files in Experience Cloud Sites|boolean| | | | |
|`PermissionsModerateNetworkMessages`|Moderate Chatter Messages in Experience Cloud Sites|boolean| | | | |
|`PermissionsModerateNetworkUsers`|Moderate Experience Cloud Site Users|boolean| | | | |
|`PermissionsModifyAccessAllowPolicies`|Modify Allow Data Governance Policies|boolean| | | | |
|`PermissionsModifyAccessDenyPolicies`|Modify Deny Data Governance Policies|boolean| | | | |
|`PermissionsModifyAllData`|Modify All Data|boolean| | | | |
|`PermissionsModifyAllDataGovClassif`|Modify All Data Governance Classification Tags|boolean| | | | |
|`PermissionsModifyAllDataGovClsfTax`|Modify All Data Governance Classification Taxonomies|boolean| | | | |
|`PermissionsModifyAllDataGovPolicies`|Modify All Data Governance Policies|boolean| | | | |
|`PermissionsModifyAllDataGovTagAssign`|Modify All Data Governance Tag Assignments|boolean| | | | |
|`PermissionsModifyAllDataGovTagPropagation`|Enable editing the propagation of tags in the Data Governance tab.|boolean| | | | |
|`PermissionsModifyAllDataGovTags`|Modify All Data Governance Tags|boolean| | | | |
|`PermissionsModifyAllDataGovTax`|Modify All Data Governance Tag Taxonomies|boolean| | | | |
|`PermissionsModifyAllMarketingObjectRecords`|Allows user to modify all Marketing Object records.|boolean| | | | |
|`PermissionsModifyAllPolicyCenterPolicies`|Modify All Policy Center Policies|boolean| | | | |
|`PermissionsModifyDataClassification`|Modify Data Classification|boolean| | | | |
|`PermissionsModifyMetadata`|Modify Metadata Through Metadata API Functions|boolean| | | | |
|`PermissionsMonitorLoginHistory`|Monitor Login History|boolean| | | | |
|`PermissionsMortgageUserAccess`|User license to access Mortgage in Financial Services Cloud.|boolean| | | | |
|`PermissionsMultiStepSchedulingUser`|Manage Multi-Step Scheduling features|boolean| | | | |
|`PermissionsMustUseSso`|Must Use Single Sign-On|boolean| | | | |
|`PermissionsMyTrailheadBranding`|Manage Site Settings|boolean| | | | |
|`PermissionsMyTrailheadContentAccess`|View All Content|boolean| | | | |
|`PermissionsMyTrailheadContentCreation`|Create Content|boolean| | | | |
|`PermissionsMyTrailheadCustomSteps`|Manage Trailmix Custom Steps|boolean| | | | |
|`PermissionsMyTrailheadManageCollections`|Manage Content Collections|boolean| | | | |
|`PermissionsMyTrailheadPreviewMode`|Preview Release|boolean| | | | |
|`PermissionsMyTrailheadReleaseMgmt`|Manage Releases|boolean| | | | |
|`PermissionsNativeWebviewScrolling`|Salesforce Mobile App: Native scrolling on webviews|boolean| | | | |
|`PermissionsNewReportBuilder`|Report Builder|boolean| | | | |
|`PermissionsObligationAssignee`|Allows the obligation assignees to manage obligations within a parent object. For example, in the Contract object, monitor tasks and compliance status.|boolean| | | | |
|`PermissionsObligationDEAssignee`|Allows the obligation assignees to manage obligations in a parent object on Digital Experience sites. For example, in the Contract object, monitor tasks and compliance status.|boolean| | | | |
|`PermissionsObligationDEManager`|Allows obligation managers to create and define obligations in a parent object on Digital Experience sites. For example, in the Contract object, extract and define obligations, and assign obligations to an assignee.|boolean| | | | |
|`PermissionsObligationDEUser`|Allows users to only view obligations in a parent object on Digital Experience sites. For example, Contract.|boolean| | | | |
|`PermissionsObligationManager`|Allows obligation managers to create and define obligations in a parent object. For example, in the Contract object, extract and define obligations, and assign obligations to an assignee.|boolean| | | | |
|`PermissionsObligationUser`|Allows users to only view obligations.|boolean| | | | |
|`PermissionsOmniAssistiveActionUser`|Use Service Assistive Actions|boolean| | | | |
|`PermissionsOmniStudioDesigner`|Enables admin/developer to create new OS/DR/VIP instances.|boolean| | | | |
|`PermissionsOmniStudioRuntime`|Enables business users to execute OmniScripts, DRs, Cards, etc, in employee facing apps.|boolean| | | | |
|`PermissionsOmniStudioRuntimeCC`|Enables consumers and partners to execute OmniScripts, DRs, Cards through a Community or off platform.|boolean| | | | |
|`PermissionsOmniSupervisorManageQueue`|Manage Queue Memberships|boolean| | | | |
|`PermissionsOmnichannelInventoryBasic`|Omnichannel Inventory Basic|boolean| | | | |
|`PermissionsOmnichannelInventorySync`|Omnichannel Inventory Sync|boolean| | | | |
|`PermissionsOnbrdDataGrpMDDsgnr`|Edit Onboarding Data Object Group Configuration|boolean| | | | |
|`PermissionsOnbrdDataGrpMDReader`|View Onboarding Data Object Group Configuration|boolean| | | | |
|`PermissionsOpportunityInfluence`|Access to Opportunity Influence|boolean| | | | |
|`PermissionsOpportunityScoreUser`|Use Einstein Opportunity Scoring|boolean| | | | |
|`PermissionsOpportunityScoringDCUser`|Opportunity Scoring|boolean| | | | |
|`PermissionsOptOutGeoLocationTracking`|Exclude Technician from Geolocation Tracking|boolean| | | | |
|`PermissionsOrderSubmitUser`|Submit Transactions and Fulfillment User|boolean| | | | |
|`PermissionsOrderToBSAPIUser`|Access Order to Billing Schedule API|boolean| | | | |
|`PermissionsOrgPerformanceAccess`|Org Performance Access|boolean| | | | |
|`PermissionsOutboundMigrationToolsUser`|Create and Upload Change Sets|boolean| | | | |
|`PermissionsOverrideForecasts`|Override Forecasts|boolean| | | | |
|`PermissionsPRMChannelMgmtConsoleUser`|View Channel Management Console|boolean| | | | |
|`PermissionsPackaging2`|Create and Update Second-Generation Packages|boolean| | | | |
|`PermissionsPackaging2Delete`|Delete Second-Generation Packages|boolean| | | | |
|`PermissionsPackaging2PromoteVersion`|Promote a package version to released|boolean| | | | |
|`PermissionsParticipateClinicalTrials`|Let external users view and enroll in research studies.|boolean| | | | |
|`PermissionsPartnerEACUser`|Partner EAC User|boolean| | | | |
|`PermissionsPasswordNeverExpires`|Password Never Expires|boolean| | | | |
|`PermissionsPaymentSchedulerUser`|Payments Scheduler User|boolean| | | | |
|`PermissionsPaymentsAPIUser`|Payments API User|boolean| | | | |
|`PermissionsPerformanceAnalysisAccess`|Performance Analysis Access|boolean| | | | |
|`PermissionsPersonalizationDecisioningUser`|Provides users access to the Personalization Decisions invocable action.|boolean| | | | |
|`PermissionsPersonalizationIntelUser`|Personalization Intelligence User|boolean| | | | |
|`PermissionsPersonalizationPlatform`|Access Personalization Platform|boolean| | | | |
|`PermissionsPersonalizedFinanceUserAccess`|Data Cloud FlexCards for Financial Services Cloud|boolean| | | | |
|`PermissionsPipelineInspectorUser`|Pipeline Inspection User|boolean| | | | |
|`PermissionsPlaceSupplementalTransactions`|Place Supplemental Transactions|boolean| | | | |
|`PermissionsPlatformWebIdeUser`|Web Console User|boolean| | | | |
|`PermissionsPlaybookDesigner`|Document Playbook Designer|boolean| | | | |
|`PermissionsPlaybookUser`|Document Playbook User|boolean| | | | |
|`PermissionsPortalSuperUser`|Portal Super User|boolean| | | | |
|`PermissionsPreventClassicExperience`|Hide Option to Switch to Salesforce Classic|boolean| | | | |
|`PermissionsPreviewExperienceUser`|Allow access to Preview Experience|boolean| | | | |
|`PermissionsPreviewTestSendEmail`|Send Test Email|boolean| | | | |
|`PermissionsPreviewTestSendPush`|Test Send UMA Push Notifications|boolean| | | | |
|`PermissionsPreviewTestSendSMS`|Send Test SMS|boolean| | | | |
|`PermissionsPreviewTestSendWhatsApp`|Send Test WhatsApp|boolean| | | | |
|`PermissionsPricingDiscovery`|Provides create, read, and edit access to all pricing discovery objects and features.|boolean| | | | |
|`PermissionsPrismBackofficeUser`|Prism Backoffice User|boolean| | | | |
|`PermissionsPrismPlaygroundUser`|Prism Playground User|boolean| | | | |
|`PermissionsPrivacyDataAccess`|Allow user to access privacy data|boolean| | | | |
|`PermissionsPrmEnhancedPortalUser`|PRM Enhanced Portal User|boolean| | | | |
|`PermissionsPrmExtIntPrtnrAdminUser`|Set Up Partner Connect for a Partner Org|boolean| | | | |
|`PermissionsProcessWebStoreUserRgstr`|Web Store User Registration|boolean| | | | |
|`PermissionsProductAdmin`|Product Admin|boolean| | | | |
|`PermissionsProductCatalogApiAccess`|View Product Catalog via API|boolean| | | | |
|`PermissionsProductCatalogMgmtApiCCAccess`|View Product Catalog via API for Customer Community User|boolean| | | | |
|`PermissionsProductCatalogMgmtApiPCAccess`|View Product Catalog via API for Partner Community User|boolean| | | | |
|`PermissionsProductCatalogMgmtBaseCCUser`|View Product Catalog for Customer Community User|boolean| | | | |
|`PermissionsProductCatalogMgmtBasePCUser`|View Product Catalog for Partner Community User|boolean| | | | |
|`PermissionsProductConfigurationRuleAccess`|Manage Configurator with Business Rules Engine|boolean| | | | |
|`PermissionsProductConfiguratorUser`|Product Configurator|boolean| | | | |
|`PermissionsProductDiscoveryUser`|Allow access to Product Discovery|boolean| | | | |
|`PermissionsProposeMajorIncidents`|Propose Major Incidents|boolean| | | | |
|`PermissionsProviderManagementAccess`|Allows internal org users to access Provider Management objects and features.|boolean| | | | |
|`PermissionsProviderMgmtCmtyAccess`|Allows partner users to access Provider Management objects and features.|boolean| | | | |
|`PermissionsProviderSearchUserAccess`|Permission to access internal entities for provider search|boolean| | | | |
|`PermissionsPublicSectorAgentforceCmtyAccess`|Use Agentforce for Public Sector as a Constituent|boolean| | | | |
|`PermissionsPublicSectorAgentforceCoCmtyAccess`|Use Agentforce for Public Sector as an Employee|boolean| | | | |
|`PermissionsPublicSectorPlatformUserAccess`|Grant users access to Public Sector features.|boolean| | | | |
|`PermissionsPublicSectorTabNextAccess`|Use Tableau Next capabilities as Public Sector Caseworker|boolean| | | | |
|`PermissionsPublishArticles`|Publish Articles|boolean| | | | |
|`PermissionsPublishPackaging`|Upload AppExchange Packages|boolean| | | | |
|`PermissionsPublishTranslation`|Article Translation - Publish|boolean| | | | |
|`PermissionsPulseRuntimeUser`|Pulse Runtime user|boolean| | | | |
|`PermissionsQrCodeGeneratorMobilePublisherPlayground`|Mobile Publisher QR Code Generator Playground User|boolean| | | | |
|`PermissionsQueryAllFiles`|Query All Files|boolean| | | | |
|`PermissionsQueryNonVetoedFiles`|Query Non Vetoed Files|boolean| | | | |
|`PermissionsQuipMetricsAccess`|Quip Metrics|boolean| | | | |
|`PermissionsQuipUserEngagementMetrics`|Quip User Engagement Metrics|boolean| | | | |
|`PermissionsQuoteToOrderUser`|Create Orders from Quotes|boolean| | | | |
|`PermissionsRatingAdmin`|Rate Management: Admin user|boolean| | | | |
|`PermissionsRatingDesignTimeUser`|Rate Management: Design time user|boolean| | | | |
|`PermissionsRatingManager`|Rate Management: Manager|boolean| | | | |
|`PermissionsRatingRunTimeUser`|Rate Management: Run time user|boolean| | | | |
|`PermissionsReadConfigurationItemInformation`|Allows user to read CMDB associations details.|boolean| | | | |
|`PermissionsReadOrigWkstDef`|View Origination Worksheet Definitions|boolean| | | | |
|`PermissionsReadOrigWkstResult`|View Origination Worksheet Results|boolean| | | | |
|`PermissionsReassignOrchestrationWorkItems`|Reassign Orchestration Work Items|boolean| | | | |
|`PermissionsRebookWithAgentforceFromDispatchConsole`|Rebook with Agentforce from Dispatch Console|boolean| | | | |
|`PermissionsRecommendedActions`|Recommended Actions|boolean| | | | |
|`PermissionsRecordAggregationAccess`|Record Aggregation Access|boolean| | | | |
|`PermissionsRecordVisibilityAPI`|Enable RecordVisibility API|boolean| | | | |
|`PermissionsRecoverForecastBillingSchedules`|Recover Forecast Billing Schedules|boolean| | | | |
|`PermissionsRecoveryAPIUser`|Access Credit Memo Recovery API|boolean| | | | |
|`PermissionsRefundPayments`|Refund Payments|boolean| | | | |
|`PermissionsRemoteMediaVirtualDesktop`|Remote Media for Virtual Desktop|boolean| | | | |
|`PermissionsRemoveDirectMessageMembers`|Remove People from Direct Messages|boolean| | | | |
|`PermissionsRemoveFromActionableList`|Remove from Actionable List|boolean| | | | |
|`PermissionsRenewAssets`|Renew Assets|boolean| | | | |
|`PermissionsReopenProblems`|Reopen Problems|boolean| | | | |
|`PermissionsReplyRecommendationUser`|View and Act on Einstein Reply Recommendations|boolean| | | | |
|`PermissionsResetPasswords`|Reset User Passwords and Unlock Users|boolean| | | | |
|`PermissionsResolveBillingServiceRequestsAccess`|Resolve Service Requests|boolean| | | | |
|`PermissionsResolveChgRqstAssoc`|Resolve Change Request Associations|boolean| | | | |
|`PermissionsResolveIncAssoc`|Resolve Incident Associations|boolean| | | | |
|`PermissionsResolveProbAssoc`|Resolve Problem Associations|boolean| | | | |
|`PermissionsRespondToSocialInsuranceClaims`|Respond to Social Insurance Claims|boolean| | | | |
|`PermissionsRevenueIntelligenceUser`|Revenue Intelligence User|boolean| | | | |
|`PermissionsReviewBuyingCommittee`|Allow access to Review Buying Committee in Einstein Copilot|boolean| | | | |
|`PermissionsReviewMyDay`|Review My Day|boolean| | | | |
|`PermissionsRlmBillingAccess`|Manage Billing Access|boolean| | | | |
|`PermissionsRosterFileDataUploadAccess`|Allows a user to do data uploads through Roster file.|boolean| | | | |
|`PermissionsRunCatalogItemsOnBehalfOf`|Run Catalog Items As User|boolean| | | | |
|`PermissionsRunContextRule`|Run Context Rules|boolean| | | | |
|`PermissionsRunDPEDefForNextGenBilling`|Run Data Processing Engine Definitions for Billing|boolean| | | | |
|`PermissionsRunDecisionMatrix`|Run Decision Matrices|boolean| | | | |
|`PermissionsRunExpressionSet`|Run Expression Sets|boolean| | | | |
|`PermissionsRunFlow`|Run Flows|boolean| | | | |
|`PermissionsRunGlobalOptimization`|Run Global Optimization|boolean| | | | |
|`PermissionsRunInDayOptimization`|Run In-Day Optimization|boolean| | | | |
|`PermissionsRunMyDayUser`|Run My Day User|boolean| | | | |
|`PermissionsRunReports`|Run Reports|boolean| | | | |
|`PermissionsRunResourceScheduleOptimization`|Run Resource Schedule Optimization|boolean| | | | |
|`PermissionsRunTrialMgmtRandomization`|Run Trial Management Randomization|boolean| | | | |
|`PermissionsSCEViewAllData`|View Opportunity Scoring Model Factors|boolean| | | | |
|`PermissionsSCVVoicemailDropUser`|Use Voicemail Drops|boolean| | | | |
|`PermissionsSCVVoicemailGreetingUser`|Manage Voicemail greetings|boolean| | | | |
|`PermissionsSDCommunityAccess`|Use objects in the Social Determinants data model via Experience Cloud sites|boolean| | | | |
|`PermissionsSalesActionPlansUserAccess`|Permission to access the Sales Action Plans feature|boolean| | | | |
|`PermissionsSalesAnalyticsUser`|Access Sales Cloud Analytics Templates and Apps|boolean| | | | |
|`PermissionsSalesConsole`|Sales Console|boolean| | | | |
|`PermissionsSalesInsightsUser`|Sales Insights Admin|boolean| | | | |
|`PermissionsSalesManagementAutonomousUser`|Sales Management Autonomous User|boolean| | | | |
|`PermissionsSalesMeetingFollowUpEmail`|Sales Meeting Follow-Up Emails|boolean| | | | |
|`PermissionsSalesforceForecastingUser`|Forecast on Any Business Model|boolean| | | | |
|`PermissionsSalesforceIQInbox`|Use Inbox|boolean| | | | |
|`PermissionsSalesforceIQInternal`|Allows the Cloud Integration User to perform SalesforceIQ internal operations|boolean| | | | |
|`PermissionsSandboxTestingInCommunityApp`|Test Sandboxes in Mobile Publisher for Experience Cloud|boolean| | | | |
|`PermissionsScheduleJob`|Schedule Dashboards|boolean| | | | |
|`PermissionsScheduleReports`|Schedule Reports|boolean| | | | |
|`PermissionsSchedulingFacilityManager`|Facility Manager|boolean| | | | |
|`PermissionsSchedulingLineAmbassador`|Queue Manager|boolean| | | | |
|`PermissionsScoringFrameworkAdmin`|Scoring Framework Admin|boolean| | | | |
|`PermissionsScoringFrameworkUser`|Scoring Framework User|boolean| | | | |
|`PermissionsSearchAndApplyJobs`|Search and Apply for Jobs|boolean| | | | |
|`PermissionsSegmentIntelligenceUser`|Segment Intelligence User|boolean| | | | |
|`PermissionsSelectFilesFromSalesforce`|Select Files from Salesforce|boolean| | | | |
|`PermissionsSendAnnouncementEmails`|Send announcement emails|boolean| | | | |
|`PermissionsSendCustomNotifications`|Send Custom Notifications|boolean| | | | |
|`PermissionsSendDistMktgMessageEvent`|Send Distributed Marketing Message Event|boolean| | | | |
|`PermissionsSendEmail`|Send Unified Messaging Email|boolean| | | | |
|`PermissionsSendMeetingRequest`|Permission for Send Meeting Request.|boolean| | | | |
|`PermissionsSendMobileAppInAppMessage`|Send Mobile App In-App Message|boolean| | | | |
|`PermissionsSendMobileAppMessage`|Send Mobile App Message|boolean| | | | |
|`PermissionsSendMobileAppNewsflashMessage`|Send Mobile App Newsflash Message|boolean| | | | |
|`PermissionsSendPushNotification`|Send UMA Push Notifications|boolean| | | | |
|`PermissionsSendSMS`|Send Unified Messaging SMS|boolean| | | | |
|`PermissionsSendSitRequests`|Send Stay-in-Touch Requests|boolean| | | | |
|`PermissionsSendWhatsApp`|Send Unified Messaging WhatsApp|boolean| | | | |
|`PermissionsSequenceNumberingSetUp`|Turn on Sequential Numbering|boolean| | | | |
|`PermissionsServiceECIUser`|Use Conversation Insights for Service|boolean| | | | |
|`PermissionsServiceExcellencePlatformUser`|Service Excellence Platform User|boolean| | | | |
|`PermissionsSessionScopeContext`|Provides access to create session scope context.|boolean| | | | |
|`PermissionsSetAdvancedOptimizationFilters`|Set Advanced Optimization Filters|boolean| | | | |
|`PermissionsSetupAgentBuilder`|Legacy placeholder for Setup Agent Builder, do NOT use it or add any dependencies to it.|boolean| | | | |
|`PermissionsSetupAgentUser`|Legacy placeholder for Setup Agent User, do NOT use it or add any dependencies to it.|boolean| | | | |
|`PermissionsShareFilesWithNetworks`|Share Files with People in Experience Cloud sites|boolean| | | | |
|`PermissionsShareInternalArticles`|Share internal Knowledge articles externally|boolean| | | | |
|`PermissionsShareSmartDataDiscoveryStory`|Share Einstein Discovery Models|boolean| | | | |
|`PermissionsShowCompanyNameAsUserBadge`|Show Company Name as Site Role|boolean| | | | |
|`PermissionsShowExplanationsForCandidateResults`|View Explanations for Scheduling Actions|boolean| | | | |
|`PermissionsShowPlannedRoute`|Show Planned Route|boolean| | | | |
|`PermissionsShowPreWorkBriefGA`|Show Pre-Work Brief|boolean| | | | |
|`PermissionsSimpleCsvDataImportUser`|Basic Csv Data Import User Permission|boolean| | | | |
|`PermissionsSkillManager`|Manage AI Skills|boolean| | | | |
|`PermissionsSkillUser`|Create AI Skills|boolean| | | | |
|`PermissionsSkipIdentityConfirmation`|Skip Device Activation at Login|boolean| | | | |
|`PermissionsSlackCibUser`|Financial Services Cloud for Slack User|boolean| | | | |
|`PermissionsSlackFromTableau`|Slack from Tableau Next|boolean| | | | |
|`PermissionsSlackbotUi`|Slackbot UI|boolean| | | | |
|`PermissionsSmartDataDiscoveryForCommunity`|Smart Data Discovery for experience users|boolean| | | | |
|`PermissionsSolutionImport`|Import Solutions|boolean| | | | |
|`PermissionsSonicConsumer`|Use Data Pipeline Base|boolean| | | | |
|`PermissionsStageManagementAdhocUser`|Stage Management On-Demand Step User|boolean| | | | |
|`PermissionsStageManagementDesignUser`|Stage Management Designer User|boolean| | | | |
|`PermissionsStageManagementRunNowUser`|Stage Management Run Now Step User|boolean| | | | |
|`PermissionsStageManagementUser`|Stage Management User|boolean| | | | |
|`PermissionsStandaloneTxToBSAPIApiUser`|Create Billing Schedules for Standalone Transactions|boolean| | | | |
|`PermissionsStdAutomaticActivityCapture`|Use Einstein Activity Capture Standard|boolean| | | | |
|`PermissionsStoryOnDSWithPredicate`|Ignore predicate when creating model from dataset|boolean| | | | |
|`PermissionsStudentCommunityPages`|Student Community Pages|boolean| | | | |
|`PermissionsSubmitForTranslation`|Article Translation - Submit for Translation|boolean| | | | |
|`PermissionsSubmitMacrosAllowed`|Manage Macros Users Can't Undo|boolean| | | | |
|`PermissionsSubscrMgmtPymtSchedAutomation`|Automate Payment Scheduling|boolean| | | | |
|`PermissionsSubscrMgmtRefundAutomation`|Automate Refunds|boolean| | | | |
|`PermissionsSubscribeDashboardRolesGrps`|Subscribe to Dashboards: Send to Groups and Roles|boolean| | | | |
|`PermissionsSubscribeDashboardToOtherUsers`|Subscribe to Dashboards: Add Recipients|boolean| | | | |
|`PermissionsSubscribeReportRolesGrps`|Subscribe to Reports: Send to Groups and Roles|boolean| | | | |
|`PermissionsSubscribeReportToOtherUsers`|Subscribe to Reports: Add Recipients|boolean| | | | |
|`PermissionsSubscribeReportsRunAsUser`|Subscribe to Reports: Set Running User|boolean| | | | |
|`PermissionsSubscribeToLightningDashboards`|Subscribe to Dashboards|boolean| | | | |
|`PermissionsSubscribeToLightningReports`|Subscribe to Reports|boolean| | | | |
|`PermissionsSuggestedAssessmentGenAIUserAccess`|Manage Generative AI Suggested Assessments|boolean| | | | |
|`PermissionsSuggestedAssessmentRespGenAIUserAccess`|Manage Suggested Assessment Responses|boolean| | | | |
|`PermissionsSuitesAgentEscalationPerm`|Suites Agent Edit Escalation|boolean| | | | |
|`PermissionsSummarizationUser`|View, Edit, and Save Work Summaries|boolean| | | | |
|`PermissionsSuspendResumeBilling`|Suspend and Resume Billing|boolean| | | | |
|`PermissionsSvcInnovationsEinsteinFeatr`|Summarize record details using Einstein generative AI.|boolean| | | | |
|`PermissionsTableauAdministerPromotion`|Allow access to approve, reject, and view all Tableau Next promotion requests|boolean| | | | |
|`PermissionsTableauAdministration`|Access to Tableau Next admin settings and user management|boolean| | | | |
|`PermissionsTableauApp`|Access to the Tableau Next App in Salesforce|boolean| | | | |
|`PermissionsTableauAuthorInPersonalOrg`|Allows user to own Personal Org.|boolean| | | | |
|`PermissionsTableauBrowseMetrics`|Tableau Next Browse|boolean| | | | |
|`PermissionsTableauCreateAnalyticsFeedback`|Access to create Tableau Next analytics utterance feedback|boolean| | | | |
|`PermissionsTableauCreateAnalyticsInteraction`|Access to create Tableau Next analytics interactions|boolean| | | | |
|`PermissionsTableauCreateDashboard`|Access to create Tableau Next dashboards|boolean| | | | |
|`PermissionsTableauCreateVisualization`|Access to create Tableau Next visualizations|boolean| | | | |
|`PermissionsTableauCreateWorkspace`|Access to create Tableau Next workspaces|boolean| | | | |
|`PermissionsTableauDeleteAnalyticsInteraction`|Access to delete Tableau Next analytics interactions|boolean| | | | |
|`PermissionsTableauDeleteDashboard`|Access to delete Tableau Next dashboards|boolean| | | | |
|`PermissionsTableauDeleteVisualization`|Access to delete Tableau Next visualizations|boolean| | | | |
|`PermissionsTableauDeleteWorkspace`|Access to delete Tableau Next workspaces|boolean| | | | |
|`PermissionsTableauEditAnalyticsInteraction`|Access to edit Tableau Next analytics interactions|boolean| | | | |
|`PermissionsTableauEditDashboard`|Access to edit Tableau Next Dashboard|boolean| | | | |
|`PermissionsTableauEditVisualization`|Access to edit Tableau Next visualizations|boolean| | | | |
|`PermissionsTableauEditWorkspace`|Access to edit Tableau Next workspaces|boolean| | | | |
|`PermissionsTableauExploreData`|Explore Data in Tableau|boolean| | | | |
|`PermissionsTableauExploreMetrics`|Explore Tableau Next Metrics|boolean| | | | |
|`PermissionsTableauFollowMetrics`|Follow Tableau Next Metrics|boolean| | | | |
|`PermissionsTableauListAssetInMarketplace`|Access to list Tableau Next Marketplace assets|boolean| | | | |
|`PermissionsTableauManageSharing`|Manage Access for Tableau Next Assets|boolean| | | | |
|`PermissionsTableauMetricCards`|View Tableau Next Metrics|boolean| | | | |
|`PermissionsTableauReservedUserPerm1`|Access to TableauReservedUserPerm1|boolean| | | | |
|`PermissionsTableauReservedUserPerm2`|Access to TableauReservedUserPerm2|boolean| | | | |
|`PermissionsTableauReservedUserPerm3`|Access to TableauReservedUserPerm3|boolean| | | | |
|`PermissionsTableauShareSnapshot`|Tableau Next Share Snapshot|boolean| | | | |
|`PermissionsTableauSubmitPromotion`|Allow access to submit, cancel, and view Tableau Next promotion requests, filtered by user|boolean| | | | |
|`PermissionsTableauUseConversations`|Use Tableau Conversations|boolean| | | | |
|`PermissionsTableauViewAllMetadata`|View Tableau Next Metadata|boolean| | | | |
|`PermissionsTableauViewAnalyticsInteraction`|Access to view Tableau Next analytics interactions|boolean| | | | |
|`PermissionsTableauViewConsumerGuidanceCenter`|Access to view Tableau Next consumer guidance center|boolean| | | | |
|`PermissionsTableauViewCreatorGuidanceCenter`|Access to view Tableau Next creator guidance center|boolean| | | | |
|`PermissionsTableauViewDashboard`|Access to view Tableau Next dashboards|boolean| | | | |
|`PermissionsTableauViewMarketplaceAsset`|Access to view Tableau Next Marketplace assets|boolean| | | | |
|`PermissionsTableauViewPromotion`|Allow access to view Tableau Next promotion requests, filtered by user|boolean| | | | |
|`PermissionsTableauViewVisualization`|Access to view Tableau Next visualizations|boolean| | | | |
|`PermissionsTableauViewWorkspace`|Access to view Tableau Next workspaces|boolean| | | | |
|`PermissionsTakePartnerProgram`|Take Partner Enablement Programs|boolean| | | | |
|`PermissionsTerritoryOperations`|Administer territory operations|boolean| | | | |
|`PermissionsTlntRcrtMgmtAgentforceCmtyAccess`|Use Agentforce for Talent Recruitment Management as a Job Seeker|boolean| | | | |
|`PermissionsTlntRcrtMgmtAgentforceCoCmtyAccess`|Use Agentforce for Talent Recruitment Management as an Employee|boolean| | | | |
|`PermissionsTraceXdsQueries`|Access Tracer for External Data Sources|boolean| | | | |
|`PermissionsTrackApplicationsUser`|Track Applications|boolean| | | | |
|`PermissionsTransactionalEmailSend`|Send Non-Commercial Email|boolean| | | | |
|`PermissionsTransferAnyCase`|Transfer Cases|boolean| | | | |
|`PermissionsTransferAnyEntity`|Transfer Record|boolean| | | | |
|`PermissionsTransferAnyLead`|Transfer Leads|boolean| | | | |
|`PermissionsTrgrOnAbandonedBrowse`|Abandoned Browse|boolean| | | | |
|`PermissionsTrgrOnAbandonedPage`|Abandoned Page|boolean| | | | |
|`PermissionsTrgrOnAbandonedShoppingCart`|Abandoned Shopping Cart|boolean| | | | |
|`PermissionsTrgrOnBackInStock`|Back in Stock|boolean| | | | |
|`PermissionsTrgrOnBirthday`|Birthday|boolean| | | | |
|`PermissionsTrgrOnCustomEvent`|Custom Event|boolean| | | | |
|`PermissionsTrgrOnEmailBounceEngagement`|Email Bounce Engagement|boolean| | | | |
|`PermissionsTrgrOnEmailLinkClickEngagement`|Email Click Engagement|boolean| | | | |
|`PermissionsTrgrOnEmailOpenEngagement`|Email Open Engagement|boolean| | | | |
|`PermissionsTrgrOnEmailResponseEngagement`|Email Response Engagement|boolean| | | | |
|`PermissionsTrgrOnEmailSubscription`|Email Channel Subscription|boolean| | | | |
|`PermissionsTrgrOnFirstPurchaseAnniversary`|First Purchase Anniversary|boolean| | | | |
|`PermissionsTrgrOnFormSubmission`|Form Submission|boolean| | | | |
|`PermissionsTrgrOnLowInventory`|Low Inventory|boolean| | | | |
|`PermissionsTrgrOnMngEventPtcpAtnd`|Managed Event Participant Attendance|boolean| | | | |
|`PermissionsTrgrOnMngEventPtcpResp`|Managed Event Participant Response|boolean| | | | |
|`PermissionsTrgrOnMngEventPtcpRgst`|Managed Event Participant Registration|boolean| | | | |
|`PermissionsTrgrOnMngEventSessPtcpRgst`|Managed Event Session Participant Registration|boolean| | | | |
|`PermissionsTrgrOnMngEventStatusChg`|Managed Event Status Change|boolean| | | | |
|`PermissionsTrgrOnNewProdtInHighEngmtCatg`|New Product in High Engagement Category|boolean| | | | |
|`PermissionsTrgrOnOrderPlacement`|Order Summary Created|boolean| | | | |
|`PermissionsTrgrOnOrderReturn`|Order Return API|boolean| | | | |
|`PermissionsTrgrOnOrderShipment`|Order Shipment API|boolean| | | | |
|`PermissionsTrgrOnOrderStatusChange`|Order Status API|boolean| | | | |
|`PermissionsTrgrOnPaymentTransaction`|Payment Transaction|boolean| | | | |
|`PermissionsTrgrOnPriceDrop`|Price Drop|boolean| | | | |
|`PermissionsTrgrOnRcsDeliveredEngagement`|RCS Delivered Engagement|boolean| | | | |
|`PermissionsTrgrOnRcsDlvrFailureEngmt`|RCS Delivery Failure Engagement|boolean| | | | |
|`PermissionsTrgrOnRcsReadEngagement`|RCS Read Engagement|boolean| | | | |
|`PermissionsTrgrOnRcsResponseEngagement`|RCS Response Engagement|boolean| | | | |
|`PermissionsTrgrOnRcsSubscription`|RCS Channel Subscription|boolean| | | | |
|`PermissionsTrgrOnReengagement`|Re-Engagement|boolean| | | | |
|`PermissionsTrgrOnReferralEventSubmission`|Referral Event Submission|boolean| | | | |
|`PermissionsTrgrOnReplenishment`|Replenishment|boolean| | | | |
|`PermissionsTrgrOnSmsDeliveryFailureEngagement`|SMS Delivery Failure Engagement|boolean| | | | |
|`PermissionsTrgrOnSmsLinkClickEngagement`|SMS Link Click Engagement|boolean| | | | |
|`PermissionsTrgrOnSmsResponseEngagement`|SMS Response Engagement|boolean| | | | |
|`PermissionsTrgrOnSmsSubscription`|SMS Channel Subscription|boolean| | | | |
|`PermissionsTrgrOnVisitorConversion`|Visitor Conversion|boolean| | | | |
|`PermissionsTrgrOnVoucherStsChgOtbdEngmt`|Voucher Status Change Outbound Engagement|boolean| | | | |
|`PermissionsTrgrOnWebCartAbandoned`|Abandoned Cart|boolean| | | | |
|`PermissionsTrgrOnWhatsAppDeliveredEngagement`|WhatsApp Delivered Engagement|boolean| | | | |
|`PermissionsTrgrOnWhatsAppDlvrFailureEngmt`|WhatsApp Delivery Failure Engagement|boolean| | | | |
|`PermissionsTrgrOnWhatsAppLinkClickEngmt`|WhatsApp Link Click Engagement|boolean| | | | |
|`PermissionsTrgrOnWhatsAppReadEngagement`|WhatsApp Read Engagement|boolean| | | | |
|`PermissionsTrgrOnWhatsAppResponseEngmt`|WhatsApp Response Engagement|boolean| | | | |
|`PermissionsTrgrOnWhatsAppSubscription`|WhatsApp Channel Subscription|boolean| | | | |
|`PermissionsTriggerDataGovAutoTagging`|Enable Data Governance Suggest Tags|boolean| | | | |
|`PermissionsTwoFactorApi`|Multi-Factor Authentication for API Logins|boolean| | | | |
|`PermissionsUMAStandaloneUserPerm`|Access the Marketing App|boolean| | | | |
|`PermissionsUMAWebTrackingSetup`|Setup Web Tracking|boolean| | | | |
|`PermissionsUmaEditConsentSettings`|Edit Marketing Consent Settings|boolean| | | | |
|`PermissionsUmaQueryCMSEmailContent`|Query CMS Email Content|boolean| | | | |
|`PermissionsUnifiedCatalogAdminPerm`|Unified Catalog Admin Perm|boolean| | | | |
|`PermissionsUnifiedCatalogAgentPerm`|Unified Catalog Agent Perm|boolean| | | | |
|`PermissionsUnifiedCatalogDesignGAPerm`|Unified Catalog Design Perm|boolean| | | | |
|`PermissionsUnifiedCatalogRuntimePerm`|Unified Catalog Runtime Perm|boolean| | | | |
|`PermissionsUnifiedEHDViewer`|Viewer access to Unified Engagement History Dashboards|boolean| | | | |
|`PermissionsUnifiedHealthScoringUser`|View and assign scores for accounts, contacts, and leads using the Unified Health Scoring feature.|boolean| | | | |
|`PermissionsUnmeteredUserBasedAI`|Unmetered User Based AI|boolean| | | | |
|`PermissionsUnmeteredUserBasedAnalytics`|Access includes unmetered Analytical Insights and Agentic Analytics workloads|boolean| | | | |
|`PermissionsUnstructuredDocProcAccess`|Unstructured Document Processing|boolean| | | | |
|`PermissionsUnstructuredDocProcCmtyAccess`|Access Unstructured Document Processing as a Constituent|boolean| | | | |
|`PermissionsUnstructuredDocProcCoCmtyAccess`|Document AI Access for Internal Employees|boolean| | | | |
|`PermissionsUpdateReportTypeReferences`|Update Report Type References in Semantic Search|boolean| | | | |
|`PermissionsUsageDesignUser`|Usage: Design User|boolean| | | | |
|`PermissionsUsageManagementDesigner`|Usage Management: Designer|boolean| | | | |
|`PermissionsUsageManagementRunTimeUser`|Usage Management: Run Time User|boolean| | | | |
|`PermissionsUseAddOrderItemSummary`|Add additional items to an order summary.|boolean| | | | |
|`PermissionsUseAddOrderItemSummaryAPIs`|Use Order Management Add Order Item Summary APIs|boolean| | | | |
|`PermissionsUseAdvancedDeliveryEstimationAPI`|Use Advanced Delivery Estimation Service APIs|boolean| | | | |
|`PermissionsUseAgentforceSalesManagement`|Use Agentforce Sales Management|boolean| | | | |
|`PermissionsUseAnyApiAuth`|Use Any API Auth|boolean| | | | |
|`PermissionsUseAssistantDialog`|Instant Actionable Results|boolean| | | | |
|`PermissionsUseBulkUpdtSalesAgrExprcCloud`|Use Bulk Update for Sales Agreements in Experience Cloud|boolean| | | | |
|`PermissionsUseCanCancelInProgressChange`|Can cancel Order Management in-progress async calls.|boolean| | | | |
|`PermissionsUseChannelPartnerInvExprcCloud`|Use Channel Partner Inventory in Experience Cloud|boolean| | | | |
|`PermissionsUseChannelPartnerInventory`|Channel Partner Inventory User|boolean| | | | |
|`PermissionsUseCompliantDataSharing`|Use Compliant Data Sharing|boolean| | | | |
|`PermissionsUseCreateCreditMemo`|Create credit memos.|boolean| | | | |
|`PermissionsUseCreateOrderSummary`|Create order summaries by using APIs.|boolean| | | | |
|`PermissionsUseCriteriaBasedSearchFilter`|Use Criteria-Based Search and Filter|boolean| | | | |
|`PermissionsUseCustomerExperienceAnalytics`|Use Customer Experience Analytics|boolean| | | | |
|`PermissionsUseDataCloudMtrcsVisualization`|Use Data Cloud Visualization Metrics|boolean| | | | |
|`PermissionsUseDeliveryEstimationAPIs`|Use Delivery Estimation Service APIs|boolean| | | | |
|`PermissionsUseDesignRegChannelManagerUser`|Approve Registered Designs|boolean| | | | |
|`PermissionsUseDesignRegExpCloudUser`|Register Designs|boolean| | | | |
|`PermissionsUseDesignRegReadOnlyUser`|View Registered Designs|boolean| | | | |
|`PermissionsUseDocumentBuilder`|Generate documents using Document Builder templates.|boolean| | | | |
|`PermissionsUseEducationCloudComp`|Access Education Cloud Components|boolean| | | | |
|`PermissionsUseEinsteinSalesCoach`|Use Agentforce Sales Coach|boolean| | | | |
|`PermissionsUseEnsureFunds`|Execute ensure funds.|boolean| | | | |
|`PermissionsUseExpCloudCBSF`|Use Criteria-Based Search and Filter for Experience Cloud|boolean| | | | |
|`PermissionsUseFormFramework`|Use Form Framework|boolean| | | | |
|`PermissionsUseFulfillmentAPIs`|Use Order Management Fulfillment APIs|boolean| | | | |
|`PermissionsUseGoodsReceivedNoteMgmtInExprcCloud`|Use Goods Received Note Management in Experience Cloud|boolean| | | | |
|`PermissionsUseInboxSchedulingOnBehalfOf`|Inbox Scheduling Proxy User|boolean| | | | |
|`PermissionsUseIndustriesManufacturing`|Use Manufacturing Foundation|boolean| | | | |
|`PermissionsUseInventorySearchInExprcCloud`|Use Inventory Search in Experience Cloud|boolean| | | | |
|`PermissionsUseLoyaltyAnalytics`|Use Loyalty Analytics|boolean| | | | |
|`PermissionsUseMfgServiceConsole`|Service Console for Manufacturing|boolean| | | | |
|`PermissionsUseMySearch`|Einstein Search|boolean| | | | |
|`PermissionsUseOMAnalytics`|Use Order Management Analytics|boolean| | | | |
|`PermissionsUseOmnichannelInventoryAPIs`|Use Omnichannel Inventory APIs|boolean| | | | |
|`PermissionsUseOrderEntry`|Use Order Entry|boolean| | | | |
|`PermissionsUseOrderItemSummaryCancel`|Cancel order item summaries.|boolean| | | | |
|`PermissionsUseOrderItemSummaryReturn`|Execute blind returns.|boolean| | | | |
|`PermissionsUseOrderManagementAPIs`|Use Order Management APIs|boolean| | | | |
|`PermissionsUseOrderManagementSetupAPIs`|Use Order Management Setup APIs|boolean| | | | |
|`PermissionsUseOrderSummaryCreateAPI`|Create Order Summaries via API|boolean| | | | |
|`PermissionsUsePartnerMessagingChannels`|Message Customers with Bring Your Own Channel|boolean| | | | |
|`PermissionsUsePaymentCreditAPIs`|Use Order Management Payment Credit APIs|boolean| | | | |
|`PermissionsUseProdtSvcCmpnMgmtForExprcCloud`|Use Product Service Campaign Management For Experience Cloud|boolean| | | | |
|`PermissionsUseProductSvcCampaignMgmt`|Use Product Service Campaign Management|boolean| | | | |
|`PermissionsUsePurchaseOrderMgmtInExprcCloud`|Use Purchase Order Management in Experience Cloud|boolean| | | | |
|`PermissionsUseQuerySuggestions`|Natural Language Search|boolean| | | | |
|`PermissionsUseRegisterGuestBuyerAPI`|Use Register Guest Buyer API|boolean| | | | |
|`PermissionsUseRepricing`|Use Repricing Objects and APIs|boolean| | | | |
|`PermissionsUseRestrictedTheme`|Use restricted theme|boolean| | | | |
|`PermissionsUseReturnOrder`|Use Order Management Return Order|boolean| | | | |
|`PermissionsUseReturnOrderAPIs`|Use Order Management Return APIs|boolean| | | | |
|`PermissionsUseRouting`|Access the Fulfillment Order routing APIs.|boolean| | | | |
|`PermissionsUseServiceCatalogForGuest`|Use Service Catalog As A Guest User|boolean| | | | |
|`PermissionsUseServicePartReturn`|Manufacturing Cloud Service Part Return Management User|boolean| | | | |
|`PermissionsUseSetupWithAgentforce`|Use Setup with Agentforce|boolean| | | | |
|`PermissionsUseShipment`|Use Shipment Objects|boolean| | | | |
|`PermissionsUseSmartDataDiscovery`|Use Einstein Discovery|boolean| | | | |
|`PermissionsUseSubscriptionEmails`|Subscribe to CRM Analytics Assets|boolean| | | | |
|`PermissionsUseSvcCatalog`|Use Service Catalog|boolean| | | | |
|`PermissionsUseTeamReassignWizards`|Use Team Reassignment Wizards|boolean| | | | |
|`PermissionsUseTeamsForEmployee`|Gives employee users the ability to use Microsoft Teams to manage and resolve IT issues and service requests|boolean| | | | |
|`PermissionsUseTeamsForItSrvcs`|Manage ITSM Teams|boolean| | | | |
|`PermissionsUseTemplatedApp`|Use CRM Analytics Templated Apps|boolean| | | | |
|`PermissionsUseWarrantyLifecycleMgmt`|Manufacturing Cloud Warranty Lifecycle Management User|boolean| | | | |
|`PermissionsUseWebLink`|Allow Access to Customized Actions|boolean| | | | |
|`PermissionsUserBatchManagement`|Batch Management User|boolean| | | | |
|`PermissionsUserCanAccessNLPResult`|View Natural Language Process Results|boolean| | | | |
|`PermissionsUserCanDeployStore`|Users can perform the deployment operation on a store.|boolean| | | | |
|`PermissionsUserCanPerformNLPOperation`|Manage Natural Language Process Results|boolean| | | | |
|`PermissionsUserHasBillingAccount`|Access EU User Billing Account|boolean| | | | |
|`PermissionsUserHasDevOpsCore`|Enable DevOps Core User Permission|boolean| | | | |
|`PermissionsUserHasEAndUProgramAccess`|EU User Program Access|boolean| | | | |
|`PermissionsUserHasEUCore`|Access EU Objects|boolean| | | | |
|`PermissionsUserHasMilestoneWorkAccess`|Allows users to access the tasks tied to a milestone.|boolean| | | | |
|`PermissionsUserHasSendToListFilterAccess`|Send Marketing Emails|boolean| | | | |
|`PermissionsUserHasUsageImpactAccess`|EU User Impact Access|boolean| | | | |
|`PermissionsUserHasWorkReportAccess`|Manage User Work Report|boolean| | | | |
|`PermissionsUserInteractionInsights`|Collect User Engagement Data for Insight Calculation|boolean| | | | |
|`PermissionsUtilMgmtExperienceCloudUser`|Provides access to Utilization Management features and objects from an Experience Cloud site.|boolean| | | | |
|`PermissionsUtilMgmtProviderExprcCloudUser`|Use Utilization Management for Providers via Experience Cloud sites|boolean| | | | |
|`PermissionsUtilizationMgmtProviderUser`|Provides access to provider users to manage prior authorization requests with Utilization Management|boolean| | | | |
|`PermissionsVideoCallsUserAccess`|Video Calls User|boolean| | | | |
|`PermissionsVideoConferenceMeetUser`|Use Video Conferencing with Google Meet|boolean| | | | |
|`PermissionsVideoConferenceTeamsUser`|Use Video Conferencing with Teams|boolean| | | | |
|`PermissionsVideoConferenceZoomUser`|Use Video Conferencing with Zoom|boolean| | | | |
|`PermissionsViewAccessPolicies`|View Access Policies|boolean| | | | |
|`PermissionsViewAgtfrceAnlytDshbrd`|View Agentforce Analytics Dashboard|boolean| | | | |
|`PermissionsViewAllActivities`|View All Activities|boolean| | | | |
|`PermissionsViewAllCalls`|View All Voice And Video Calls|boolean| | | | |
|`PermissionsViewAllCustomSettings`|View All Custom Settings|boolean| | | | |
|`PermissionsViewAllData`|View All Data|boolean| | | | |
|`PermissionsViewAllDataGovPolicies`|View All Data Governance Policies|boolean| | | | |
|`PermissionsViewAllDataGovTags`|View All Data Governance Tags, Classifications, and Taxonomies|boolean| | | | |
|`PermissionsViewAllFieldsGlobal`|View All Fields (Global)|boolean| | | | |
|`PermissionsViewAllForecasts`|View All Forecasts|boolean| | | | |
|`PermissionsViewAllForeignKeyNames`|View All Lookup Record Names|boolean| | | | |
|`PermissionsViewAllMarketingObjectRecords`|Allows user to view all Marketing Object records.|boolean| | | | |
|`PermissionsViewAllNonSetupFlows`|View All Non-Admin Flows|boolean| | | | |
|`PermissionsViewAllPolicyCenterPolicies`|View All Policy Center Policies|boolean| | | | |
|`PermissionsViewAllProfiles`|View All Profiles|boolean| | | | |
|`PermissionsViewAllUsers`|View All Users|boolean| | | | |
|`PermissionsViewApiNamedQueries`|Allows users to view Named Query records|boolean| | | | |
|`PermissionsViewArchivedArticles`|View Archived Articles|boolean| | | | |
|`PermissionsViewArchivedFiles`|View Archived Files|boolean| | | | |
|`PermissionsViewBrandKits`|Grants user access to view brand kits|boolean| | | | |
|`PermissionsViewBusinessUnit`|View Business Unit|boolean| | | | |
|`PermissionsViewCaseAnlytDshbrd`|View Case Analytics Dashboard|boolean| | | | |
|`PermissionsViewChangeRequestAnlytDshbrd`|View Change Request Analytics Dashboard|boolean| | | | |
|`PermissionsViewChangeRequestDshbrd`|View Change Request Dashboard|boolean| | | | |
|`PermissionsViewChannelMarketingEligibility`|View Channel Marketing Eligibility|boolean| | | | |
|`PermissionsViewClientSecret`|View External Client App Consumer Secrets in Metadata|boolean| | | | |
|`PermissionsViewConsumption`|View Consumption|boolean| | | | |
|`PermissionsViewConsumptionTags`|View Consumption Tags|boolean| | | | |
|`PermissionsViewContent`|View Content in Portals|boolean| | | | |
|`PermissionsViewContentTaxonomy`|View Content Taxonomy|boolean| | | | |
|`PermissionsViewCoreGovernance`|View Core Governance|boolean| | | | |
|`PermissionsViewCustomerSentiment`|View Customer Insights|boolean| | | | |
|`PermissionsViewDataAssessment`|Access to view Data Assessment|boolean| | | | |
|`PermissionsViewDataCategories`|View Data Categories in Setup|boolean| | | | |
|`PermissionsViewDataGovTab`|View the Data Governance Tab|boolean| | | | |
|`PermissionsViewDeveloperName`|View Developer Name|boolean| | | | |
|`PermissionsViewDraftArticles`|View Draft Articles|boolean| | | | |
|`PermissionsViewEmailMessagingSetup`|View Email Messaging Setup|boolean| | | | |
|`PermissionsViewEnablementAnalytics`|View Enablement Analytics|boolean| | | | |
|`PermissionsViewEncryptedData`|View Encrypted Data|boolean| | | | |
|`PermissionsViewEventLogFiles`|View Event Log Files|boolean| | | | |
|`PermissionsViewForecastingPredictive`|Use Einstein Forecasting|boolean| | | | |
|`PermissionsViewGlobalHeader`|View Global Header|boolean| | | | |
|`PermissionsViewHealthAssessments`|View Health Assessments|boolean| | | | |
|`PermissionsViewHealthCheck`|View Health Check|boolean| | | | |
|`PermissionsViewHelpLink`|View Help Link|boolean| | | | |
|`PermissionsViewInAppGuidanceForSites`|Take In-App Guidance for Partners|boolean| | | | |
|`PermissionsViewIncidentAnlytDshbrd`|View Incident Analytics Dashboard|boolean| | | | |
|`PermissionsViewIncidentFulfrDshbrd`|View Incident Fulfiller Dashboard|boolean| | | | |
|`PermissionsViewIncidentMgrDshbrd`|View Incident Manager Dashboard|boolean| | | | |
|`PermissionsViewIntelligenceApp`|View Commerce Intelligence App|boolean| | | | |
|`PermissionsViewItLeaderAnlytDshbrd`|View IT Leader Analytics Dashboard|boolean| | | | |
|`PermissionsViewItsmConsoleAsFulfr`|View Agentic IT Service Desk App as Fulfillers|boolean| | | | |
|`PermissionsViewItsmConsoleHmpg`|View Agentic IT Service Desk App Home Page|boolean| | | | |
|`PermissionsViewKnwlgAnlytDshbrd`|View Knowledge Analytics Dashboard|boolean| | | | |
|`PermissionsViewLicenseUtilization`|View License Utilization|boolean| | | | |
|`PermissionsViewMLModels`|Allow users to view MLModels and related Entities|boolean| | | | |
|`PermissionsViewMyTeamsDashboards`|View My Team's Dashboards|boolean| | | | |
|`PermissionsViewNonSetupFlow`|View Flows|boolean| | | | |
|`PermissionsViewOmnichnlAnlytDshbrd`|View Omnichannel Analytics Dashboard|boolean| | | | |
|`PermissionsViewOnlyEmbeddedAppUser`|Access to View-Only Licensed Templates and Apps|boolean| | | | |
|`PermissionsViewOrchestrationsInAutomApp`|View Orchestrations in Automation App|boolean| | | | |
|`PermissionsViewPayments`|Use Payments or Access Payments|boolean| | | | |
|`PermissionsViewPrivateStaticResources`|View Private Static Resources|boolean| | | | |
|`PermissionsViewProblemFulfrDshbrd`|View Problem Fulfiller Dashboard|boolean| | | | |
|`PermissionsViewProblemMgrDshbrd`|View Problem Manager Dashboard|boolean| | | | |
|`PermissionsViewProductCatalogObjects`|View Product Catalog|boolean| | | | |
|`PermissionsViewProductLimits`|View Product Limits|boolean| | | | |
|`PermissionsViewPromotions`|Lets users view promotions and their configurations.|boolean| | | | |
|`PermissionsViewPublicCapstoneFolders`|View Public Capstone Folder|boolean| | | | |
|`PermissionsViewPublicDashboards`|View Dashboards in Public Folders|boolean| | | | |
|`PermissionsViewPublicReports`|View Reports in Public Folders|boolean| | | | |
|`PermissionsViewPushMessagingSetup`|View UMA Push Mobile App Setup|boolean| | | | |
|`PermissionsViewRecommendations`|View Recommendations|boolean| | | | |
|`PermissionsViewRestrictionAndScopingRules`|View Restriction and Scoping Rules|boolean| | | | |
|`PermissionsViewRoles`|View Roles and Role Hierarchy|boolean| | | | |
|`PermissionsViewSALifecycle`|View Service Appointment Lifecycle|boolean| | | | |
|`PermissionsViewSMSMessagingSetup`|View SMS Messaging Setup|boolean| | | | |
|`PermissionsViewSecurityCommandCenter`|View Security Center pages|boolean| | | | |
|`PermissionsViewServiceGroundingConfig`|View Service AI Grounding Configuration|boolean| | | | |
|`PermissionsViewSetup`|View Setup and Configuration|boolean| | | | |
|`PermissionsViewSetupAuditTrail`|View Setup Audit Trail|boolean| | | | |
|`PermissionsViewShieldApp`|View Shield App Pages|boolean| | | | |
|`PermissionsViewTrustMeasures`|View Trust Measures|boolean| | | | |
|`PermissionsViewUMACalendar`|Access Marketing Calendar|boolean| | | | |
|`PermissionsViewUserPII`|View Concealed Field Data|boolean| | | | |
|`PermissionsViewWhatsAppMessagingSetup`|View WhatsApp Messaging Setup|boolean| | | | |
|`PermissionsVoiceCoach`|Access Dialer Monitoring|boolean| | | | |
|`PermissionsVoiceInbound`|Access Dialer Inbound Calls|boolean| | | | |
|`PermissionsVoiceMinutes`|Access Dialer Minutes|boolean| | | | |
|`PermissionsVoiceOutbound`|Access Dialer Outbound Calls|boolean| | | | |
|`PermissionsVoidInvoiceAPIUser`|Void Invoice API|boolean| | | | |
|`PermissionsVoidPostedCreditMemoAPIUser`|Void Posted Credit Memo API|boolean| | | | |
|`PermissionsWalletManagementUser`|Usage Management: Wallet Management User|boolean| | | | |
|`PermissionsWarrantyClaimsForFieldService`|Warranty Claims for Field Service|boolean| | | | |
|`PermissionsWaveCommunityUser`|View CRM Analytics on Experience Cloud site pages.|boolean| | | | |
|`PermissionsWaveManagePrivateAssetsUser`|Manage CRM Analytics Private Assets|boolean| | | | |
|`PermissionsWaveTabularDownload`|Download CRM Analytics Data|boolean| | | | |
|`PermissionsWaveTrendReports`|Trend Report Data in CRM Analytics|boolean| | | | |
|`PermissionsYourAccountCDAPublishEvents`|Your Account Cache Durable Architecture Publish Events|boolean| | | | |
|`ProfileId`|Profile ID|reference| |18| | |
|`PsgCount`|PSG Count|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Permission Set Type|picklist| |255| | |

