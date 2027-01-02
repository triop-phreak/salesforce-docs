---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acdb5e9e8b701aca6207d909ff91c3067bceb4924fa8a89ede85a0704c6cf33e
title: Coverage Benefit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-coveragebenefitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-coveragebenefitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f995779ee1586645bace211db986ba391f5fb07d211823d24b0590e6a48372d8
products:
  - Data 360
---
# Coverage Benefit DMO

## Object Properties

**Object API Name:** `ssot__CoverageBenefit__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **MemberPlanId** has a FOREIGNKEY relationship with the [Member Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-memberplandmo-dmo.md) `Id` field.
- **MemberId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **StatusCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **OutcomeStatusCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **FinalCoverageStatusCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.


## Fields

- [BenefitInformationText](#benefitinformationtext)
- [BenefitNotes](#benefitnotes)
- [BenefitPeriodEndDate](#benefitperiodenddate)
- [BenefitPeriodStartDate](#benefitperiodstartdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CoinsuranceNoteText](#coinsurancenotetext)
- [CopayNoteText](#copaynotetext)
- [CoverageType](#coveragetype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeductibleNoteText](#deductiblenotetext)
- [DisclaimerText](#disclaimertext)
- [EmergencyTreatmentCopayAmount](#emergencytreatmentcopayamount)
- [FinalCoverageStatusCodeId](#finalcoveragestatuscodeid)
- [Id](#id)
- [InNetworkCoinsuranceAmount](#innetworkcoinsuranceamount)
- [InNetworkCoinsurancePercent](#innetworkcoinsurancepercent)
- [InNetworkFamilyDeductibleAmount](#innetworkfamilydeductibleamount)
- [InNetworkFamilyOOPRemainingAmount](#innetworkfamilyoopremainingamount)
- [InNetworkFamilyOutofPocketAmount](#innetworkfamilyoutofpocketamount)
- [InNetworkIndividualDeductibleAmount](#innetworkindividualdeductibleamount)
- [InNetworkIndividualOutofPocketAmt](#innetworkindividualoutofpocketamt)
- [InNetworkIndividualOutofPocketLimitAmt](#innetworkindividualoutofpocketlimitamt)
- [INNIndividualDeductibleRemainingAmt](#innindividualdeductibleremainingamt)
- [InNtwkFamilyDeductibleLimitAmt](#inntwkfamilydeductiblelimitamt)
- [InNtwkFamilyDeductibleRemainingAmt](#inntwkfamilydeductibleremainingamt)
- [InNtwkFamilyOutofPocketLimitAmt](#inntwkfamilyoutofpocketlimitamt)
- [InNtwkIndividualDeductibleLimitAmt](#inntwkindividualdeductiblelimitamt)
- [InNtwkIndividualOutofPocketRemainingAmt](#inntwkindividualoutofpocketremainingamt)
- [InNtwkLifetimeCoverageMaximumAmt](#inntwklifetimecoveragemaximumamt)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_FinalCoverageStatusCodeId](#kq_finalcoveragestatuscodeid)
- [KQ_Id](#kq_id)
- [KQ_MemberId](#kq_memberid)
- [KQ_MemberPlanId](#kq_memberplanid)
- [KQ_OutcomeStatusCodeId](#kq_outcomestatuscodeid)
- [KQ_StatusCodeId](#kq_statuscodeid)
- [LifetimeMaximumPaymentNoteText](#lifetimemaximumpaymentnotetext)
- [MemberId](#memberid)
- [MemberPlanId](#memberplanid)
- [Name](#name)
- [OutcomeStatusCodeId](#outcomestatuscodeid)
- [OutofNetworkCoinsuranceAmount](#outofnetworkcoinsuranceamount)
- [OutofNetworkCoinsurancePercent](#outofnetworkcoinsurancepercent)
- [OutofNetworkFamilyDeductibleAmount](#outofnetworkfamilydeductibleamount)
- [OutofNetworkFamilyOutofPocketAmount](#outofnetworkfamilyoutofpocketamount)
- [OutofNtwkFamilyDeductibleLimitAmt](#outofntwkfamilydeductiblelimitamt)
- [OutofNtwkFamilyDeductibleRemainingAmt](#outofntwkfamilydeductibleremainingamt)
- [OutofNtwkFamilyOutofPocketLmtAmt](#outofntwkfamilyoutofpocketlmtamt)
- [OutofNtwkFamilyOutofPocketRemainingAmt](#outofntwkfamilyoutofpocketremainingamt)
- [OutofNtwkIndividualDedRemainingAmt](#outofntwkindividualdedremainingamt)
- [OutofNtwkIndividualDeductibleAmt](#outofntwkindividualdeductibleamt)
- [OutofNtwkIndividualDeductibleLimitAmt](#outofntwkindividualdeductiblelimitamt)
- [OutofNtwkIndividualOutofPocketAmt](#outofntwkindividualoutofpocketamt)
- [OutofNtwkIndvOutofPocketLmtAmt](#outofntwkindvoutofpocketlmtamt)
- [OutofNtwkIndvOutofPocketRemainAmt](#outofntwkindvoutofpocketremainamt)
- [OutofNtwkLifetimeCoverageMaximumAmt](#outofntwklifetimecoveragemaximumamt)
- [OutofPocketPaymentNoteText](#outofpocketpaymentnotetext)
- [PrimaryCareCopayAmount](#primarycarecopayamount)
- [SourceSystemModifiedDate](#sourcesystemmodifieddate)
- [SourceSystemName](#sourcesystemname)
- [SpecialistConsultationCopayAmount](#specialistconsultationcopayamount)
- [StatusCodeId](#statuscodeid)
- [UrgentCareCopayAmount](#urgentcarecopayamount)
- [VerificationDate](#verificationdate)

### BenefitInformationText

- **Field API Name:** `ssot__BenefitInformationText__c`
- **Data Type:** TEXT
- **Description:** The text content for the benefit information of the coverage benefit. Maximum size is 255 characters.

### BenefitNotes

- **Field API Name:** `ssot__BenefitNotes__c`
- **Data Type:** TEXT
- **Description:** Additional information about the benefits available to the member under this plan's coverage.

### BenefitPeriodEndDate

- **Field API Name:** `ssot__BenefitPeriodEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Last day of the coverage benefit period.

