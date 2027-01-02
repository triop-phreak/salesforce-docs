---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c54031541dac5b0c992b662495ca5490e4dd7d519300f88be8e53086b758f2b
title: GiftTransaction DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-gifttransactiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-gifttransactiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a6220a4b1507aee4f1e84ac693d43657ccde7d33a2035b242de263799f4e798
products:
  - Data 360
---
# GiftTransaction DMO

A single gift from a donor, such as a one-time donation or one payment toward a gift commitment.

## Object Properties

**Object API Name:** `ssot__GiftTransaction__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **GiftCommitmentId** has a FOREIGNKEY relationship with the [Gift Commitment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftcommitmentdmo-dmo.md) `Id` field.
- **GiftCommitmentScheduleId** has a FOREIGNKEY relationship with the [Gift Commitment Schedule DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftcommitmentscheduledmo-dmo.md) `Id` field.
- **PaymentMethodId** has a FOREIGNKEY relationship with the [Payment Method DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymentmethoddmo-dmo.md) `Id` field.
- **OutreachSourceCodeId** has a FOREIGNKEY relationship with the [Outreach Source Code DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-outreachsourcecodedmo-dmo.md) `Id` field.
- **DonorId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **CampaignId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **PaymentInstrumentId** has a FOREIGNKEY relationship with the [Payment Instrument DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymentinstrumentdmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **MatchingEmployerTransactionId** has a FOREIGNKEY relationship with the [GiftTransaction DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-gifttransactiondmo-dmo.md) `Id` field.


## Fields

- [AcknowledgementDate](#acknowledgementdate)
- [AcknowledgementDt](#acknowledgementdt)
- [AcknowledgementStatus](#acknowledgementstatus)
- [AdvancementType](#advancementtype)
- [CampaignId](#campaignid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CheckDate](#checkdate)
- [CheckDt](#checkdt)
- [ContactId](#contactid)
- [CreatedDate](#createddate)
- [CurrentAmount](#currentamount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DonorCoverAmount](#donorcoveramount)
- [DonorGiftConceptId](#donorgiftconceptid)
- [DonorId](#donorid)
- [GatewayReference](#gatewayreference)
- [GatewayTransactionFeeAmount](#gatewaytransactionfeeamount)
- [GenerationalCohort](#generationalcohort)
- [GiftAgreementId](#giftagreementid)
- [GiftCommitmentId](#giftcommitmentid)
- [GiftCommitmentScheduleId](#giftcommitmentscheduleid)
- [GiftTransactionStatus](#gifttransactionstatus)
- [GiftType](#gifttype)
- [GraduationAchievement](#graduationachievement)
- [GraduationCohort](#graduationcohort)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsFullyRefunded](#isfullyrefunded)
- [IsPaid](#ispaid)
- [IsPartiallyRefunded](#ispartiallyrefunded)
- [IsWrittenOff](#iswrittenoff)
- [KQ_CampaignId](#kq_campaignid)
- [KQ_ContactId](#kq_contactid)
- [KQ_DonorId](#kq_donorid)
- [KQ_GiftCommitmentId](#kq_giftcommitmentid)
- [KQ_GiftCommitmentScheduleId](#kq_giftcommitmentscheduleid)
- [KQ_Id](#kq_id)
- [KQ_MatchingEmployerTransactionId](#kq_matchingemployertransactionid)
- [KQ_OutreachSourceCodeId](#kq_outreachsourcecodeid)
- [KQ_PaymentInstrumentId](#kq_paymentinstrumentid)
- [KQ_PaymentMethodId](#kq_paymentmethodid)
- [LastGatewayErrorMessage](#lastgatewayerrormessage)
- [LastGatewayProcessedDate](#lastgatewayprocesseddate)
- [LastGatewayResponseCode](#lastgatewayresponsecode)
- [MatchingEmployerTransactionId](#matchingemployertransactionid)
- [Name](#name)
- [NonTaxDeductibleAmount](#nontaxdeductibleamount)
- [OriginalAmount](#originalamount)
- [OutreachSourceCodeId](#outreachsourcecodeid)
- [PartyPhilanthropicRsrchPrflId](#partyphilanthropicrsrchprflid)
- [PaymentIdentifier](#paymentidentifier)
- [PaymentInstrumentId](#paymentinstrumentid)
- [PaymentMethodId](#paymentmethodid)
- [ProcessorReference](#processorreference)
- [ProcessorTransactionFeeAmount](#processortransactionfeeamount)
- [RefundedAmount](#refundedamount)
- [TaxDeductionAmount](#taxdeductionamount)
- [TaxReceiptStatus](#taxreceiptstatus)
- [TotalTransactionFeeAmount](#totaltransactionfeeamount)
- [TransactionDate](#transactiondate)
- [TransactionDt](#transactiondt)
- [TransactionDueDt](#transactionduedt)

### AcknowledgementDate

- **Field API Name:** `ssot__AcknowledgementDate__c`
- **Data Type:** DATETIME
- **Description:** The date when the gift transaction was acknowledged.

### AcknowledgementDt

- **Field API Name:** `AcknowledgementDt__c`
- **Data Type:** DATEONLY
- **Description:** The acknowledgement date of the gift transaction, without a time component.

### AcknowledgementStatus

- **Field API Name:** `ssot__AcknowledgementStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the acknowledgement that's sent for the gift transaction.

