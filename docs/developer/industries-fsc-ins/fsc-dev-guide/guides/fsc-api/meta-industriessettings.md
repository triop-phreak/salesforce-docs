---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 224905891dad6b280a6422fbd9bc60b6fdcfeb0250e882c03247890611b6092a
title: IndustriesSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/meta-industriessettings.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/meta-industriessettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5af93e32db636b68a2f25346fc5066c7e55954f5c7084bdc287bc044269fbf3b
products:
  - Financial Services
---

# IndustriesSettings

Represents settings for Financial Services Cloud.

## File Suffix and Directory Location

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for details.

IndustriesSettings are stored in a single file named `Industries.settings` in the `settings` directory.

## Version

Industries settings are available in API version 47.0 and later.

## Special Access Rules

Users need the FSC Insurance permission set to access the settings available in editions with Financial Services Cloud.

## Fields for Financial Services Cloud

### allowBenefitAssignmentWithInactiveProgramEnrollment

-   **Field Type**: boolean
-   **Description**: Indicates whether benefit assignment is allowed when the associated program enrollment is inactive. The default is `false`. This field is available in API version 65.0 and later.

### allowMultipleProducersToWorkOnSamePolicy

-   **Field Type**: boolean
-   **Description**: Indicates whether multiple producers can be assigned to the same insurance policy. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### brwrCntctFrExtrnlSrcsPref

-   **Field Type**: boolean
-   **Description**: Indicates whether borrower contact information can be sourced from external systems (`true`) or not (`false`). When enabled, this setting allows the system to retrieve and update borrower contact details from integrated external data sources.
-   **Default value**: `false`

### collectionAsaAgentPref

-   **Field Type**: boolean
-   **Description**: Indicates whether the Collection as an Agent preference is enabled for your org (`true`) or not (`false`). This setting controls collection agent capabilities and workflows.
-   **Default value**: `false`

### clctnAndRecoveryAgntPref

-   **Field Type**: boolean
-   **Description**: Indicates whether the Collections and Recovery Agent feature is enabled for your org (`true`) or not (`false`). When enabled, this feature allows users to manage debt collection processes and recovery workflows.
-   **Default value**: `false`

### createCustomerPropertyFromLAProperty

-   **Field Type**: boolean
-   **Description**: When importing loan application data, indicates whether to create a customer property record from a loan application property record to represent the new home.

### createFinancialAccountFromLAAsset

-   **Field Type**: boolean
-   **Description**: When importing loan application data, indicates whether to create financial account records from the assets listed in the loan application.

### createFinancialAccountFromLALiability

-   **Field Type**: boolean
-   **Description**: When importing loan application data, indicates whether to create financial account records from the liabilities listed in the loan application.

### createFinancialAccountsFromLAFinancials

-   **Field Type**: boolean
-   **Description**: When importing loan application data, indicates whether to create a financial account record that represents the mortgage loan.

### createFinancialAccountsFromLAProperty

-   **Field Type**: boolean
-   **Description**: When importing loan application data, indicates whether to create a financial account record from the loan application property to represent the new home.

### createFSCAssetFromLAAsset

-   **Field Type**: boolean
-   **Description**: When importing loan application data, indicates whether to create asset records from the assets listed in the loan application.

### createFSCAssetFromLAProperty

-   **Field Type**: boolean
-   **Description**: When importing loan application data, indicates whether to create an asset record from a loan application property record to represent the new home that was acquired.

### createFSCLiabilityFromLAFinancial

-   **Field Type**: boolean
-   **Description**: When importing loan application data, indicates whether to create a liability record from a loan application property record to represent the new mortgage loan.

### createFSCLiabilityFromLALiability

-   **Field Type**: boolean
-   **Description**: When importing loan application data, indicates whether to create liability records from the liabilities listed in the loan application.

### enableAccessToMasterListOfCoverageTypes

-   **Field Type**: boolean
-   **Description**: Indicates whether insurance agents can access the main list of coverage types. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableAccountScoreEnabled

-   **Field Type**: boolean
-   **Description**: Indicates whether Account Scoring is enabled for your org (`true`) or not (`false`). When enabled, this feature provides scoring and rating capabilities for financial services accounts, helping relationship managers prioritize engagement and identify growth opportunities.
-   **Default value**: `false`

### enableB2B

