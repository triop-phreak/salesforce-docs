---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ca2f928e1d2aca4ebbdecee3d365a15888b65e163b3399d0450a35d7f9af658
title: Claim Payment Detail DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-claimpaymentdetaildmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimpaymentdetaildmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9404355df4f7381f13b7d24c1ea8298b9fb5f10aabde84d9c10ff93c11e03626
products:
  - Data 360
---
# Claim Payment Detail DMO

## Object Properties

**Object API Name:** `ssot__ClaimPaymentDetail__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ClaimCoverageId** has a FOREIGNKEY relationship with the [Claim Coverage DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimcoveragedmo-dmo.md) `Id` field.
- **ClaimItemId** has a FOREIGNKEY relationship with the [Claim Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimitemdmo-dmo.md) `Id` field.
- **ClaimParticipantRecipientId** has a FOREIGNKEY relationship with the [Claim Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimparticipantdmo-dmo.md) `Id` field.


## Fields

- [AdjustedAmount](#adjustedamount)
- [BenefitName](#benefitname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClaimCoverageId](#claimcoverageid)
- [ClaimedAmount](#claimedamount)
- [ClaimItemId](#claimitemid)
- [ClaimParticipantRecipientId](#claimparticipantrecipientid)
- [ClaimPaymentDetailStatus](#claimpaymentdetailstatus)
- [ClaimPaymentDetailType](#claimpaymentdetailtype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ClaimCoverageId](#kq_claimcoverageid)
- [KQ_ClaimItemId](#kq_claimitemid)
- [KQ_ClaimParticipantRecipientId](#kq_claimparticipantrecipientid)
- [KQ_Id](#kq_id)
- [Name](#name)

### AdjustedAmount

- **Field API Name:** `ssot__AdjustedAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount the insurance carrier intends to pay for a loss or benefit after making adjustments for deductibles, copay, or coinsurance.

### BenefitName

- **Field API Name:** `ssot__BenefitName__c`
- **Data Type:** TEXT
- **Description:** The name of the benefit associated with the claim coverage payment detail.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClaimCoverageId

- **Field API Name:** `ssot__ClaimCoverageId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Claim Coverage associated with the Claim Coverage Payment Detail.

### ClaimedAmount

- **Field API Name:** `ssot__ClaimedAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount claimed by the claimant or service provider to pay for a loss or benefit.

### ClaimItemId

- **Field API Name:** `ssot__ClaimItemId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Claim Item associated with the Claim Coverage Payment Detail.

### ClaimParticipantRecipientId

- **Field API Name:** `ssot__ClaimParticipantRecipientId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Claim Participant Recipient associated with the Claim Coverage Payment Detail.

### ClaimPaymentDetailStatus

- **Field API Name:** `ssot__ClaimPaymentDetailStatus__c`
- **Data Type:** TEXT
- **Description:** The status of claim payment detail. For example, New, Open, Paid, Payment Pending, Pending Authority, Stopped.

### ClaimPaymentDetailType

- **Field API Name:** `ssot__ClaimPaymentDetailType__c`
- **Data Type:** TEXT
- **Description:** The type of claim coverage payment detail. For example, Expense, Loss.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ClaimPaymentDetail record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ClaimCoverageId

- **Field API Name:** `KQ_ClaimCoverageId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimCoverageId

### KQ_ClaimItemId

- **Field API Name:** `KQ_ClaimItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimItemId

### KQ_ClaimParticipantRecipientId

- **Field API Name:** `KQ_ClaimParticipantRecipientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimParticipantRecipientId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the claim payment detail.