### AdvancementType

- **Field API Name:** `ssot__AdvancementType__c`
- **Data Type:** TEXT
- **Description:** The type of advancement that matches the role or relationship of the person with the institution. Example values include Alumni, Student, Parent.

### CampaignId

- **Field API Name:** `ssot__CampaignId__c`
- **Data Type:** TEXT
- **Description:** The campaign associated with the gift transaction.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CheckDate

- **Field API Name:** `ssot__CheckDate__c`
- **Data Type:** DATETIME
- **Description:** The date on the check used to pay the gift transaction.

### CheckDt

- **Field API Name:** `CheckDt__c`
- **Data Type:** DATEONLY
- **Description:** The check date of the gift transaction, without a time component.

### ContactId

- **Field API Name:** `ssot__ContactId__c`
- **Data Type:** TEXT
- **Description:** The contact associated with the gift transaction.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### CurrentAmount

- **Field API Name:** `ssot__CurrentAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of the gift transaction and donor cover after refunds.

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
- **Description:** The description of the gift transaction.

### DonorCoverAmount

- **Field API Name:** `ssot__DonorCoverAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount the donor added to their gift to cover fees.

### DonorGiftConceptId

- **Field API Name:** `ssot__DonorGiftConceptId__c`
- **Data Type:** TEXT
- **Description:** The gift concept associated with the gift transaction.

### DonorId

- **Field API Name:** `ssot__DonorId__c`
- **Data Type:** TEXT
- **Description:** The person, household, or organization account associated with the gift transaction.

### GatewayReference

- **Field API Name:** `ssot__GatewayReference__c`
- **Data Type:** TEXT
- **Description:** Reference of the transaction that the payment processor assigned.

### GatewayTransactionFeeAmount

- **Field API Name:** `ssot__GatewayTransactionFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The transaction fee charged by the payment gateway.

### GenerationalCohort

- **Field API Name:** `ssot__GenerationalCohort__c`
- **Data Type:** TEXT
- **Description:** The person's generational cohort, or age group, based on their birth date. Example values include Silent Generation (1928-1945), Baby Boomers (1946-1964), Generation X (1965-1980).

### GiftAgreementId

- **Field API Name:** `ssot__GiftAgreementId__c`
- **Data Type:** TEXT
- **Description:** The gift agreement associated with the gift transaction.

### GiftCommitmentId

- **Field API Name:** `ssot__GiftCommitmentId__c`
- **Data Type:** TEXT
- **Description:** The gift commitment associated with the gift transaction.

### GiftCommitmentScheduleId

- **Field API Name:** `GiftCommitmentScheduleId__c`
- **Data Type:** TEXT
- **Description:** The gift commitment schedule associated with the gift transaction.

### GiftTransactionStatus

- **Field API Name:** `ssot__GiftTransactionStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the gift transaction.

### GiftType

- **Field API Name:** `ssot__GiftType__c`
- **Data Type:** TEXT
- **Description:** The type of gift that's associated with the gift transaction.

### GraduationAchievement

- **Field API Name:** `ssot__GraduationAchievement__c`
- **Data Type:** TEXT
- **Description:** The achievement that represents the graduation status of the alumni user. Example values include Secondary Diploma, Associate Degree, Undergraduate Degree.

### GraduationCohort

- **Field API Name:** `ssot__GraduationCohort__c`
- **Data Type:** TEXT
- **Description:** The cohort a person belongs to based on their advancement graduation date. Example values include 0-5 Years Since Graduation, 6-10 Years Since Graduation, 11-20 Years Since Graduation.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GiftTransaction record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsFullyRefunded

- **Field API Name:** `ssot__IsFullyRefunded__c`
- **Data Type:** TEXT
- **Description:** Whether the gift transaction is fully refunded.

### IsPaid

- **Field API Name:** `ssot__IsPaid__c`
- **Data Type:** TEXT
- **Description:** Whether the gift transaction is paid.

### IsPartiallyRefunded

- **Field API Name:** `ssot__IsPartiallyRefunded__c`
- **Data Type:** TEXT
- **Description:** Whether the gift transaction is partially refunded.

### IsWrittenOff

