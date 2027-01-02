---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79d1ed7431b334729d107a493aca403663846421ac897771ad79c09a85568cd2
title: Insurance Policy DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-insurancepolicydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancepolicydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2dd35ae1ad5e72e9afd40054f303e008ea18b70aa941a660407d0c0a447a8929
products:
  - Data 360
---
# Insurance Policy DMO

## Object Properties

**Object API Name:** `ssot__InsurancePolicy__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FinancialAccountID** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.


## Fields

- [CancellationDateTime](#cancellationdatetime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Currency](#currency)
- [CurrentDueAmount](#currentdueamount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveDateTime](#effectivedatetime)
- [EmployerContributionAmount](#employercontributionamount)
- [ExpirationDateTime](#expirationdatetime)
- [FinancialAccountID](#financialaccountid)
- [FinancialPolicyTerm](#financialpolicyterm)
- [GrossWrittenPremiumAmount](#grosswrittenpremiumamount)
- [HasAnyAutoCoverage](#hasanyautocoverage)
- [Id](#id)
- [InsurancePolicyChangeSubType](#insurancepolicychangesubtype)
- [InsurancePolicyChangeType](#insurancepolicychangetype)
- [InsurancePolicyNumber](#insurancepolicynumber)
- [InsurancePolicyStatus](#insurancepolicystatus)
- [InsurancePolicySubStatus](#insurancepolicysubstatus)
- [InsurancePolicyType](#insurancepolicytype)
- [InsuredAmount](#insuredamount)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsLoanEligibile](#isloaneligibile)
- [IsRenewedPolicy](#isrenewedpolicy)
- [KQ_FinancialAccountID](#kq_financialaccountid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [NextRenewalDateTime](#nextrenewaldatetime)
- [OriginalEffectiveDateTime](#originaleffectivedatetime)
- [OriginalInsurancePolicyId](#originalinsurancepolicyid)
- [PolicyCancellationReasonType](#policycancellationreasontype)
- [PolicyPlanTier](#policyplantier)
- [PolicyPlanType](#policyplantype)
- [PolicyRenewalChannelType](#policyrenewalchanneltype)
- [PremiumAmount](#premiumamount)
- [PremiumFrequency](#premiumfrequency)
- [PremiumPaymentType](#premiumpaymenttype)
- [PreviousPremiumAmount](#previouspremiumamount)
- [PreviousRenewalDateTime](#previousrenewaldatetime)
- [PrimaryInsuredId](#primaryinsuredid)
- [PrimaryProducerId](#primaryproducerid)
- [PriorInsurancePolicy](#priorinsurancepolicy)
- [ProductId](#productid)
- [RenewalDate](#renewaldate)
- [RenewalDateTime](#renewaldatetime)
- [RenewalDeadlineDateTime](#renewaldeadlinedatetime)
- [SaleDateTime](#saledatetime)
- [ServingOfficeAddress](#servingofficeaddress)
- [SourceOpportunityId](#sourceopportunityid)
- [StandardFeeAmount](#standardfeeamount)
- [StandardTaxAmount](#standardtaxamount)
- [TaxesSurchargesAmount](#taxessurchargesamount)
- [TermFeeAmount](#termfeeamount)
- [TermPremiumAmount](#termpremiumamount)
- [TotalCommissionAmount](#totalcommissionamount)
- [TotalStandardAmount](#totalstandardamount)
- [TotalTermFeeAmount](#totaltermfeeamount)
- [TotalTermPremiumAmount](#totaltermpremiumamount)
- [TotalTermTaxAmount](#totaltermtaxamount)
- [UniversalPolicyIdentifier](#universalpolicyidentifier)
- [WritingCarrierAccountId](#writingcarrieraccountid)

### CancellationDateTime

- **Field API Name:** `ssot__CancellationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when insurance policy was canceled.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Currency

- **Field API Name:** `ssot__Currency__c`
- **Data Type:** TEXT
- **Description:** ISO 4217 currency code associated with the record.

### CurrentDueAmount

- **Field API Name:** `ssot__CurrentDueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The current due amount for the policy.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Insurance Policy.

### EffectiveDateTime

- **Field API Name:** `ssot__EffectiveDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time from which policy is in effect.

### EmployerContributionAmount

- **Field API Name:** `ssot__EmployerContributionAmount__c`
- **Data Type:** DOUBLE
- **Description:** The employer's contribution towards the insurance premium value.

