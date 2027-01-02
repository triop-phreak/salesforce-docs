---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4789c604b8a0913b42784c270b6bbe805339aa27d7559c1d1658fe1b1c69ffd
title: Benefit Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefittypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefittypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf10f6d3873d41949fc165f22d628e3ff669fe0cbb2bc23b9432e37d475a9862
products:
  - Data 360
---
# Benefit Type DMO

Benefit Types include Healthcare, Financial and Loyalty

## Object Properties

**Object API Name:** `ssot__BenefitType__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **UnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_UnitOfMeasureId](#kq_unitofmeasureid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [ProgramBenefitType](#programbenefittype)
- [UnitOfMeasureId](#unitofmeasureid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Description of this record.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this BenefitType record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_UnitOfMeasureId

- **Field API Name:** `KQ_UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UnitOfMeasureId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Values of Benefit Type include: Loyalty, Healthcare, Financial.

### ProgramBenefitType

- **Field API Name:** `ProgramBenefitType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the program benefit type.

### UnitOfMeasureId

- **Field API Name:** `UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