- **Field API Name:** `ssot__IsWrittenOff__c`
- **Data Type:** TEXT
- **Description:** Whether the gift transaction is written off.

### KQ_CampaignId

- **Field API Name:** `KQ_CampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CampaignId

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_DonorId

- **Field API Name:** `KQ_DonorId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DonorId

### KQ_GiftCommitmentId

- **Field API Name:** `KQ_GiftCommitmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftCommitmentId

### KQ_GiftCommitmentScheduleId

- **Field API Name:** `KQ_GiftCommitmentScheduleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftCommitmentScheduleId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MatchingEmployerTransactionId

- **Field API Name:** `KQ_MatchingEmployerTransactionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MatchingEmployerTransactionId

### KQ_OutreachSourceCodeId

- **Field API Name:** `KQ_OutreachSourceCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OutreachSourceCodeId

### KQ_PaymentInstrumentId

- **Field API Name:** `KQ_PaymentInstrumentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PaymentInstrumentId

### KQ_PaymentMethodId

- **Field API Name:** `KQ_PaymentMethodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PaymentMethodId

### LastGatewayErrorMessage

- **Field API Name:** `ssot__LastGatewayErrorMessage__c`
- **Data Type:** TEXT
- **Description:** The most recent error message that's received by the gateway.

### LastGatewayProcessedDate

- **Field API Name:** `ssot__LastGatewayProcessedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last processing attempt by the gateway.

### LastGatewayResponseCode

- **Field API Name:** `ssot__LastGatewayResponseCode__c`
- **Data Type:** TEXT
- **Description:** The most recent response code that's received by the gateway.

### MatchingEmployerTransactionId

- **Field API Name:** `ssot__MatchingEmployerTransactionId__c`
- **Data Type:** TEXT
- **Description:** The gift transaction made by the employer that matches the gift transaction.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the gift transaction.

### NonTaxDeductibleAmount

- **Field API Name:** `ssot__NonTaxDeductibleAmount__c`
- **Data Type:** DOUBLE
- **Description:** The portion of the gift transaction amount that can't be claimed as a tax deduction by the donor.

### OriginalAmount

- **Field API Name:** `ssot__OriginalAmount__c`
- **Data Type:** DOUBLE
- **Description:** The original amount of gift transaction that includes donor cover and excludes the transaction fees.

### OutreachSourceCodeId

- **Field API Name:** `ssot__OutreachSourceCodeId__c`
- **Data Type:** TEXT
- **Description:** The outreach source code associated with the gift transaction.

### PartyPhilanthropicRsrchPrflId

- **Field API Name:** `ssot__PartyPhilanthropicRsrchPrflId__c`
- **Data Type:** TEXT
- **Description:** The research profile associated with the gift.

### PaymentIdentifier

- **Field API Name:** `ssot__PaymentIdentifier__c`
- **Data Type:** TEXT
- **Description:** The reference number associated with the payment method for the gift, such as check number, transaction order number, merchant order number.

### PaymentInstrumentId

- **Field API Name:** `ssot__PaymentInstrumentId__c`
- **Data Type:** TEXT
- **Description:** The Payment Instrument used to complete the transaction.

### PaymentMethodId

- **Field API Name:** `ssot__PaymentMethodId__c`
- **Data Type:** TEXT
- **Description:** The payment method used to complete the gift transaction.

### ProcessorReference

- **Field API Name:** `ssot__ProcessorReference__c`
- **Data Type:** TEXT
- **Description:** The reference of the payment processor associated with the payment instrument.

### ProcessorTransactionFeeAmount

- **Field API Name:** `ssot__ProcessorTransactionFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The transaction fee charged by the payment processor.

### RefundedAmount

- **Field API Name:** `ssot__RefundedAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of the original gift transaction that was refunded.

### TaxDeductionAmount

- **Field API Name:** `ssot__TaxDeductionAmount__c`
- **Data Type:** DOUBLE
- **Description:** The tax deduction applicable to the gift transaction.

### TaxReceiptStatus

- **Field API Name:** `ssot__TaxReceiptStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the tax receipt for the gift transaction. Example values include To Be Sent, Sent, Don't Send.

### TotalTransactionFeeAmount

- **Field API Name:** `ssot__TotalTransactionFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of fees charged by the payment gateway and processor for this transaction.

### TransactionDate

- **Field API Name:** `ssot__TransactionDate__c`
- **Data Type:** DATETIME
- **Description:** The date of the gift transaction.

### TransactionDt

- **Field API Name:** `TransactionDt__c`
- **Data Type:** DATEONLY
- **Description:** The transaction date of the gift transaction, without a time component.

### TransactionDueDt

- **Field API Name:** `TransactionDueDt__c`
- **Data Type:** DATEONLY
- **Description:** The expected date of the scheduled gift transaction, without a time component.