### ExpirationDateTime

- **Field API Name:** `ssot__ExpirationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time  on which the  policy expires.

### FinancialAccountID

- **Field API Name:** `ssot__FinancialAccountID__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Financial Account.

### FinancialPolicyTerm

- **Field API Name:** `ssot__FinancialPolicyTerm__c`
- **Data Type:** TEXT
- **Description:** Reference to the Financial Policy Term.

### GrossWrittenPremiumAmount

- **Field API Name:** `ssot__GrossWrittenPremiumAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total expected premium amount for the insurance policy over the policy period.

### HasAnyAutoCoverage

- **Field API Name:** `ssot__HasAnyAutoCoverage__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the insurance policy has an Any Auto coverage, which extends the coverage to hired and other non-owned vehicles. The default value is False.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this InsurancePolicy record. Maximum size is 15 characters.

### InsurancePolicyChangeSubType

- **Field API Name:** `ssot__InsurancePolicyChangeSubType__c`
- **Data Type:** TEXT
- **Description:** The Insurance policy change sub type. For example, childbirth, marriage.

### InsurancePolicyChangeType

- **Field API Name:** `ssot__InsurancePolicyChangeType__c`
- **Data Type:** TEXT
- **Description:** The Insurance policy change type. For example, life event, house renovation.

### InsurancePolicyNumber

- **Field API Name:** `ssot__InsurancePolicyNumber__c`
- **Data Type:** TEXT
- **Description:** Insurance Policy Number.

### InsurancePolicyStatus

- **Field API Name:** `ssot__InsurancePolicyStatus__c`
- **Data Type:** TEXT
- **Description:** The Insurance policy status. For example, Draft, Cancelled, Applied, Final.

### InsurancePolicySubStatus

- **Field API Name:** `ssot__InsurancePolicySubStatus__c`
- **Data Type:** TEXT
- **Description:** The Insurance policy sub status. For example, Draft, Cancelled, Applied, Final.

### InsurancePolicyType

- **Field API Name:** `ssot__InsurancePolicyType__c`
- **Data Type:** TEXT
- **Description:** The insurance policy type. For example, home, auto, annuity, or life.

### InsuredAmount

- **Field API Name:** `ssot__InsuredAmount__c`
- **Data Type:** DOUBLE
- **Description:** The insured value that an insurance policy covers.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the policy is active. The default value is False.Creating or updating an InsurancePolicy sets IsActive automatically based on the Status field value. For example, you can set IsActive to False by setting Status to Inactive.

### IsLoanEligibile

- **Field API Name:** `ssot__IsLoanEligibile__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a loan can be requested against the insurance policy. The default value is False.

### IsRenewedPolicy

- **Field API Name:** `ssot__IsRenewedPolicy__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the policy is a renewed policy. The default value is False.

### KQ_FinancialAccountID

- **Field API Name:** `KQ_FinancialAccountID__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialAccountID

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Insurance Policy.

### NextRenewalDateTime

- **Field API Name:** `ssot__NextRenewalDateTime__c`
- **Data Type:** DATETIME
- **Description:** Next renewal date and time of the policy.

### OriginalEffectiveDateTime

- **Field API Name:** `ssot__OriginalEffectiveDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time  on which the original policy went into effect.

### OriginalInsurancePolicyId

- **Field API Name:** `ssot__OriginalInsurancePolicyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the original insurance policy.

### PolicyCancellationReasonType

- **Field API Name:** `ssot__PolicyCancellationReasonType__c`
- **Data Type:** TEXT
- **Description:** The Insurance policy cancellation reason type. For example, Non Payment, Deceptive Claim, Criminal Record.

### PolicyPlanTier

- **Field API Name:** `ssot__PolicyPlanTier__c`
- **Data Type:** TEXT
- **Description:** The insurance policy plan tier. For example, silver, gold, or platinum.

### PolicyPlanType

- **Field API Name:** `ssot__PolicyPlanType__c`
- **Data Type:** TEXT
- **Description:** The insurance policy plan type. For example, single life, joint last-to-die, or joint first-to-die (primarily applicable for term insurance).

### PolicyRenewalChannelType

- **Field API Name:** `ssot__PolicyRenewalChannelType__c`
- **Data Type:** TEXT
- **Description:** The channel used to renew the  policy. For example, Chatbot, Mobile, Phone, Web.

### PremiumAmount

- **Field API Name:** `ssot__PremiumAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount paid to the insurer for insurance policy coverage.

