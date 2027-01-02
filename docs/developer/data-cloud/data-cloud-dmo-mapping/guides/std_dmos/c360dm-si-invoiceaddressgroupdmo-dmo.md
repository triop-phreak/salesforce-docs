---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ec498d492b2bb2c999e06d17ad4d37239dd6129458eb640e45887e6aa19aaf1
title: Invoice Address Group DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-invoiceaddressgroupdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-invoiceaddressgroupdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bbb598b24795d07fd4f84ca769b2254e01d2d642c714bb8d3de0b120180b828
products:
  - Data 360
---
# Invoice Address Group DMO

## Object Properties

**Object API Name:** `ssot__InvoiceAddressGroup__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [Address](#address)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvoiceId](#invoiceid)
- [KQ_Id](#kq_id)
- [Name](#name)

### Address

- **Field API Name:** `ssot__Address__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the address.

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

### InvoiceId

- **Field API Name:** `ssot__InvoiceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.
