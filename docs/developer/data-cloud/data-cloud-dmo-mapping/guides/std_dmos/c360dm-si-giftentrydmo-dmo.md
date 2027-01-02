---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21d86e043e389674ccabc655581c957decf6caeedda87c3e995a05cbc20611ef
title: Gift Entry DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-giftentrydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftentrydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6421c2a0c1117429450373d9ae701910360c42a6069859b013ca598a833ba8a
products:
  - Data 360
---
# Gift Entry DMO

## Object Properties

**Object API Name:** `ssot__GiftEntry__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **GiftBatchId** has a FOREIGNKEY relationship with the [Gift Batch DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftbatchdmo-dmo.md) `Id` field.
- **DonorId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **GiftDesignation1Id** has a FOREIGNKEY relationship with the [Gift Designation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftdesignationdmo-dmo.md) `Id` field.
- **GiftCommitmentId** has a FOREIGNKEY relationship with the [Gift Commitment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftcommitmentdmo-dmo.md) `Id` field.
- **CampaignId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **PaymentMethodId** has a FOREIGNKEY relationship with the [Payment Method DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymentmethoddmo-dmo.md) `Id` field.
- **GiftDesignation3Id** has a FOREIGNKEY relationship with the [Gift Designation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftdesignationdmo-dmo.md) `Id` field.
- **GiftDesignation2Id** has a FOREIGNKEY relationship with the [Gift Designation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftdesignationdmo-dmo.md) `Id` field.
- **OutreachSourceCodeId** has a FOREIGNKEY relationship with the [Outreach Source Code DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-outreachsourcecodedmo-dmo.md) `Id` field.
- **GiftTransactionId** has a FOREIGNKEY relationship with the [GiftTransaction DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-gifttransactiondmo-dmo.md) `Id` field.


## Fields

- [CampaignId](#campaignid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CheckDate](#checkdate)
- [CityName](#cityname)
- [CountryName](#countryname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DonorCoverAmount](#donorcoveramount)
- [DonorId](#donorid)
- [EmailAddress](#emailaddress)
- [FirstName](#firstname)
- [GiftAmount](#giftamount)
- [GiftBatchId](#giftbatchid)
- [GiftCommitmentId](#giftcommitmentid)
- [GiftDesignation1Amount](#giftdesignation1amount)
- [GiftDesignation1Id](#giftdesignation1id)
- [GiftDesignation1Percent](#giftdesignation1percent)
- [GiftDesignation2Amount](#giftdesignation2amount)
- [GiftDesignation2Id](#giftdesignation2id)
- [GiftDesignation2Percent](#giftdesignation2percent)
- [GiftDesignation3Amount](#giftdesignation3amount)
- [GiftDesignation3Id](#giftdesignation3id)
- [GiftDesignation3Percent](#giftdesignation3percent)
- [GiftProcessingResult](#giftprocessingresult)
- [GiftProcessingStatus](#giftprocessingstatus)
- [GiftReceivedDate](#giftreceiveddate)
- [GiftTransactionId](#gifttransactionid)
- [GiftType](#gifttype)
- [HomePhone](#homephone)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsSetAsDefault](#issetasdefault)
- [KQ_CampaignId](#kq_campaignid)
- [KQ_DonorId](#kq_donorid)
- [KQ_GiftBatchId](#kq_giftbatchid)
- [KQ_GiftCommitmentId](#kq_giftcommitmentid)
- [KQ_GiftDesignation1Id](#kq_giftdesignation1id)
- [KQ_GiftDesignation2Id](#kq_giftdesignation2id)
- [KQ_GiftDesignation3Id](#kq_giftdesignation3id)
- [KQ_GiftTransactionId](#kq_gifttransactionid)
- [KQ_Id](#kq_id)
- [KQ_OutreachSourceCodeId](#kq_outreachsourcecodeid)
- [KQ_PaymentMethodId](#kq_paymentmethodid)
- [LastName](#lastname)
- [LastProcessedDateTime](#lastprocesseddatetime)
- [MobilePhone](#mobilephone)
- [Name](#name)
- [OrganizationName](#organizationname)
- [OutreachSourceCodeId](#outreachsourcecodeid)
- [PaymentIdentifier](#paymentidentifier)
- [PaymentMethodId](#paymentmethodid)
- [PostalCodeText](#postalcodetext)
- [Salutation](#salutation)
- [SoftCreditInformationDescription](#softcreditinformationdescription)
- [StateName](#statename)
- [StreetName](#streetname)
- [TotalTransactionFeeAmount](#totaltransactionfeeamount)

### CampaignId

- **Field API Name:** `ssot__CampaignId__c`
- **Data Type:** TEXT
- **Description:** The campaign that's associated with the gift entry.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CheckDate

- **Field API Name:** `ssot__CheckDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the check date.

