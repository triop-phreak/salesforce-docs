---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3810c3348ad05c261d8fd66f5632ea60156c49271544efc8de33d2f79a6b0585
title: Payment Term DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-paymenttermdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymenttermdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca739c1660cccabcdbd8ea74ac383926c625828bbcada51730afa517f21759e9
products:
  - Data 360
---
# Payment Term DMO

## Object Properties

**Object API Name:** `ssot__PaymentTerm__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDefault](#isdefault)
- [KQ_Id](#kq_id)
- [PaymentTermName](#paymenttermname)
- [PaymentTermStatus](#paymenttermstatus)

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
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsDefault

- **Field API Name:** `ssot__IsDefault__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is default (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PaymentTermName

- **Field API Name:** `ssot__PaymentTermName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the payment term name.

### PaymentTermStatus

- **Field API Name:** `ssot__PaymentTermStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the payment term status.