-   **Field Type**: boolean
-   **Description**: Indicates whether Business-to-Business (B2B) capabilities are enabled for Financial Services Cloud (`true`) or not (`false`). When enabled, this feature provides tools and data models for managing B2B financial services relationships, including business accounts, commercial lending, and corporate banking.
-   **Default value**: `false`

### enableB2BAccountPlan

-   **Field Type**: boolean
-   **Description**: Indicates whether B2B Account Planning is enabled for your org (`true`) or not (`false`). This feature enables relationship managers to create and manage strategic account plans for business clients, including growth strategies, cross-sell opportunities, and relationship mapping.
-   **Default value**: `false`

### enableB2BEinstein

-   **Field Type**: boolean
-   **Description**: Indicates whether Einstein AI features for B2B Financial Services are enabled for your org (`true`) or not (`false`). This feature provides AI-powered insights, recommendations, and predictive analytics for B2B financial services relationships.
-   **Default value**: `false`

### enableCallReportAdminContextPref

-   **Field Type**: boolean
-   **Description**: Indicates whether admins can configure the Account Interactions component and use a component attribute to control whether end users can view data on the component with admin privileges (`true`) or not (`false`). The default is `false`.

### enableCalculationUsingParentPolicyOnly

-   **Field Type**: boolean
-   **Description**: Indicates whether the policy premiums are calculated by using only the parent policy's premium (`true`) or not (`false`). Use this for hierarchical policies where premiums are stored at different levels.
-   **Default value**: `false`

### enableCollectionFLowOps

-   **Field Type**: boolean
-   **Description**: Indicates whether Collection Flow Operations are enabled for your org (`true`) or not (`false`). When enabled, this feature provides automated workflows for managing collection processes, including dunning, payment plans, and recovery actions.
-   **Default value**: `false`

### enableCollectionRiskScoringCFE

-   **Field Type**: boolean
-   **Description**: Indicates whether Collection Risk Scoring with Credit and Financial Engine is enabled for your org (`true`) or not (`false`). This feature enables AI-powered risk assessment for collection accounts to prioritize recovery efforts.
-   **Default value**: `false`

### enableCollectionTimeline

-   **Field Type**: boolean
-   **Description**: Indicates whether the Collection Timeline feature is enabled for your org (`true`) or not (`false`). When enabled, users can view a chronological timeline of collection activities, communications, and payment history for accounts in collections. This field is available in editions where Financial Services Cloud is enabled.
-   **Default value**: `false`

### enableCompliantDataSharingForInteraction

-   **Field Type**: boolean
-   **Description**: Indicates whether compliant data sharing is enabled for the Interaction object (`true`) or not (`false`).
-   **Default value**: `false`

### enableClaimMgmt

-   **Field Type**: boolean
-   **Description**: Indicates whether the recording and processing of the first loss notifications and managing claim participants, coverages, and settlements are enabled (`true`) or not (`false`).
-   **Default value**: `false`

### enableCompliantDataSharingForAccount

-   **Field Type**: boolean
-   **Description**: Indicates whether the Compliant Data Sharing feature is enabled for the Account object. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableCompliantDataSharingForCustomObjects

-   **Field Type**: boolean
-   **Description**: Indicates whether the Compliant Data Sharing feature is enabled for custom objects (`true`) or not (`false`). This field is available in editions where Financial Services Cloud is enabled.
-   **Default value**: `false`

### enableCompliantDataSharingForOpportunity

-   **Field Type**: boolean
-   **Description**: Indicates whether the Compliant Data Sharing feature is enabled for the Opportunity object (`true`) or not (`false`). This field is available in editions where Financial Services Cloud is enabled.
-   **Default value**: `false`

### enableCompliantDataSharingForInteractionSummary

-   **Field Type**: boolean
-   **Description**: Indicates whether Compliant Data Sharing is enabled for the Interaction Summary object (`true`) or not (`false`).
-   **Default value**: `false`

### enableDealManagement

-   **Field Type**: boolean
-   **Description**: Indicates whether the Financial Deal Management feature is enabled. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableDigitalLendingPref

-   **Field Type**: boolean
-   **Description**: Indicates whether Digital Lending capabilities are enabled for your org (`true`) or not (`false`). When enabled, this feature provides a comprehensive digital lending platform including online applications, automated underwriting, document management, and loan servicing capabilities.
-   **Default value**: `false`

### enableDigitalLendingReadOnlyOrgPref