### BenefitPeriodStartDate

- **Field API Name:** `ssot__BenefitPeriodStartDate__c`
- **Data Type:** DATEONLY
- **Description:** First day of the coverage benefit period.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CoinsuranceNoteText

- **Field API Name:** `ssot__CoinsuranceNoteText__c`
- **Data Type:** TEXT
- **Description:** Additional information about the contribution the member makes towards treatment.

### CopayNoteText

- **Field API Name:** `ssot__CopayNoteText__c`
- **Data Type:** TEXT
- **Description:** Additional information on the copayment amounts members contributes.

### CoverageType

- **Field API Name:** `ssot__CoverageType__c`
- **Data Type:** TEXT
- **Description:** General category of service covered.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeductibleNoteText

- **Field API Name:** `ssot__DeductibleNoteText__c`
- **Data Type:** TEXT
- **Description:** Additional information about the member's deductibles under this plan.

### DisclaimerText

- **Field API Name:** `ssot__DisclaimerText__c`
- **Data Type:** TEXT
- **Description:** Overall plan benefit disclaimers.

### EmergencyTreatmentCopayAmount

- **Field API Name:** `ssot__EmergencyTreatmentCopayAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount the member contributes towards emergency treatment.

### FinalCoverageStatusCodeId

- **Field API Name:** `ssot__FinalCoverageStatusCodeId__c`
- **Data Type:** TEXT
- **Description:** The code that's determined after considering the restrictions and other status types that apply to the coverage benefit.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CoverageBenefit record. Maximum size is 36 characters.

### InNetworkCoinsuranceAmount

- **Field API Name:** `ssot__InNetworkCoinsuranceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount the member contributes towards treatment undertaken by the health plan's preferred providers.

