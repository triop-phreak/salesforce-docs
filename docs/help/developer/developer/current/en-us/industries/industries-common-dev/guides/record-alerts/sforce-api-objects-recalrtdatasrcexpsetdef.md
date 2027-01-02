---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b082b349c7f4187fb2c810ebbbcd9cc33fbb454699966af072ec609adc179b1
title: RecAlrtDataSrcExpSetDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/sforce-api-objects-recalrtdatasrcexpsetdef.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-recalrtdatasrcexpsetdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f547ddb4019c1121da0be526b29c701560164660918fcdcba9d4d07b18fc311
products:
  - Industry Solutions
---

# RecAlrtDataSrcExpSetDef

Represents information about the data source for a record alert and the association with an expression set definition. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: A unique name of a record alert expression set definition

### ExpressionSetDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The expression set definition that's associated with the data source of a record alert.

  This field is a relationship field.

- **Relationship Name**: ExpressionSetDefinition
- **Relationship Type**: Lookup
- **Refers To**: ExpressionSetDefinition

### ExpressionSetObject

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the name of the object that's related to the expression set.
- **Possible values**:

  - `Account`
  - `AccountBrand`—Account Brand
  - `AccountParticipant`—Account Participant
  - `ActionPlan`—Action Plan
  - `Activity`
  - `Address`
  - `AppFormProductParticipant`—Application Form Product Participant
  - `Applicant`
  - `ApplicationActionItem`—Application Action Item
  - `ApplicationForm`—Application Form
  - `ApplicationFormEvaluation`—Application Form Evaluation
  - `ApplicationFormParticipant`—Application Form Participant
  - `ApplicationFormProduct`—Application Form Product
  - `ApplicationFormProductDev`—Application Form Product Deviation
  - `ApplicationFormProductFee`—Application Form Product Fee
  - `ApplicationFormProductProposal`—Application Form Product Proposal
  - `Asset`
  - `AssetRelationship`—Asset Relationship
  - `AssociatedLocation`—Associated Location
  - `AsyncOperationTracker`—Async Operation Tracker
  - `AttributeAdjustmentCondition`—Attribute Adjustment Condition
  - `AttributeBasedAdjRule`—Attribute Based Adjustment Rule
  - `AttributeBasedAdjustment`—Attribute Based Adjustment
  - `AttributeCategory`—Attribute Category
  - `AttributeCategoryAttribute`—Attribute Category Attribute
  - `AttributeDefinition`—Attribute Definition
  - `AttributePicklist`—Attribute Picklist
  - `AttributePicklistValue`—Attribute Picklist Value
  - `AuthFormRequestRecord`—Authorizable Form Request Record
  - `AuthorizationForm`—Authorization Form
  - `AuthorizationFormConsent`—Authorization Form Consent
  - `AuthorizationFormDataUse`—Authorization Form Data Use
  - `AuthorizationFormText`—Authorization Form Text
  - `AuthorizedInsuranceLine`—Authorized Insurance Line
  - `Award`
  - `Banker`
  - `BranchUnit`—Branch Unit
  - `BranchUnitBusinessMember`—Branch Unit Business Member
  - `BranchUnitCustomer`—Branch Unit Customer
  - `BranchUnitRelatedRecord`—Branch Unit Related Record
  - `BundleBasedAdjustment`—Bundle Based Adjustment
  - `BusinessBrand`—Business Brand
  - `BusinessLicense`—Business License
  - `BusinessMilestone`—Business Milestone
  - `BusinessProfile`—Business Profile
  - `CalcMatrixColumnRange`—Decision Matrix Column Range
  - `CalcProcStepRelationship`—Expression Set Step Relationship
  - `CalculationMatrix`—Decision Matrix
  - `CalculationMatrixColumn`—Decision Matrix Column
  - `CalculationMatrixRow`—Decision Matrix Row
  - `CalculationMatrixVersion`—Decision Matrix Version
  - `CalculationProcedure`—Calculation Procedure
  - `CalculationProcedureStep`—Calculation Procedure Step
  - `CalculationProcedureVariable`—Calculation Procedure Variable
  - `CalculationProcedureVersion`—Calculation Procedure Version
  - `Case`
  - `CaseParticipant`—Case Participant
  - `Claim`
  - `ClaimCoverage`—Claim Coverage
  - `ClaimItem`—Claim Item
  - `ClaimParticipant`—Claim Participant
  - `ClaimPaymentSummary`—Claim Payment Summary
  - `ClaimTeamMember`—Claim Team Member
  - `CodeSet`—Code Set
  - `CodeSetBundle`—Code Set Bundle
  - `CommSubscription`—Communication Subscription
  - `CommSubscriptionChannelType`—Communication Subscription Channel Type
  - `CommSubscriptionConsent`—Communication Subscription Consent
  - `CommSubscriptionTiming`—Communication Subscription Timing
  - `ComplianceControl`—Compliance Control
  - `ComplianceProcedure`—Compliance Procedure
  - `ComplianceProcedureVersion`—Compliance Procedure Version
  - `Contact`
  - `ContactPointAddress`—Contact Point Address
  - `ContactPointConsent`—Contact Point Consent
  - `ContactPointEmail`—Contact Point Email
  - `ContactPointPhone`—Contact Point Phone
  - `ContactPointTypeConsent`—Contact Point Type Consent
  - `ContactRequest`—Contact Request
  - `ContentVersion`—Content Version
  - `Contract`
  - `CustomObjectParticipant`—Participant
  - `Customer`
  - `CustomerProperty`—Customer Property
  - `DataUseLegalBasis`—Data Use Legal Basis
  - `DataUsePurpose`—Data Use Purpose
  - `DelegatedAccount`—External Managed Account
  - `Deviation`
  - `DistributorAuthorization`—Distributor Authorization
  - `DocChkItemValidatedTarget`—Document Checklist Item Validated Target
  - `DocumentChecklistItem`—Document Checklist Item
  - `DocumentDecisionRequirement`—Document Decision Requirement
  - `DuplicateRecordItem`—Duplicate Record Item
  - `DuplicateRecordSet`—Duplicate Record Set
  - `EmailMessage`—Email Message
  - `EngagementChannelType`—Engagement Channel Type
  - `Event`
  - `ExpressionSet`—Expression Set
  - `ExpressionSetVersion`—Expression Set Version
  - `FinancialGoal`—Financial Goal
  - `FinancialGoalFunding`—Financial Goal Funding
  - `FinancialGoalParty`—Financial Goal Party
  - `FinancialPlan`—Financial Plan
  - `FlowOrchestrationInstRelaObj`—Flow Orchestration Instance Related Obj
  - `FlowOrchestrationInstance`—Orchestration Run
  - `FlowOrchestrationStageInstance`—Orchestration Stage Run
  - `FlowOrchestrationStepInstance`—Orchestration Step Run
  - `FlowOrchestrationWorkItem`—Orchestration Work Item
  - `ForecastingCustomData`—Forecasting Custom Data
  - `ForecastingItem__hd`—Forecasting Item (Historical)
  - `Idea`
  - `IdentityDocument`—Identity Document
  - `Image`
  - `IndexRate`—Index Rate
  - `Individual`
  - `InfoAuthRequestForm`—Info Authorization Request Form
  - `InfoAuthorizationRequest`—Info Authorization Request
  - `InformationVerification`—Information Verification
  - `InsPolicyTransactionDetail`—Insurance Policy Transaction Detail
  - `InsurancePolicy`—Insurance Policy
  - `InsurancePolicyAsset`—Insurance Policy Asset
  - `InsurancePolicyCoverage`—Insurance Policy Coverage
  - `InsurancePolicyParticipant`—Insurance Policy Participant
  - `InsurancePolicySurcharge`—Insurance Policy Surcharge
  - `InsurancePolicyTransaction`—Insurance Policy Transaction
  - `InsuranceProfile`—Insurance Profile
  - `Lead`
  - `LegalEntity`—Legal Entity
  - `LoanApplicant`—Loan Applicant
  - `LoanApplicantAddress`—Loan Applicant Address
  - `LoanApplicantAsset`—Loan Applicant Asset
  - `LoanApplicantDeclaration`—Loan Applicant Declaration
  - `LoanApplicantEmployment`—Loan Applicant Employment
  - `LoanApplicantIncome`—Loan Applicant Income
  - `LoanApplicantLiability`—Loan Applicant Liability
  - `LoanApplicationAsset`—Loan Application Asset
  - `LoanApplicationFinancial`—Loan Application Financial
  - `LoanApplicationLiability`—Loan Application Liability
  - `LoanApplicationProperty`—Loan Application Property
  - `LoanApplicationTitleHolder`—Loan Application Title Holder
  - `Location`
  - `LocationTrustMeasure`—Location Trust Measure
  - `MultipartyInfoAuthRequest`—Multiparty Information Authorization Request
  - `OmniDataPack`—Omni DataPack
  - `OmniDataTransform`—Omni Data Transformation
  - `OmniDataTransformItem`—Omni Data Transformation Item
  - `OmniESignatureTemplate`—Omni Electronic Signature Template
  - `OmniProcess`—Omni Process
  - `OmniProcessCompilation`—Omni Process Compilation
  - `OmniProcessElement`—Omni Process Element
  - `OmniProcessTransientData`—Omni Process Transient Data
  - `OmniScriptSavedSession`—OmniScript Saved Session
  - `OmniUiCard`—Omni UI Card
  - `Opportunity`
  - `OpportunityContactRole`—Opportunity Contact Role
  - `OpportunityLineItem`—Opportunity Product
  - `Order`
  - `OrderItem`—Order Product
  - `PartyConsent`—Party Consent
  - `PartyCreditProfile`—Party Credit Profile
  - `PartyExpense`—Party Expense
  - `PartyFinancialLiability`—Party Financial Liability
  - `PartyFinclLiabAddlBrwr`—Party Fincl Liability Addl Borrower
  - `PartyIdentityVerification`—Party Identity Verification
  - `PartyIdentityVerificationStep`—Party Identity Verification Step
  - `PartyIncome`—Party Income
  - `PartyProfile`—Party Profile
  - `PartyProfileAddress`—Party Profile Address
  - `PartyProfileParticipant`—Party Profile Participant
  - `PartyProfileRisk`—Party Profile Risk
  - `PartyScreeningStep`—Party Screening Step
  - `PartyScreeningSummary`—Party Screening Summary
  - `PaymentMandate`—Payment Mandate
  - `PersonEducation`—Person Education
  - `PersonEmployment`—Person Employment
  - `PersonLifeEvent`—Person Life Event
  - `Pricebook2`—Price Book
  - `PricebookEntry`—Price Book Entry
  - `ProcessException`—Process Exception
  - `Producer`
  - `ProducerCommission`—Producer Commission
  - `Product2`—Product
  - `ProductAttributeDefinition`—Product Attribute Definition
  - `ProductCatalog`—Catalog
  - `ProductCategory`—Category
  - `ProductCategoryDisqual`—Product Category Disqualification
  - `ProductCategoryProduct`—Product Category Product
  - `ProductCategoryQualification`—Product Category Qualification
  - `ProductClassification`—Product Classification
  - `ProductClassificationAttr`—Product Classification Attribute
  - `ProductComponentGroup`—Product Component Group
  - `ProductComponentGrpOverride`—Product Component Group Override
  - `ProductDisqualification`—Product Disqualification
  - `ProductFee`—Product Fee
  - `ProductListRate`—Product List Rate
  - `ProductQualification`—Product Qualification
  - `ProductRelComponentOverride`—Product Related Component Override
  - `ProfileSkill`—Skill
  - `ProfileSkillEndorsement`—Endorsement
  - `ProfileSkillUser`—Skill User
  - `PublicComplaint`—Public Complaint
  - `QuickText`—Quick Text
  - `RajAppForm__c`—RajAppForm
  - `ReceivedDocument`—Received Document
  - `ReceivedDocumentType`—Received Document Type
  - `Recommendation`
  - `RecordAction`
  - `RecordAggregationResult`—Record Aggregation Result
  - `RecordAlert`—Record Alert
  - `ResidentialLoanApplication`—Residential Loan Application
  - `RevenueAsyncOperation`—Revenue Async Operation
  - `RevenueTransactionErrorLog`—Revenue Transaction Error Log
  - `Scorecard`
  - `ScorecardAssociation`—Scorecard Association
  - `ScorecardMetric`—Scorecard Metric
  - `SecuritiesHolding`—Securities Holding
  - `Seller`
  - `SocialPersona`—Social Persona
  - `SocialPost`—Social Post
  - `Solution`
  - `TagCategory`—Tag Category
  - `Task`
  - `User`
  - `UserProvisioningRequest`—User Provisioning Request
  - `WorkBadge`—Badge Received
  - `WorkBadgeDefinition`—Badge
  - `WorkOrder`—Work Order
  - `WorkOrderLineItem`—Work Order Line Item
  - `WorkThanks`—Thanks
  - `WorkerCompCoverageClass`—Worker Compensation Coverage Class
  - `devopsimpkg13__DRBatchQueue__c`—Vlocity Omnistudio Data Mapper Batch Queue
  - `devopsimpkg13__DRBulkData__c`—Omnistudio Data Mapper Bulk Data
  - `devopsimpkg13__Interface_DRGeneric__c`—Vlocity Omnistudio Data Mapper Object Interface
  - `devopsimpkg13__PDFTronEncryptionKey__mdt`—PDFTron Encryption Key
  - `devopsimpkg13__TestResult__c`—Test Result
  - `devopsimpkg13__VlocityDataPack__c`—Vlocity DataPack Object
  - `devopsimpkg13__VlocityDocuSignTemplate__c`—Vlocity DocuSign Template
  - `devopsimpkg13__VlocityErrorLogEntry__c`—Vlocity Error Log Entry
  - `devopsimpkg13__VlocityScheduledJob__c`—Vlocity Scheduled Job
  - `devopsimpkg13__VlocityTrackingEntry__c`—Vlocity Tracking Entry

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the record alert data source is active (true) or not (false).
- **Default value**: `false`

### Language

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The language of the expression set definition
- **Possible values**:

  - `da`—Danish
  - `de`—German
  - `en_US`—English
  - `es`—Spanish
  - `es_MX`—Spanish (Mexico)
  - `fi`—Finnish
  - `fr`—French
  - `it`—Italian
  - `ja`—Japanese
  - `ko`—Korean
  - `nl_NL`—Dutch
  - `no`—Norwegian
  - `pt_BR`—Portuguese (Brazil)
  - `ru`—Russian
  - `sv`—Swedish
  - `th`—Thai
  - `zh_CN`—Chinese (Simplified)
  - `zh_TW`—Chinese (Traditional)

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: A unique name of a record alert data source expression set definition.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: A namespace prefix associated with this object.

### RecordAlertDataSourceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The data source of the record alert that's associated with an expression set.

  This field is a relationship field.

- **Relationship Name**: RecordAlertDataSource
- **Relationship Type**: Lookup
- **Refers To**: RecordAlertDataSource