### PremiumFrequency

- **Field API Name:** `ssot__PremiumFrequency__c`
- **Data Type:** TEXT
- **Description:** The Insurance policy premium frequncy. For example, monthly, semi-monthly, quarterly, semi-annually, or annually.

### PremiumPaymentType

- **Field API Name:** `ssot__PremiumPaymentType__c`
- **Data Type:** TEXT
- **Description:** The Insurance policy premium payment type. For example, advance, arrears.

### PreviousPremiumAmount

- **Field API Name:** `ssot__PreviousPremiumAmount__c`
- **Data Type:** DOUBLE
- **Description:** The premium of the policy before it was renewed.

### PreviousRenewalDateTime

- **Field API Name:** `ssot__PreviousRenewalDateTime__c`
- **Data Type:** DATETIME
- **Description:** Previous renewal date and time of the policy.

### PrimaryInsuredId

- **Field API Name:** `ssot__PrimaryInsuredId__c`
- **Data Type:** TEXT
- **Description:** Reference to the primary insured account.

### PrimaryProducerId

- **Field API Name:** `ssot__PrimaryProducerId__c`
- **Data Type:** TEXT
- **Description:** Reference to the primary prodcuer.

### PriorInsurancePolicy

- **Field API Name:** `ssot__PriorInsurancePolicy__c`
- **Data Type:** TEXT
- **Description:** Reference to the prior insurance policy.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** Reference to the product from which the policy was created.

### RenewalDate

- **Field API Name:** `ssot__RenewalDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the renewal date in the YYYY-MM-DD format.

### RenewalDateTime

- **Field API Name:** `ssot__RenewalDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the policy was renewed.

### RenewalDeadlineDateTime

- **Field API Name:** `ssot__RenewalDeadlineDateTime__c`
- **Data Type:** DATETIME
- **Description:** The final date and time when the policyholder can renew the insurance policy.

### SaleDateTime

- **Field API Name:** `ssot__SaleDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time  when the policy was sold.

### ServingOfficeAddress

- **Field API Name:** `ssot__ServingOfficeAddress__c`
- **Data Type:** TEXT
- **Description:** The address of the office that's sued the policy and that services the policy.

### SourceOpportunityId

- **Field API Name:** `ssot__SourceOpportunityId__c`
- **Data Type:** TEXT
- **Description:** Reference to the opportunity from which the policy was created.

### StandardFeeAmount

- **Field API Name:** `ssot__StandardFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected fee for the policy over the policy period.

### StandardTaxAmount

- **Field API Name:** `ssot__StandardTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected tax on the policy over the policy period.

### TaxesSurchargesAmount

- **Field API Name:** `ssot__TaxesSurchargesAmount__c`
- **Data Type:** DOUBLE
- **Description:** The taxes and surcharges levied on the premium for the insurance policy.

### TermFeeAmount

- **Field API Name:** `ssot__TermFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected fee for the policy over the policy period, prorated based on the policy's effective dates.

### TermPremiumAmount

- **Field API Name:** `ssot__TermPremiumAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected premium for the policy over the policy period, prorated based on the policy's effective dates.

### TotalCommissionAmount

- **Field API Name:** `ssot__TotalCommissionAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total commission amount for the policy.

### TotalStandardAmount

- **Field API Name:** `ssot__TotalStandardAmount__c`
- **Data Type:** DOUBLE
- **Description:** The sum of the expected premium, fee, and tax for the policy over the policy period.

### TotalTermFeeAmount

- **Field API Name:** `ssot__TotalTermFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The current total term fees of all policy versions.

### TotalTermPremiumAmount

- **Field API Name:** `ssot__TotalTermPremiumAmount__c`
- **Data Type:** DOUBLE
- **Description:** The current total term premium of all policy versions.

### TotalTermTaxAmount

- **Field API Name:** `ssot__TotalTermTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The current total term taxes of all policy versions.

### UniversalPolicyIdentifier

- **Field API Name:** `ssot__UniversalPolicyIdentifier__c`
- **Data Type:** TEXT
- **Description:** An identifier that uniquely identifies the policy across different source systems.

### WritingCarrierAccountId

- **Field API Name:** `ssot__WritingCarrierAccountId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Writing Carrier Account associated with the Insurance Policy.