### InNetworkCoinsurancePercent

- **Field API Name:** `ssot__InNetworkCoinsurancePercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of treatment cost the member pays for treatment undertaken by the health plan's preferred providers.

### InNetworkFamilyDeductibleAmount

- **Field API Name:** `ssot__InNetworkFamilyDeductibleAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount the member has paid for health care provided by the health plan's preferred providers for all family members.

### InNetworkFamilyOOPRemainingAmount

- **Field API Name:** `ssot__InNetworkFamilyOOPRemainingAmount__c`
- **Data Type:** DOUBLE
- **Description:** The remaining amount for the member to pay during this coverage year for care provided by the plan's preferred providers for all family members. When this amount is reached, the plan starts to contribute towards treatment.

### InNetworkFamilyOutofPocketAmount

- **Field API Name:** `ssot__InNetworkFamilyOutofPocketAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of the member has paid in this coverage year for health care provided by the health plan's preferred providers for all family members. It includes deductibles, copayments, and coinsurance, but excludes premiums.

### InNetworkIndividualDeductibleAmount

- **Field API Name:** `ssot__InNetworkIndividualDeductibleAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount the member has paid for health care provided by the health plan's preferred providers to the most costly family member.

### InNetworkIndividualOutofPocketAmt

- **Field API Name:** `ssot__InNetworkIndividualOutofPocketAmt__c`
- **Data Type:** DOUBLE
- **Description:** The amount of the member has paid in this coverage year for health care provided by the plan's preferred providers to any one family member. It includes deductibles, copayments, and coinsurance, but excludes premiums.

### InNetworkIndividualOutofPocketLimitAmt

- **Field API Name:** `ssot__InNetworkIndividualOutofPocketLimitAmt__c`
- **Data Type:** DOUBLE
- **Description:** The most the member pays during the coverage year for health care provided by the health plan's preferred providers for any family member. It includes deductibles, copayments, and coinsurance, but excludes premiums.

### INNIndividualDeductibleRemainingAmt

- **Field API Name:** `ssot__INNIndividualDeductibleRemainingAmt__c`
- **Data Type:** DOUBLE
- **Description:** The remaining amount the member has to pay for care during the coverage year provided by the plan's preferred providers for any family member. When this amount is reached, the plan starts to contribute towards treatment.

### InNtwkFamilyDeductibleLimitAmt

- **Field API Name:** `ssot__InNtwkFamilyDeductibleLimitAmt__c`
- **Data Type:** DOUBLE
- **Description:** The amount the member has to pay for health care provided by the health plan's preferred providers for all family members. When this amount is reached, the plan starts to contribute towards treatment.

### InNtwkFamilyDeductibleRemainingAmt

- **Field API Name:** `ssot__InNtwkFamilyDeductibleRemainingAmt__c`
- **Data Type:** DOUBLE
- **Description:** The amount the member still has to pay for health care provided by the health plan's preferred providers for all family members. When this amount is reached, the plan starts to contribute towards treatment.

### InNtwkFamilyOutofPocketLimitAmt

- **Field API Name:** `ssot__InNtwkFamilyOutofPocketLimitAmt__c`
- **Data Type:** DOUBLE
- **Description:** The most the member pays during the coverage year for health care provided by the health plan's preferred providers for all family members. It includes deductibles, copayments, and coinsurance, but excludes premiums.

### InNtwkIndividualDeductibleLimitAmt

- **Field API Name:** `ssot__InNtwkIndividualDeductibleLimitAmt__c`
- **Data Type:** DOUBLE
- **Description:** The amount the member has to pay for health care provided by the plan's preferred providers for any family member. When this amount is reached, the plan starts to contribute towards treatment.

### InNtwkIndividualOutofPocketRemainingAmt