### CityName

- **Field API Name:** `ssot__CityName__c`
- **Data Type:** TEXT
- **Description:** The city of the donor.

### CountryName

- **Field API Name:** `ssot__CountryName__c`
- **Data Type:** TEXT
- **Description:** The country where the donor resides.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DonorCoverAmount

- **Field API Name:** `ssot__DonorCoverAmount__c`
- **Data Type:** DOUBLE
- **Description:** The fee amount that a donor pays in addition to the gift amount.

### DonorId

- **Field API Name:** `ssot__DonorId__c`
- **Data Type:** TEXT
- **Description:** The person, household, or organization account associated with the gift.

### EmailAddress

- **Field API Name:** `ssot__EmailAddress__c`
- **Data Type:** TEXT
- **Description:** The email of the donor.

### FirstName

- **Field API Name:** `ssot__FirstName__c`
- **Data Type:** TEXT
- **Description:** The first name of the donor.

### GiftAmount

- **Field API Name:** `ssot__GiftAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of the gift.

### GiftBatchId

- **Field API Name:** `ssot__GiftBatchId__c`
- **Data Type:** TEXT
- **Description:** The parent gift batch that's associated with the gift entry.

### GiftCommitmentId

- **Field API Name:** `ssot__GiftCommitmentId__c`
- **Data Type:** TEXT
- **Description:** The gift commitment that's associated with the gift entry.

### GiftDesignation1Amount

- **Field API Name:** `ssot__GiftDesignation1Amount__c`
- **Data Type:** DOUBLE
- **Description:** The amount to be allocated to designation 1.

### GiftDesignation1Id

- **Field API Name:** `ssot__GiftDesignation1Id__c`
- **Data Type:** TEXT
- **Description:** The name of the designation 1 to which the gift amount is to be allocated.

### GiftDesignation1Percent

- **Field API Name:** `ssot__GiftDesignation1Percent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of gift amount to be allocated to designation 1 if the direct amount is not being allocated.

### GiftDesignation2Amount

- **Field API Name:** `ssot__GiftDesignation2Amount__c`
- **Data Type:** DOUBLE
- **Description:** The amount to be allocated to designation 2.

### GiftDesignation2Id

- **Field API Name:** `ssot__GiftDesignation2Id__c`
- **Data Type:** TEXT
- **Description:** The name of the designation 2 to which the gift amount is to be allocated.

### GiftDesignation2Percent

- **Field API Name:** `ssot__GiftDesignation2Percent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of gift amount to be allocated to designation 2 if the direct amount is not being allocated.

### GiftDesignation3Amount

- **Field API Name:** `ssot__GiftDesignation3Amount__c`
- **Data Type:** DOUBLE
- **Description:** The amount to be allocated to designation 3.

### GiftDesignation3Id

- **Field API Name:** `ssot__GiftDesignation3Id__c`
- **Data Type:** TEXT
- **Description:** The name of the designation 3 to which the gift amount is to be allocated.

### GiftDesignation3Percent

- **Field API Name:** `ssot__GiftDesignation3Percent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of gift amount to be allocated to designation 3 if the direct amount is not being allocated.

### GiftProcessingResult

- **Field API Name:** `ssot__GiftProcessingResult__c`
- **Data Type:** TEXT
- **Description:** The processing result of the gift entry record.

### GiftProcessingStatus

- **Field API Name:** `ssot__GiftProcessingStatus__c`
- **Data Type:** TEXT
- **Description:** The processing status of the gift entry.

### GiftReceivedDate

