---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c4790966e80bd2403a18bb18f2dcff489c49b9c8daadeb3654d370b55c97d92
title: Gift Refund DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-giftrefunddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftrefunddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e18e9d1ad625f4dc70c4243d2847be90e60613519b67d955c017fa3455cf184b
products:
  - Data 360
---
# Gift Refund DMO

A full or partial refund of a gift transaction.

## Object Properties

**Object API Name:** `ssot__GiftRefund__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **GiftTransactionId** has a FOREIGNKEY relationship with the [GiftTransaction DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-gifttransactiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Date](#date)
- [GiftTransactionId](#gifttransactionid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_GiftTransactionId](#kq_gifttransactionid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [Reason](#reason)
- [RefundAmount](#refundamount)
- [RefundDt](#refunddt)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Date

- **Field API Name:** `ssot__Date__c`
- **Data Type:** DATETIME
- **Description:** The date of the gift refund.

### GiftTransactionId

- **Field API Name:** `ssot__GiftTransactionId__c`
- **Data Type:** TEXT
- **Description:** The gift transaction associated with this refund.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GiftRefund record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_GiftTransactionId

- **Field API Name:** `KQ_GiftTransactionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftTransactionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The unique, auto-numbered name of the gift refund.

### Reason

- **Field API Name:** `ssot__Reason__c`
- **Data Type:** TEXT
- **Description:** The reason for the refund.

### RefundAmount

- **Field API Name:** `ssot__RefundAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of the refund.

### RefundDt

- **Field API Name:** `RefundDt__c`
- **Data Type:** DATEONLY
- **Description:** The date of the gift refund, without a time component.