- **Field API Name:** `ssot__InNtwkIndividualOutofPocketRemainingAmt__c`
- **Data Type:** DOUBLE
- **Description:** The amount remaining for the member to pay during the coverage year for care provided by the plan's preferred providers for any family member. It includes deductibles, copayments, and coinsurance, but excludes premiums.

### InNtwkLifetimeCoverageMaximumAmt

- **Field API Name:** `ssot__InNtwkLifetimeCoverageMaximumAmt__c`
- **Data Type:** DOUBLE
- **Description:** The amount the member has to pay during lifetime coverage under this plan after which the payer covers all costs for treatment provided by its preferred providers. It includes deductibles, copayments, and coinsurance, but excludes premiums.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Specifies whether the coverage benefit is currently in force.

### KQ_FinalCoverageStatusCodeId

- **Field API Name:** `KQ_FinalCoverageStatusCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinalCoverageStatusCodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MemberId

- **Field API Name:** `KQ_MemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MemberId

### KQ_MemberPlanId

- **Field API Name:** `KQ_MemberPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MemberPlanId

### KQ_OutcomeStatusCodeId

- **Field API Name:** `KQ_OutcomeStatusCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OutcomeStatusCodeId

### KQ_StatusCodeId

- **Field API Name:** `KQ_StatusCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StatusCodeId

### LifetimeMaximumPaymentNoteText

- **Field API Name:** `ssot__LifetimeMaximumPaymentNoteText__c`
- **Data Type:** TEXT
- **Description:** Maximum amount to pay for the service.

### MemberId

- **Field API Name:** `ssot__MemberId__c`
- **Data Type:** TEXT
- **Description:** The Account of the member receiving this benefit item.

### MemberPlanId

- **Field API Name:** `ssot__MemberPlanId__c`
- **Data Type:** TEXT
- **Description:** Represents details about the insurance coverage for a member or subscriber.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the coverage benefit.

### OutcomeStatusCodeId

- **Field API Name:** `ssot__OutcomeStatusCodeId__c`
- **Data Type:** TEXT
- **Description:** The outcome code set associated with the coverage benefit.

### OutofNetworkCoinsuranceAmount

- **Field API Name:** `ssot__OutofNetworkCoinsuranceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount the member contributes towards treatment undertaken by non-preferred providers.

### OutofNetworkCoinsurancePercent

- **Field API Name:** `ssot__OutofNetworkCoinsurancePercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of treatment cost the member pays for treatment undertaken by non-preferred providers.

### OutofNetworkFamilyDeductibleAmount

- **Field API Name:** `ssot__OutofNetworkFamilyDeductibleAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of the member has paid in this coverage year for health care provided by the health plan's non-preferred providers for all family members. It includes deductibles, copayments, and coinsurance, but excludes premiums.

### OutofNetworkFamilyOutofPocketAmount

