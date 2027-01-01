---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80395be341802ce386c253c18d4689386a0c010e26bfccc08d23c4971f67d96a
title: Benefit Application Review Flow Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_benefit_application_review_flow_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_benefit_application_review_flow_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab9fe888aa4587bfd0589f32366b36a63ea743081301968e2608099fe53b522e
description: Review the Omnistudio components that Public Sector uses in the benefit application review guided flow.
products:
  - Public Sector
release: "264"
---
# Benefit Application Review Flow Components

Review the Omnistudio components that Public Sector uses in the benefit application review guided flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

   
| Component | Type | Description | Invoked Components |
| --- | --- | --- | --- |
| BenefitManagement/CaseworkerGuidedFlow - Caseworker Guided Flow | Omniscript | Enables caseworkers to review submitted applications, check benefit eligibility, and assign or adjust benefits. | 
Omnistudio Integration Procedure

- ChangeOfCircumstances/FetchCurrentBenefitAssignment - FetchCurrentBenefitAssignments

Omnistudio Data Mappers

- FetchesSubmittedApplicationURL
- PSSFetchIndividualApplicationStatus
- PSSGetParentIA

Omnistudio Flexcards

- PSSShowApplicationSummaryAndActions
- PSSReviewApplication
- PSSConfirmAndReturnApplication
- PSSBMAcceptApplication
- PSSBenefitAssignmentsListForRecert
- PSSBenefitAssignmentAdjustmentDetails
- PSSNewBenefitAssignmentAdjustmentDetails





 |
| PSSShowApplicationSummaryAndActions | Omnistudio Flexcard | Shows a summary of a submitted application and the actions available to a caseworker. | 

Omnistudio Integration Procedures

- BenefitManagement/ApplictionSummaryCaseWorkerGuidedFlow - ApplictionSummaryCaseWorkerGuidedFlow
- BenefitManagement/FetchApplicationSummaryInformation - FetchApplicationSummaryInformation
- BenefitManagement/DetermineEligibleBenefitAmount - Determine Eligible Benefit Amount
- BenefitManagement/FetchPartyExpenses - FetchPartyExpenses

Omnistudio Data Mappers

- PSSFetchBenefitAssignmentFromIndividualApplication
- PSSFetchCurrentBenefitAssignmentAdjustments
- PSSFetchPublicApplicationParticipants
- PSSFetchPrivilegedParticipants
- PSSFetchHouseholdIncome
- PSSFetchAssessmentId
- PSSAssignGenericNamesToResponseNode
- PSSFetchApplicationSubmissionDate
- PSSFetchPartyExpense
- PSSGetParentIA
- PSSFetchIndividualApplicationStatus





 |
| PSSReviewApplication | Omnistudio Flexcard | Shows the Review Application title bar and gives caseworkers the option to return an application. | 

Omnistudio Integration Procedure

BenefitManagement/FetchApplicationStatusAndAssignmentInfo - FetchApplicationStatusAndAssignmentInfo



 |
| PSSConfirmAndReturnApplication | Omnistudio Flexcard | Lets caseworkers confirm that they want to return an application. | 

Omnistudio Integration Procedure

BenefitManagement/UpdateAndReturnIndividualApplicationStatus - UpdateAndReturnIndividualApplicationStatus



 |
| PSSBMAcceptApplication | Omnistudio Flexcard | Lets caseworkers confirm that they want to accept an application. | 

Omnistudio Integration Procedures

- ChangeOfCircumstances/UpsertRecordsForCoC - UpsertRecordsForCoC
- ChangeOfCircumstances/DetermineEligibleBenefitAmount - Determine Eligible Benefit Amount

Omnistudio Data Mappers

- PSSFetchAssessmentId
- PSSCoCAssignGenericNamesToResponseNode
- PSSFetchApplicationSubmissionDate
- PSSFetchParentIndividualApplicationForCoCType
- PSSGetHouseholdAccountIdForIA
- PSSUpsertPersonDisability
- PSSUpsertAccountAndPublicApplicationParticipant
- PSSFetchPersonDisability
- PSSGetContactIDFromPersonAccount
- PSSUpsertContactProfile
- PSSFetchACRforHouseholdMember
- PSSRemoveMember
- PSSUpsertAccountContactRelation
- PSSUpsertPartyIncome
- PSSFetchExistingPartyIncome
- PSSExpCloudNewDocumentChecklistItem
- PSSCoCDeletePartyIncomeRecords
- FetchBAFromRecertIA
- PSSFetchBenefitFromBA
- PSSUpsertRecertBADueDate

Expression Set

PSSExpCloud\_MemberBenefitEligibility



 |
| PSSBenefitAssignmentsListForRecert | Omnistudio Flexcard | Shows details of previously created benefit assignment and benefit assignment adjustment records and lets a caseworker adjust the amount of benefits assigned to constituents. | 

Omnistudio Integration Procedures

- Recertification/FetchCurrentBenefitAssignments - FetchCurrentBenefitAssignments
- Recertification/FindEligibleEntitlementAmount - Find Eligible Entitlement Amount Recertification
- ChangeOfCircumstances/PSSCreateBenefitAssignmentAdjustment - PSSCreateBenefitAssignmentAdjustment
- ChangeOfCircumstances/DetermineNewEntitledAmount - Determine New Entitled Amount
- BenefitManagement/FetchCurrentBenefits - FetchCurrentBenefits
- BenefitManagement/FetchPartyExpenses - FetchPartyExpenses
- BenefitManagement/DetermineEligibleBenefitAmount - Determine Eligible Benefit Amount

Omnistudio Data Mappers

- PSSFetchBenefitAssignmentFromIndividualApplication
- PSSFetchCurrentBenefitAssignmentAdjustments
- PSSGetParentIA
- PSSFetchIndividualApplicationStatus
- PSSFetchPublicApplicationParticipants
- PSSFetchPrivilegedParticipants
- PSSFetchHouseholdIncome
- PSSFetchParentIndividualApplicationForCoCType
- PSSFetchAssessmentId
- PSSAssignGenericNamesToResponseNode
- PSSCoCAssignGenericNamesToResponseNode
- PSSFetchCurrentBenefits
- PSSFetchOtherBenefitEnrolleeName
- PSSFetchApplicationSubmissionDate
- PSSFetchPartyExpense
- PSSUpdateIndividualApplicationStatus

Expression Set

PSSExpCloud\_CalculateBenefitAmount



 |
| PSSBenefitAssignmentAdjustmentDetails | Omnistudio Flexcard | Shows the details of a benefit assignment adjustment related to a benefit assignment. |   |
| PSSNewBenefitAssignmentAdjustmentDetails | Omnistudio Flexcard | Lets a caseworker create a benefit assignment adjustment. | 

Omnistudio Integration Procedures

- ChangeOfCircumstances/PSSCreateBenefitAssignmentAdjustment - PSSCreateBenefitAssignmentAdjustment

- BenefitManagement/DetermineBenefitAssignmentAdjustmentLogs - Determine Benefit Assignment Adjustment Logs

Omnistudio Data Mappers

- PSSFetchBenefitProgram
- PSSCreateBenefitAssignmentAdjustment





 |