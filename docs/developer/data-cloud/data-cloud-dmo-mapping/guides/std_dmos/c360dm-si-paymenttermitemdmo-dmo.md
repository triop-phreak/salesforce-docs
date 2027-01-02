---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 103efd40603a1f685acb4bd9494737bc24fdc6df6cbdea757cf70c5217b430fe
title: Payment Term Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-paymenttermitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymenttermitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d96ebc0c8359cb7228346250acd3f15384bee7629f6688ed8a11f85c6ec50e1b
products:
  - Data 360
---
# Payment Term Item DMO

## Object Properties

**Object API Name:** `ssot__PaymentTermItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [PaymentTermId](#paymenttermid)
- [PaymentTermItemType](#paymenttermitemtype)
- [PaymentTimeframe](#paymenttimeframe)
- [PeriodNumber](#periodnumber)
- [PeriodUnitName](#periodunitname)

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

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PaymentTermId

- **Field API Name:** `ssot__PaymentTermId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PaymentTermItemType

- **Field API Name:** `ssot__PaymentTermItemType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the payment term item type.

### PaymentTimeframe

- **Field API Name:** `ssot__PaymentTimeframe__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the payment timeframe.

### PeriodNumber

- **Field API Name:** `ssot__PeriodNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the period number. Do not include currency symbols or commas.

### PeriodUnitName

- **Field API Name:** `ssot__PeriodUnitName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the period unit name.
