---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d33ac05bfbafb44107960edb7b3eca571850e300d874078772740e1989042e8
title: Trade In Tender DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-tradeintenderdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-tradeintenderdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4480526d8a8a902196fb409a226cf773b9645d1a2033138555b5af1941c8a0cf
products:
  - Data 360
---
# Trade In Tender DMO

## Object Properties

**Object API Name:** `ssot__TradeInTender__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PaymentMethodId** has a FOREIGNKEY relationship with the [Payment Method DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymentmethoddmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PaymentMethodId](#kq_paymentmethodid)
- [PaymentMethodId](#paymentmethodid)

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this TradeInTender record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PaymentMethodId

- **Field API Name:** `KQ_PaymentMethodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PaymentMethodId

### PaymentMethodId

- **Field API Name:** `ssot__PaymentMethodId__c`
- **Data Type:** TEXT
- **Description:** This relationship to the supertype entity allows joins in the schema deployed to the Customer Data Platform (CDP).
