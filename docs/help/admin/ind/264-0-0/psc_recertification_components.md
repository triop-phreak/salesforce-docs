---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2579b0459bf64481f9896d85131abc411d902001412fec8b815f9b34e03df8b8
title: Benefit Recertification Flow Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recertification_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recertification_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae40d62bc95243e24ead28f2c4fb229c3273e0ef226a400bb50e46b468bd8a19
description: Review the Omnistudio components that Public Sector uses in the benefit recertification flow.
products:
  - Public Sector
release: "264"
---
# Benefit Recertification Flow Components

Review the Omnistudio components that Public Sector uses in the benefit recertification flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

   
| Component | Type | Description | Invoked Components |
| --- | --- | --- | --- |
| Recertification/Application - ApplyForRecertification | Omniscript | Enables constituents to review and update their information, and apply to recertify for a benefit that they receive. | 
Omnistudio Integration Procedures

- ChangeOfCircumstances/UpdateHouseHoldMemberDetails - Update HouseHold Member Details
- Recertification/HouseholdIncome - Recertify Household Income
- ChangeOfCircumstances/SignatureCapture - SignatureCapture
- ChangeOfCircumstances/ApplicationSubmissionConfirmation - ApplicationSubmissionConfirmation
- ChangeOfCircumstances/ModifyReturnedIndividualApplication - ModifyReturnedIndividualApplication
- Recertification/CreateIndividualApplicationAndRelatedRecords - CreateIndividualApplicationAndRelatedRecords

Omnistudio Data Mappers

- PSSFetchReturnedToApplicantStatus
- PSSFetchIndividualApplicationStatus
- PSSCheckUserType
- PSSExpCloudGetPersonAccountIDOfApplicant
- PSSReportChangeCreatePARFromAssessment

Omnistudio Flexcards

Flexcards that show the household member details in the Application Review step:

- PSSCoCShowUpdatedHouseholdDetails
- PSSCoCShowUpdatedHouseholdDetailsEmptyState
- PSSCoCShowRemovedHouseholdDetails
- PSSCoCShowCurrentHouseholdDetails
- PSSCoCShowCurrentHouseholdDetailsEmptyState

Flexcards that show the household income information in the Application Review step:

- PSSCoCShowUpdatedHouseholdIncomeDetails
- PSSCoCShowUpdatedHouseholdIncomeDetailsEmptyState
- PSSCoCShowRemovedHouseholdIncomeDetails
- PSSCoCShowCurrentHouseholdIncomeDetails
- PSSCoCShowCurrentHouseholdIncomeDetailsEmptyState

Fillable PDF Template

LiheapApplicationWithPeriodicIncomeDetails.pdf



 |
| ChangeOfCircumstances/UpdateHouseHoldMemberDetails - Update HouseHold Member Details | Omniscript | Enables constituents to review and update the details of their household members. | 

Omnistudio Integration Procedure

ChangeOfCircumstances/GetHouseHoldMemberDetailsByHeadOfHouseholdId - GetHouseHoldMemberDetailsByHeadOfHouseholdId

Omnistudio Data Mappers

- PSSBMTransformToAddMemberAction
- PSSEXPExtractPARs
- PSSExpTransformMemberDetailsArray
- PSSGetMembersFromPersonACR





 |
| Recertification/HouseholdIncome - Recertify Household Income | Omniscript | Enables constituents to review and update their household income information. | 

Omnistudio Integration Procedure

ChangeOfCircumstances/UpdateHouseholdIncomeList - UpdateHouseholdIncomeList

Omnistudio Data Mappers

- PSSCoCFetchIncomeDetailsByUser
- PSSCoCSeparateRemovedMemberIncome
- PSSExpPopulateDocIDFromObject

Apex Class

TransformIncomeRecords



 |
| ChangeOfCircumstances/SignatureCapture - SignatureCapture | Omniscript | Lets constituents acknowledge the information that they’re about to submit in their recertification application. |   |
| ChangeOfCircumstances/ApplicationSubmissionConfirmation - ApplicationSubmissionConfirmation | Omniscript | Confirms to constituents that they’ve submitted the recertification application and shows them the application ID. |   |