- **Field API Name:** `ssot__OutofNetworkFamilyOutofPocketAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount the member has paid for health care provided by non-preferred providers for all family members.

### OutofNtwkFamilyDeductibleLimitAmt

- **Field API Name:** `ssot__OutofNtwkFamilyDeductibleLimitAmt__c`
- **Data Type:** DOUBLE
- **Description:** The most the member pays during the coverage year for health care provided by the health plan's non-preferred providers for all family members. It includes deductibles, copayments, and coinsurance, but excludes premiums.

### OutofNtwkFamilyDeductibleRemainingAmt

- **Field API Name:** `ssot__OutofNtwkFamilyDeductibleRemainingAmt__c`
- **Data Type:** DOUBLE
- **Description:** The remaining amount for the member to pay during this coverage year for care provided by the plan's non-preferred providers for all family members.

### OutofNtwkFamilyOutofPocketLmtAmt

- **Field API Name:** `ssot__OutofNtwkFamilyOutofPocketLmtAmt__c`
- **Data Type:** DOUBLE
- **Description:** The total amount the member has to pay for health care provided by non-preferred providers for all family members. When this amount is reached, the plan starts to contribute towards treatment.

### OutofNtwkFamilyOutofPocketRemainingAmt

- **Field API Name:** `ssot__OutofNtwkFamilyOutofPocketRemainingAmt__c`
- **Data Type:** DOUBLE
- **Description:** The amount the member still has to pay for health care provided by non-preferred providers for all family members. When this amount is reached, the plan starts to contribute towards treatment.

### OutofNtwkIndividualDedRemainingAmt

- **Field API Name:** `ssot__OutofNtwkIndividualDedRemainingAmt__c`
- **Data Type:** DOUBLE
- **Description:** The remaining amount the member has to pay for health care during the coverage year provided by non-preferred providers to any family member. When this amount is reached, the plan starts to contribute towards treatment.

### OutofNtwkIndividualDeductibleAmt

- **Field API Name:** `ssot__OutofNtwkIndividualDeductibleAmt__c`
- **Data Type:** DOUBLE
- **Description:** The amount the member has paid for health care provided by non-preferred providers to the most costly family member.

### OutofNtwkIndividualDeductibleLimitAmt

- **Field API Name:** `ssot__OutofNtwkIndividualDeductibleLimitAmt__c`
- **Data Type:** DOUBLE
- **Description:** The amount the member has to pay for health care provided by non-preferred providers to any one family member. When this amount is reached, the plan starts to contribute towards treatment.

### OutofNtwkIndividualOutofPocketAmt

- **Field API Name:** `ssot__OutofNtwkIndividualOutofPocketAmt__c`
- **Data Type:** DOUBLE
- **Description:** The amount of the member has paid in this coverage period for health care provided by non-preferred providers to any family members. It includes deductibles, copayments, and coinsurance, but excludes premiums.

### OutofNtwkIndvOutofPocketLmtAmt

- **Field API Name:** `ssot__OutofNtwkIndvOutofPocketLmtAmt__c`
- **Data Type:** DOUBLE
- **Description:** The most the member pays during the coverage year for health care provided by non-preferred providers to any family member. It includes deductibles, copayments, and coinsurance, but excludes premiums.

### OutofNtwkIndvOutofPocketRemainAmt

- **Field API Name:** `ssot__OutofNtwkIndvOutofPocketRemainAmt__c`
- **Data Type:** DOUBLE
- **Description:** The amount remaining for the member to pay during the coverage year for health care provided by non-preferred providers to any family member. It includes deductibles, copayments, and coinsurance, but excludes premiums.

### OutofNtwkLifetimeCoverageMaximumAmt

- **Field API Name:** `ssot__OutofNtwkLifetimeCoverageMaximumAmt__c`
- **Data Type:** DOUBLE
- **Description:** The amount the member has to pay during lifetime coverage under this plan after which the payer covers all costs for treatment provided by its non-preferred providers. It includes deductibles, copayments, and coinsurance, but excludes premiums.

### OutofPocketPaymentNoteText

- **Field API Name:** `ssot__OutofPocketPaymentNoteText__c`
- **Data Type:** TEXT
- **Description:** Additional information about the out-of-pocket payment the member makes.

### PrimaryCareCopayAmount

- **Field API Name:** `ssot__PrimaryCareCopayAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount the member contributes towards primary care treatment.

### SourceSystemModifiedDate

- **Field API Name:** `ssot__SourceSystemModifiedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which these benefits were last changed on their source system.

### SourceSystemName

- **Field API Name:** `ssot__SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of the system this benefits record was obtained from.

### SpecialistConsultationCopayAmount

- **Field API Name:** `ssot__SpecialistConsultationCopayAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount the member contributes towards specialist consultations.

### StatusCodeId

- **Field API Name:** `ssot__StatusCodeId__c`
- **Data Type:** TEXT
- **Description:** The status code set associated with the coverage benefit.

### UrgentCareCopayAmount

- **Field API Name:** `ssot__UrgentCareCopayAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount the member contributes towards urgent care.

### VerificationDate

- **Field API Name:** `ssot__VerificationDate__c`
- **Data Type:** DATETIME
- **Description:** Date on which the benefit was verified.
