---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5987d6cfe3545d3fdfb72a7772a18ff0957029b78cb5899999c4360e51471ed2
title: Unit of Measure DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-unitofmeasuredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c33f5bd6aac858005df5074207cc20c8596674533cc6ae1c722022b91c569c8d
products:
  - Data 360
---
# Unit of Measure DMO

## Object Properties

**Object API Name:** `ssot__UnitOfMeasure__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [UnitOfMeasureCodeText](#unitofmeasurecodetext)
- [UnitOfMeasureType](#unitofmeasuretype)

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Definition of a unit of measure. For example what a mile or a kilogram is.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this UnitOfMeasure record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the unit of measure.

### UnitOfMeasureCodeText

- **Field API Name:** `ssot__UnitOfMeasureCodeText__c`
- **Data Type:** TEXT
- **Description:** Required. Code for the unit of measure. Maximum size is 255 characters.

### UnitOfMeasureType

- **Field API Name:** `ssot__UnitOfMeasureType__c`
- **Data Type:** TEXT
- **Description:** The kind of measurement that a unit of measure applies to. For example weight, surface area or amount of energy.
