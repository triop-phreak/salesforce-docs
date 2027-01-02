---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2de6b19afb9c67b2573f550cf7cc219fc3fc5174f4cb87773211eb52b7dfcd35
title: StandardObjectNameHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-associated-objects-history.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef45e1b8a80629d3ecba852ad5039c5cafba181080a03812e3be8a584cede9e9
products:
  - Financial Services
---

# `StandardObjectName`History

`StandardObjectName`History is the model for all history objects associated with standard objects. These objects represent the history of changes to the values in the fields of a standard object.

The object name is variable and uses `StandardObjectName`History syntax. For example, AccountHistory represents the history of changes to the values of an account record’s fields. We list the available associated history objects at the end of this topic. For specific version information, see the documentation for the standard object.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountHistory, see the special access rules for Account.

## Fields

### `StandardObjectName`Id

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: ID of the standard object.

### DataType

- **Type**: picklist
- **Properties**: Filter, Group, Nilable, Restricted picklist, Sort
- **Description**: Data type of the field that was changed.

### Field

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: Name of the field that was changed.

### NewValue

- **Type**: anyType
- **Properties**: Nillable, Sort
- **Description**: New value of the field that was changed.

### OldValue

- **Type**: anyType
- **Properties**: Nillable, Sort
- **Description**: Old value of the field that was changed.

## Objects That Follow This Model

These objects follow the standard pattern for associated feed objects.

- AccountParticipantHistory
- AppFormProductParticipantHistory
- ApplicationActionItemHistory
- ApplicantHistory
- ApplicationFormHistory
- ApplicationFormParticipantHistory
- ApplicationFormProductHistory
- ApplicationFormProductFeeHistory
- ApplicationFormProductProposalHistory
- ApplicationFormSellerItemHistory
- AuthFormRequestRecordHistory
- AuthorizationFormConsentHistory
- AuthorizationFormHistory
- AuthorizationFormTextHistory
- AwardHistory
- BankerHistory
- BatchJobHistory
- BatchJobPartFailedRecordHistory
- BatchJobPartHistory
- BranchUnitHistory
- BranchUnitBusinessMemberHistory
- BranchUnitCustomerHistory
- BrokerOfRecordHistory
- BusinessLicenseHistory
- BusinessMilestoneHistory
- BusinessProfileHistory
- ClaimCaseHistory
- ClaimHistory
- ClaimItemHistory
- ClaimItemRelatedObject
- ClaimParticipantHistory
- ClaimPayoutPlanHistory
- ClaimRecoveryHistory
- ClaimTeamMemberHistory
- CmsnProcUsageTrackingHistory
- CommissionStatementHistory
- CommissionStatementLineItemHistory
- ContractGroupPlanHistory
- ContractGroupPlanGroupClassHistory
- CoverageTypeHistory
- CustomerPropertyHistory
- CustomObjectParticipantHistory
- DataUsePurposeHistory
- DisputeHistory
- DisputeItemHistory
- DocChkItemValidatedTargetHistory
- DocumentCategoryHistory
- FlowOrchestrationInstRelaObjHistory
- DocumentChecklistItemHistory
- FinancialDealInteractionHistory
- FinancialDealAssetHistory
- FinancialDealBidHistory
- FinancialDealParticipantHistory
- FinancialDealPartyHistory
- FinancialDealProductHistory
- FinancialGoalHistory
- FinancialPlanHistory
- FinancialSecurityHistory
- FinAssetPortfolioTgtAllocHistory
- FinclDealInteractionSummaryHistory
- GroupCensusHistory
- GroupCensusMemberHistory
- GroupCensusMemberPlanHistory
- GroupClassHistory
- GroupClassContributionHistory
- GrpCensusGrpClassSummary
- IndexRateHistory
- InfoAuthorizationRequestHistory
- InfoAuthRequestFormHistory
- InsBnftEligDefinitionHistory
- InsContributionPlnGroupClsHistory
- InsContributionPlnLineItemHistory
- InsPlcyLimit
- InsPlcyLimitTracking
- InsPolicyAssetRelatedObj
- InsPolicyBenefitEligibilityHistory
- InsPolicyCoverageBenefitHistory
- InsPolicyCoverageNetworkHistory
- InsPolicyCvrRelatedObj
- InsPolicyPtcpRelatedObj
- InsPolicyRelatedObject
- InsPolicyTransactionDetailHistory
- InsuranceClaimAssetHistory
- InsuranceContractHistory
- InsuranceContributionPlanHistory
- InsurancePolicyAssetHistory
- InsurancePolicyCoverageHistory
- InsurancePolicyHistory
- InsurancePolicyMemberAssetHistory
- InsurancePolicyParticipantHistory
- InsuranceProfileHistory
- InsuranceRatePlanHistory
- InsuranceRatePlanCommissionHistory
- InsuranceRatePlanLineItemHistory
- InteractionRelatedAccountHistory
- InteractionSumDiscussedAccountHistory
- LoanApplicantAddressHistory
- LoanApplicantAssetHistory
- LoanApplicantDeclarationHistory
- LoanApplicantEmploymentHistory
- LoanApplicantHistory
- LoanApplicantIncomeHistory
- LoanApplicantLiabilityHistory
- LoanApplicationAssetHistory
- LoanApplicationFinancialHistory
- LoanApplicationLiabilityHistory
- LoanApplicationPropertyHistory
- LoanApplicationTitleHolderHistory
- MultipartyInfoAuthRequestHistory
- PartyCertifiedCapacityHistory
- PartyExpenseHistory
- PartyIdentityVerificationHistory
- PartyIdentityVerificationStepHistory
- PartyProfileHistory
- PartyProfileAddressHistory
- PartyProfileParticipantHistory
- PartyProfileRiskHistory
- PartyScreeningStepHistory
- PartyScreeningSummaryHistory
- PaymentRequestHistory
- PaymentRequestLineHistory
- PersonEducationHistory
- PersonLifeEventHistory
- ProdtAttrMappedScope
- ProdtAttrScope
- ProducerHistory
- ProducerPolicyAssignmentHistory
- ProducerSplitArngLineItemHistory
- ProducerSplitArrangementHistory
- ProducerSplitAssignmentHistory
- ProducerSplitRoleAssignmentHistory
- ProducerRelationshipHistory
- ProductCoverageHistory
- ProductFeeHistory
- ProductListRateHistory
- ProductSurcharge
- QuoteLineItemGroupClassHistory
- RecordAlertHistory
- ResidentialLoanApplicationHistory
- SecuritiesHoldingHistory
- Surcharge
- TagCategoryHistory
- UserFinancialAuthority
- WorkerCompCoverageClassHistory