- **Field API Name:** `ssot__GiftReceivedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the gift received date.

### GiftTransactionId

- **Field API Name:** `ssot__GiftTransactionId__c`
- **Data Type:** TEXT
- **Description:** The gift transaction that's associated with the gift entry.

### GiftType

- **Field API Name:** `ssot__GiftType__c`
- **Data Type:** TEXT
- **Description:** The type of gift that's associated with the gift entry.

### HomePhone

- **Field API Name:** `ssot__HomePhone__c`
- **Data Type:** TEXT
- **Description:** The home phone number of the donor.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GiftEntry record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsSetAsDefault

- **Field API Name:** `ssot__IsSetAsDefault__c`
- **Data Type:** TEXT
- **Description:** Whether the values in the gift entry are used as default values in other gift entries of the gift batch or not.

### KQ_CampaignId

- **Field API Name:** `KQ_CampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CampaignId

### KQ_DonorId

- **Field API Name:** `KQ_DonorId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DonorId

### KQ_GiftBatchId

- **Field API Name:** `KQ_GiftBatchId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftBatchId

### KQ_GiftCommitmentId

- **Field API Name:** `KQ_GiftCommitmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftCommitmentId

### KQ_GiftDesignation1Id

- **Field API Name:** `KQ_GiftDesignation1Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftDesignation1Id

### KQ_GiftDesignation2Id

- **Field API Name:** `KQ_GiftDesignation2Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftDesignation2Id

### KQ_GiftDesignation3Id

- **Field API Name:** `KQ_GiftDesignation3Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftDesignation3Id

### KQ_GiftTransactionId

- **Field API Name:** `KQ_GiftTransactionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftTransactionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OutreachSourceCodeId

- **Field API Name:** `KQ_OutreachSourceCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OutreachSourceCodeId

### KQ_PaymentMethodId

- **Field API Name:** `KQ_PaymentMethodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PaymentMethodId

### LastName

- **Field API Name:** `ssot__LastName__c`
- **Data Type:** TEXT
- **Description:** The last name of the donor.

### LastProcessedDateTime

- **Field API Name:** `ssot__LastProcessedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the gift entry was last processed.

### MobilePhone

- **Field API Name:** `ssot__MobilePhone__c`
- **Data Type:** TEXT
- **Description:** The mobile number of the donor.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the gift entry record.

### OrganizationName

- **Field API Name:** `ssot__OrganizationName__c`
- **Data Type:** TEXT
- **Description:** The name of the donating organization that's associated with the gift entry.

### OutreachSourceCodeId

- **Field API Name:** `ssot__OutreachSourceCodeId__c`
- **Data Type:** TEXT
- **Description:** The outreach source code that's associated with the campaign for the gift entry record.

### PaymentIdentifier

- **Field API Name:** `ssot__PaymentIdentifier__c`
- **Data Type:** TEXT
- **Description:** The identifier of the payment method for the gift, such as check number, transaction order number, merchant order number.

### PaymentMethodId

- **Field API Name:** `ssot__PaymentMethodId__c`
- **Data Type:** TEXT
- **Description:** The payment method used for this gift.

### PostalCodeText

- **Field API Name:** `ssot__PostalCodeText__c`
- **Data Type:** TEXT
- **Description:** The postal code from the donor's address.

### Salutation

- **Field API Name:** `ssot__Salutation__c`
- **Data Type:** TEXT
- **Description:** The honorific abbreviation, word, or phrase to be used in front of the donor's name in greetings, such as Dr. or Mrs.

### SoftCreditInformationDescription

- **Field API Name:** `ssot__SoftCreditInformationDescription__c`
- **Data Type:** TEXT
- **Description:** The information about the soft credit, such as the name of the soft creditor, role and amount or percentage of soft credit allocated to the soft creditor.

### StateName

- **Field API Name:** `ssot__StateName__c`
- **Data Type:** TEXT
- **Description:** The name of the state or province where the donor resides.

### StreetName

- **Field API Name:** `ssot__StreetName__c`
- **Data Type:** TEXT
- **Description:** The street details from the donor's address.

### TotalTransactionFeeAmount

- **Field API Name:** `ssot__TotalTransactionFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total transaction fees charged by the payment processor for the gift. For example, application fees, processing fees.
