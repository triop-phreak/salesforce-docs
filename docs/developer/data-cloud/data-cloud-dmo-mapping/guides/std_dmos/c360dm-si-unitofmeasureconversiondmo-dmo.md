---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa24626541947120d51332355b2fca3a20535016012173a89d58ea3c44c5ca39
title: Unit of Measure Conversion DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-unitofmeasureconversiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasureconversiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e6a97ba4df103a22cafef3fc2deec4a97d494a89b3e0b16d7d6a41e04e49f7c
products:
  - Data 360
---
# Unit of Measure Conversion DMO

## Object Properties

**Object API Name:** `ssot__UnitofMeasureConversion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ToUnitofMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **FromUnitofMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConversionFactorNumber](#conversionfactornumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FromUnitofMeasureId](#fromunitofmeasureid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FromUnitofMeasureId](#kq_fromunitofmeasureid)
- [KQ_Id](#kq_id)
- [KQ_ToUnitofMeasureId](#kq_tounitofmeasureid)
- [ToUnitofMeasureId](#tounitofmeasureid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConversionFactorNumber

- **Field API Name:** `ssot__ConversionFactorNumber__c`
- **Data Type:** DOUBLE
- **Description:** The conversion factor for the conversion.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FromUnitofMeasureId

- **Field API Name:** `ssot__FromUnitofMeasureId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure to be converted.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this UnitofMeasureConversion record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FromUnitofMeasureId

- **Field API Name:** `KQ_FromUnitofMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FromUnitofMeasureId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ToUnitofMeasureId

- **Field API Name:** `KQ_ToUnitofMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ToUnitofMeasureId

### ToUnitofMeasureId

- **Field API Name:** `ssot__ToUnitofMeasureId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure to be converted to.