-   **Field Type**: boolean
-   **Description**: Indicates whether Digital Lending is enabled in read-only mode for your org (`true`) or not (`false`). When enabled, users can view Digital Lending data and reports but cannot create or modify loan applications or lending workflows.
-   **Default value**: `false`

### enableDiscoveryFrameworkMetadata

-   **Field Type**: boolean
-   **Description**: Indicates whether the Assessment Question and Assessment Question Set features of the Discovery Framework Metadata are enabled (`true`) or not (`false`).
-   **Default value**: `false`

### enableEinsteinDocReaderMappings

-   **Field Type**: boolean
-   **Description**: Indicates whether the Intelligent Form Reader Mappings feature is enabled. The default is `false`.

### enableEnhancedQuestionCreation

-   **Field Type**: boolean
-   **Description**: Indicates whether the Enhanced Question Creation Experience feature of the Discovery Framework is enabled `true`) or not (`false`).
-   **Default value**: `false`

### enableFinancialAccountMgmt

-   **Field Type**: boolean
-   **Description**: Indicates whether the Financial Account Management Standard Objects setting is enabled for your org. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableFinancialDealRoleHierarchy

-   **Field Type**: boolean
-   **Description**: Indicates whether data sharing for the financial deals is configured to follow the role-based hierarchy (`true`) or not (`false`).
-   **Default value**: `false`

### enableFinancialDealCallReportCmpPref

-   **Field Type**: boolean
-   **Description**: Indicates whether admins can use junction objects between the Financial Deal object and the Interaction and Interaction Summary objects within the Interaction Summary/Sharing component (`true`) or not (`false`). This field is available in API version 54.0 and later.

### enableFinancialDealCallReportPref

-   **Field Type**: boolean
-   **Description**: Indicates whether the junction object is enabled between the Financial Deal object and the Interaction and Interaction Summary objects (`true`) or not (`false`). This field is available in API version 54.0 and later.

### enableFSCInsuranceReport

-   **Field Type**: boolean
-   **Description**: Indicates whether sales managers can access the dashboard and prebuilt reports. The default is `false`. This field is available in API version 48.0 and later in editions where Financial Services Cloud is enabled.

**note:** This setting can be enabled only if the `allowMultipleProducersToWorkOnSamePolicy` setting is already set to `true`.

### enableIndustriesAssessment

-   **Field Type**: boolean
-   **Description**: Indicates whether the Industries Assessment feature of the Discovery Framework is enabled `true`) or not (`false`).
-   **Default value**: `false`

### enableIndustriesKYC

-   **Field Type**: boolean
-   **Description**: Indicates whether the Industries KYC (Know Your Customer) is enabled `true`) or not (`false`).
-   **Default value**: `false`

### enableInteractionRoleHierarchy

-   **Field Type**: boolean
-   **Description**: Indicates whether role hierarchy-based sharing is available for interactions to users in the organization `true`) or not (`false`).
-   **Default value**: `false`

### enableInteractionSummaryPref

-   **Field Type**: boolean
-   **Description**: Indicates whether the Interaction Summary setting is enabled for your org. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableInteractionSummaryRoleHierarchy

-   **Field Type**: boolean
-   **Description**: Indicates whether the Role-Hierarchy-Based Sharing for Interaction Summaries is enabled for your org. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableManyToManyRelationships

-   **Field Type**: boolean
-   **Description**: Indicates whether insurance can manage many-to-many relationships between claims and cases, claims and assets, and assets and policy participants. For example, if set to `true`, agents can handle multiple claims through one case or have multiple cases handling one claim. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableMortgageRlaTotalsOrgPref

-   **Field Type**: boolean
-   **Description**: Indicates whether the calculation of assets and liabilities for residential loan application records is enabled for your org (true) or not (false). The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enablePolicyAdministration

-   **Field Type**: boolean
-   **Description**: Indicates whether the data model related to policy administrator is enabled `true`) or not (`false`). If this option is enabled, entities such as transactions and transaction details are available within the policy admin data model.
-   **Default value**: `false`

### enableRBLUsingCalcService

-   **Field Type**: boolean
-   **Description**: Indicates whether Roll-by-Lookup (RBL) Using Calc Service is enabled for your org. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableRecordRollup

-   **Field Type**: boolean
-   **Description**: Indicates whether Record Rollup Optimization is enabled for your org. The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableReferralScoring

-   **Field Type**: boolean
-   **Description**: Indicates whether Einstein Referral Scoring for Financial Services Cloud is enabled for your org (true) or not (false). The default is `false`. This field is available in editions where Financial Services Cloud is enabled.

### enableSlackForCib

-   **Field Type**: boolean
-   **Description**: Indicates whether the access to Financial Services Cloud capabilities on Slack is enabled (`true`) or not (`false`).
-   **Default value**: `false`

### enableSyncInteractionsPref

-   **Field Type**: boolean
-   **Description**: Indicates whether the Sync Interactions with Einstein Activity Capture setting is enabled (`true`) or not (`false`).
-   **Default value**: `false`

### enableTimelinePref

-   **Field Type**: boolean
-   **Description**: Indicates whether the Timeline features are enabled for your organization (`true`) or not (`false`).
-   **Default value**: `false`

### enableWealthManagementAIPref

-   **Field Type**: boolean
-   **Description**: Indicates whether AI features for Wealth Management are enabled for your org (`true`) or not (`false`). When enabled, this feature provides AI-powered capabilities for wealth management including portfolio analysis, investment recommendations, risk assessment, and client insights. This field is available in API version 63.0 and later.
-   **Default value**: `false`

### loanApplicantAddressAutoCreation

-   **Field Type**: boolean
-   **Description**: Indicates whether automatic generation of loan applicant records for new residential loan applications that are associated with person accounts is enabled for your org. The default is `false`. This field is available in editions where Financial Services Cloud is enabled. Available in API version 51.0 and later.

### loanApplicantAutoCreation

-   **Field Type**: boolean
-   **Description**: Indicates whether automatic generation of loan applicant address records for new residential loan applications that are associated with person accounts is enabled for your org. The default is `false`. This field is available in editions where Financial Services Cloud is enabled. Available in API version 51.0 and later.

### rlaEditIfAccHasEdit

-   **Field Type**: boolean
-   **Description**: Indicates whether a user can edit a residential loan application only if they have edit access on the account (`true`) or not (`false`).
-   **Default value**: `false`

### showCollectionContactAndAccount

-   **Field Type**: boolean
-   **Description**: Indicates whether collection contact and account information is displayed in collection workflows (`true`) or not (`false`). This setting controls the visibility of contact and account details within the collections management interface.
-   **Default value**: `false`

### transformRBLtoDPE

-   **Field Type**: boolean
-   **Description**: Indicates whether you can convert RBL rules into Data Processing Engine definitions for faster calculations. The default is `false`.

## Declarative Metadata Sample Definition

The following is an example of a Industries.Settings metadata file.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <allowMultipleProducersToWorkOnSamePolicy>true</allowMultipleProducersToWorkOnSamePolicy>
    <enableAccessToMasterListOfCoverageTypes>false</enableAccessToMasterListOfCoverageTypes>
    <enableBlockResourceAvailabilityOrgPref>true</enableBlockResourceAvailabilityOrgPref>
    <enableCompliantDataSharingForAccount>true</enableCompliantDataSharingForAccount>
    <enableEinsteinDocReader>true</enableEinsteinDocReader>
    <enableEventManagementOrgPref>true</enableEventManagementOrgPref>
    <enableFSCInsuranceReport>false</enableFSCInsuranceReport>
    <enableInteractionSummaryPref>true</enableInteractionSummaryPref>
    <enableInteractionSummaryRoleHierarchy>true</enableInteractionSummaryRoleHierarchy>
    <enableManyToManyRelationships>true</enableManyToManyRelationships>
    <enableMortgageRlaTotalsOrgPref>true</enableMortgageRlaTotalsOrgPref>
    <enableMultiResourceOrgPref>true</enableMultiResourceOrgPref>
    <enableOverbookingOrgPref>true</enableOverbookingOrgPref>
    <enableRBLUsingCalcService>true</enableRBLUsingCalcService>
    <enableRecordRollup>true</enableRecordRollup>
    <enableReferralScoring>true</enableReferralScoring>
    <loanApplicantAddressAutoCreation>true</loanApplicantAddressAutoCreation>
    <loanApplicantAutoCreation>true</loanApplicantAutoCreation>
</IndustriesSettings>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Industries</members>
        <name>Settings</name>
    </types>
    <version>47.0</version>
</Package>
```

