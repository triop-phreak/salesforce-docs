---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90339c2433054a4523f09cda67d5639d3682a0209c005c1486ed43512649eb2d
title: StandardObjectNameShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-associated-objects-share.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 562a5ddd969614c7b2f8ae623ff560e81431db96901b38875169501c13985884
products:
  - Financial Services
---

# `StandardObjectName`Share

`StandardObjectName`Share is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.

The object name is variable and uses `StandardObjectName`Share syntax. For example, AccountBrandShare is a sharing entry on an account brand. We list the available associated share objects at the end of this topic. For specific version information, see the standard object documentation.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountBrandShare, see the special access rules for AccountBrand.

## Fields

### AccessLevel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The level of access allowed.
- **Possible values**:

  - `All` (owner)
  - `Edit` (read/write)
  - `Read` (read only)

### ParentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the parent record.

### RowCause

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Reason that the sharing entry exists.

### UserOrGroupId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the user or group that has been given access to the object.

## Objects That Follow This Model

These objects follow the standard pattern for associated feed objects.

- ApplicationActionItemShare
- ApplicationFormShare
- ActionPlanShare
- ActionPlanTemplateShare
- ApplicationFormProductShare
- ApplicationFormShare
- AuthorizationFormConsentShare
- AuthorizationFormShare
- AwardShare
- BankerShare
- BranchUnitShare
- BrokerOfRecordShare
- BusinessLicenseShare
- ClaimRecoveryShare
- ClaimShare
- CommissionStatementShare
- CommissionStatementLineItemShare
- ContractGroupPlanGroupClassShare
- CoverageTypeShare
- CustomerPropertyShare
- CustomObjectParticipantShare
- DataUsePurposeShare
- DisputeShare
- DocumentChecklistItemShare
- FinancialDealShare
- FinancialDealPartyShare
- FinancialDealProductShare
- FinancialGoalShare
- FinancialPlanShare
- FinancialSecurityShare
- FinAssetPortfolioTgtAllocShare
- FlowOrchestrationInstRelaObjShare
- GroupCensusShare
- GroupCensusMemberPlanShare
- GroupClassShare
- IndexRateShare
- InfoAuthorizationRequestShare
- InsContributionPlnGroupClsShare
- InsPlcyLimitTracking
- InsuranceContractShare
- InsuranceContributionPlanShare
- InsurancePolicyAssetShare
- InsPolicyBenefitEligibilityShare
- InsurancePolicyShare
- InsuranceRatePlanShare
- InteractionShare
- InteractionSummaryShare
- LoanApplicantDeclarationShare
- LoanApplicantEmploymentShare
- LoanApplicantIncomeShare
- LoanApplicantShare
- LoanApplicationAssetShare
- LoanApplicationLiabilityShare
- MultipartyInfoAuthRequestShare
- PartyCertifiedCapacityShare
- PartyExpenseShare
- PartyIdentityVerificationShare
- PartyProfileShare
- PartyProfileAddressShare
- PartyProfileRiskShare
- PartyScreeningSummaryShare
- PaymentRequestShare
- PersonEducationShare
- PersonLifeEventShare
- ProdtAttrMappedScope
- ProdtAttrScope
- ProducerSplitArngLineItemShare
- ProducerSplitAssignmentShare
- ProducerSplitRoleAssignmentShare
- ProducerPolicyAssignmentShare
- ProducerSplitArrangementShare
- ProducerShare
- ProductCoverageShare
- ProductFeeShare
- ProductListRateShare
- RecordAlertShare
- ResidentialLoanApplicationShare
- SecuritiesHoldingShare
- Surcharge
- TagCategoryShare
- UserFinancialAuthorityShare
- WorkerCompCoverageClassShare
