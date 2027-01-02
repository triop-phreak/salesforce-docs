---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a43831c8e8980710e44a9f7a1281ffbf8e125d1421f097a8a5904376a43c6436
title: Funding Award Disbursement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fundingawarddisbursementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fundingawarddisbursementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16d4af70ca11789ed1459f8ad6702dc1b2a73204dfd23426635d55cf007ac6d4
products:
  - Data 360
---
# Funding Award Disbursement DMO

## Object Properties

**Object API Name:** `ssot__FundingAwardDisbursement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FundingAwardId** has a FOREIGNKEY relationship with the [Funding Award DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fundingawarddmo-dmo.md) `Id` field.


## Fields

- [Amount](#amount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DisbursementDateTime](#disbursementdatetime)
- [DisbursementName](#disbursementname)
- [FundingAwardId](#fundingawardid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FundingAwardId](#kq_fundingawardid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PaymentMethodType](#paymentmethodtype)
- [ScheduledDateTime](#scheduleddatetime)
- [Status](#status)

### Amount

- **Field API Name:** `ssot__Amount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the amount. Do not include currency symbols or commas.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DisbursementDateTime

- **Field API Name:** `ssot__DisbursementDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the disbursement date time.

### DisbursementName

- **Field API Name:** `ssot__DisbursementName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the disbursement name.

### FundingAwardId

- **Field API Name:** `ssot__FundingAwardId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FundingAwardId

- **Field API Name:** `KQ_FundingAwardId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FundingAwardId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### PaymentMethodType

- **Field API Name:** `ssot__PaymentMethodType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the payment method type.

### ScheduledDateTime

- **Field API Name:** `ssot__ScheduledDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the scheduled date time.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of this record.
