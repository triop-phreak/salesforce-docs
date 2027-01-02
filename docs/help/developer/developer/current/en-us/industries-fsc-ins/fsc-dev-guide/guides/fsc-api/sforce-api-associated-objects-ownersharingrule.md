---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfb82c6c905f51d96d66d738d2997454dc0a7b282b13c7157938c357b4ac0538
title: StandardObjectNameOwnerSharingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-associated-objects-ownersharingrule.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3252842028ac00c67f9ef02f0d7f0360d6f95a9ca11de5b3c14fd0486b36f0e
products:
  - Financial Services
---

# `StandardObjectName`OwnerSharingRule

`StandardObjectName`OwnerSharingRule is the model for all owner sharing rule objects associated with standard objects. These objects represent a rule for sharing a standard object with users other than the owner.

The object name is variable and uses `StandardObjectName`OwnerSharingRule syntax. For example, ChannelProgramOwnerSharingRule is a rule for sharing a channel program with users other than the channel program owner. We list the available associated owner sharing rule objects at the end of this topic. For specific version information, see the standard object documentation.

**note:** To enable access to this object for your org, contact Salesforce customer support. However, we recommend that you instead use Metadata API to programmatically update owner sharing rules because it triggers automatic sharing rule recalculation. The [SharingRules](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_sharingrules.htm) Metadata API type is enabled for all orgs.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for ChannelProgramOwnerSharingRule, see the special access rules for ChannelProgram.

## Fields

### AccessLevel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Determines the level of access users have to records.
- **Possible values**:

  - `Read` (read only)
  - `Edit` (read/write)

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Description of the sharing rule. Maximum length is 1000 characters.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

### GroupId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the source group. Records that are owned by users in the source group trigger the rule to give access.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Label of the sharing rule as it appears in the UI. Maximum length is 80 characters.

### UserOrGroupId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the user or group that you are granting access to.

## Objects That Follow This Model

These objects follow the standard pattern for associated feed objects.

- ActionPlanOwnerSharingRule
- ActionPlanTemplateOwnerSharingRule
- ApplicationFormOwnerSharingRule
- ApplicationFormProductOwnerSharingRule
- AwardOwnerSharingRule
- BranchUnitOwnerSharingRule
- BrokerOfRecordOwnerSharingRule
- BusinessLicenseOwnerSharingRule
- ClaimOwnerSharingRule
- ClaimRecoveryOwnerSharingRule
- CommissionStatementOwnerSharingRule
- CommissionStatementLineItemOwnerSharingRule
- ContractGroupPlanGroupClassOwnerSharingRule
- CoverageTypeOwnerSharingRule
- CustomerPropertyOwnerSharingRule
- DisputeOwnerSharingRule
- DocumentChecklistItemOwnerSharingRule
- FinancialDealOwnerSharingRule
- FinancialDealPartyOwnerSharingRule
- FinancialDealProductOwnerSharingRule
- FinancialGoalOwnerSharingRule
- FinancialPlanOwnerSharingRule
- FlowOrchestrationInstRelaObjOwnerSharingRule
- GroupCensusOwnerSharingRule
- GroupCensusmemberPlanOwnerSharingRule
- GroupClassOwnerSharingRule
- InsContributionPlnGroupClsOwnerSharingRule
- InsPolicyBenefitEligibilityOwnerSharingRule
- InsuranceContractOwnerSharingRule
- InsuranceContributionPlanOwnerSharingRule
- InsurancePolicyAssetOwnerSharingRule
- InsurancePolicyOwnerSharingRule
- InsuranceRatePlanOwnerSharingRule
- InteractionOwnerSharingRule
- InteractionSummaryOwnerSharingRule
- LoanApplicantDeclarationOwnerSharingRule
- LoanApplicantEmploymentOwnerSharingRule
- LoanApplicantIncomeOwnerSharingRule
- LoanApplicantOwnerSharingRule
- LoanApplicationAssetOwnerSharingRule
- LoanApplicationLiabilityOwnerSharingRule
- PartyCertifiedCapacityOwnerSharingRule
- PaymentRequestOwnerSharingRule
- PersonEducationOwnerSharingRule
- PersonLifeEventOwnerSharingRule
- ProducerOwnerSharingRule
- ProducerPolicyAssignmentOwnerSharingRule
- ProducerSplitArngLineItemOwnerSharingRule
- ProducerSplitArrangementOwnerSharingRule
- ProducerSplitAssignmentOwnerSharingRule
- ProducerSplitRoleAssignmentOwnerSharingRule
- ProductCoverageOwnerSharingRule
- ResidentialLoanApplicationOwnerSharingRule
- SecuritiesHoldingOwnerSharingRule
- Surcharge
- UserFinancialAuthorityOwnerSharingRule
- WorkerCompCoverageClassOwnerSharingRule
