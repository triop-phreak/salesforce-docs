---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a503b3788f42edf5e337d74c0cd005cc5ce9cffa5a010431ae95b4f53aea93d1
title: Gift Transaction Designation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-gifttransactiondesignationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-gifttransactiondesignationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed47947d636f7c0792bb6f6a706d89cc06df543dbcbe62e66cb2b486366e8fe6
products:
  - Data 360
---
# Gift Transaction Designation DMO

## Object Properties

**Object API Name:** `ssot__GiftTransactionDesignation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **GiftTransactionId** has a FOREIGNKEY relationship with the [GiftTransaction DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-gifttransactiondmo-dmo.md) `Id` field.
- **GiftDesignationId** has a FOREIGNKEY relationship with the [Gift Designation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftdesignationdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DesignationAmount](#designationamount)
- [GiftDesignationId](#giftdesignationid)
- [GiftTransactionId](#gifttransactionid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_GiftDesignationId](#kq_giftdesignationid)
- [KQ_GiftTransactionId](#kq_gifttransactionid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [Percent](#percent)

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

### DesignationAmount

- **Field API Name:** `ssot__DesignationAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of the transaction allocated to the designation.

### GiftDesignationId

- **Field API Name:** `ssot__GiftDesignationId__c`
- **Data Type:** TEXT
- **Description:** The gift designation associated with this transaction designation.

### GiftTransactionId

- **Field API Name:** `ssot__GiftTransactionId__c`
- **Data Type:** TEXT
- **Description:** The transaction associated with this transaction designation.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GiftTransactionDesignation record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_GiftDesignationId

- **Field API Name:** `KQ_GiftDesignationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftDesignationId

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
- **Description:** The name of the gift designation allocation.

### Percent

- **Field API Name:** `ssot__Percent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the transaction amount allocated to the designation.
