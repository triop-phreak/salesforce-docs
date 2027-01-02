---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38e0a285721b3bbf1e686210860c73ba38574e3aab535a1b839f9aa38277f99e
title: Billing Account DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-billingaccountdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-billingaccountdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d5fcd0a3f7ca9f3fad18732826922ba36d069cfbfe764eb8147a04acd03c0ee
products:
  - Data 360
---
# Billing Account DMO

Represents a customer billing account with billing preferences, taxation, delivery settings, and account status information.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BillingAccount_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PrimaryBillingAddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **TemporaryBillingAddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.


## Fields

- [BillCopiesRequestedNumber](#billcopiesrequestednumber)
- [BillDeliveryMethod](#billdeliverymethod)
- [BillingAccountStatus](#billingaccountstatus)
- [BillingCycle](#billingcycle)
- [BillingEmailAddress](#billingemailaddress)
- [BillingFormat](#billingformat)
- [BillingFrequency](#billingfrequency)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreditRating](#creditrating)
- [CreditScoreNumber](#creditscorenumber)
- [CustomerClass](#customerclass)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAutopayEnabled](#isautopayenabled)
- [IsBillingOnHold](#isbillingonhold)
- [IsLocked](#islocked)
- [KQ_Id](#kq_id)
- [KQ_PrimaryBillingAddressId](#kq_primarybillingaddressid)
- [KQ_TemporaryBillingAddressId](#kq_temporarybillingaddressid)
- [Name](#name)
- [PrimaryBillingAddressId](#primarybillingaddressid)
- [TaxExemptionEndDate](#taxexemptionenddate)
- [TaxExemptionPercentage](#taxexemptionpercentage)
- [TaxExemptionStartDate](#taxexemptionstartdate)
- [TaxExemptionType](#taxexemptiontype)
- [TaxId](#taxid)
- [TemporaryBillingAddressEndDate](#temporarybillingaddressenddate)
- [TemporaryBillingAddressId](#temporarybillingaddressid)
- [TemporaryBillingAddressStartDate](#temporarybillingaddressstartdate)

### BillCopiesRequestedNumber

- **Field API Name:** `BillCopiesRequestedNumber__c`
- **Data Type:** DOUBLE
- **Description:** Number of bill copies sent to the customer each billing cycle.

### BillDeliveryMethod

- **Field API Name:** `BillDeliveryMethod__c`
- **Data Type:** TEXT
- **Description:** Chosen method to receive bills, such as paper, email, or electronic statement.

### BillingAccountStatus

- **Field API Name:** `BillingAccountStatus__c`
- **Data Type:** TEXT
- **Description:** Indicates the status of the customer billing account.

### BillingCycle

- **Field API Name:** `BillingCycle__c`
- **Data Type:** TEXT
- **Description:** Grouping that controls when a bill is produced.

### BillingEmailAddress

- **Field API Name:** `BillingEmailAddress__c`
- **Data Type:** TEXT
- **Description:** Email address used for bill delivery.

### BillingFormat

- **Field API Name:** `BillingFormat__c`
- **Data Type:** TEXT
- **Description:** Specifies whether the customer receives a detailed or summary bill.

### BillingFrequency

- **Field API Name:** `BillingFrequency__c`
- **Data Type:** TEXT
- **Description:** Frequency at which bills are generated, such as monthly or quarterly.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreditRating

- **Field API Name:** `CreditRating__c`
- **Data Type:** TEXT
- **Description:** Credit rating of the customer's billing account.

### CreditScoreNumber

- **Field API Name:** `CreditScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** Credit score of the customer's account.

### CustomerClass

- **Field API Name:** `CustomerClass__c`
- **Data Type:** TEXT
- **Description:** Grouping of accounts by business attributes used for accounting and validation rules.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key of the billing account record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAutopayEnabled

- **Field API Name:** `IsAutopayEnabled__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the customer has opted in to automatic payment.

### IsBillingOnHold

- **Field API Name:** `IsBillingOnHold__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether billing is currently suspended for the account.

### IsLocked

- **Field API Name:** `IsLocked__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the billing account is locked from updates.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PrimaryBillingAddressId

- **Field API Name:** `KQ_PrimaryBillingAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimaryBillingAddressId

### KQ_TemporaryBillingAddressId

- **Field API Name:** `KQ_TemporaryBillingAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TemporaryBillingAddressId

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** Name of the billing account.

### PrimaryBillingAddressId

- **Field API Name:** `PrimaryBillingAddressId__c`
- **Data Type:** TEXT
- **Description:** Primary address to which bills are sent.

### TaxExemptionEndDate

- **Field API Name:** `TaxExemptionEndDate__c`
- **Data Type:** DATEONLY
- **Description:** End date until which the tax exemption is valid.

### TaxExemptionPercentage

- **Field API Name:** `TaxExemptionPercentage__c`
- **Data Type:** DOUBLE
- **Description:** Tax exemption percentage the account is eligible for.

### TaxExemptionStartDate

- **Field API Name:** `TaxExemptionStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Start date from which the tax exemption is valid.

### TaxExemptionType

- **Field API Name:** `TaxExemptionType__c`
- **Data Type:** TEXT
- **Description:** Type of tax exemption the account is eligible for.

### TaxId

- **Field API Name:** `TaxId__c`
- **Data Type:** TEXT
- **Description:** Tax identifier for the customer.

### TemporaryBillingAddressEndDate

- **Field API Name:** `TemporaryBillingAddressEndDate__c`
- **Data Type:** DATEONLY
- **Description:** End date for when the temporary billing address should be used.

### TemporaryBillingAddressId

- **Field API Name:** `TemporaryBillingAddressId__c`
- **Data Type:** TEXT
- **Description:** Temporary billing address used instead of the primary billing address.

### TemporaryBillingAddressStartDate

- **Field API Name:** `TemporaryBillingAddressStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Start date for when the temporary billing address should be used.
