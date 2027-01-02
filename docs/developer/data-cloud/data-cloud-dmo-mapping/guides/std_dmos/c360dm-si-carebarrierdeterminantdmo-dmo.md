---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db4358bffae25bf8c33dfa627c95ea6a07ed956009943098c8967c9aaed2fac7
title: Care Barrier Determinant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-carebarrierdeterminantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carebarrierdeterminantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38d4123ebb8e9007053d47efef0210e1892d2a9c2a6ec4092b91c6bbea7f228b
products:
  - Data 360
---
# Care Barrier Determinant DMO

## Object Properties

**Object API Name:** `ssot__CareBarrierDeterminant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CareDeterminantId** has a FOREIGNKEY relationship with the [Care Determinant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caredeterminantdmo-dmo.md) `Id` field.


## Fields

- [CareBarrierId](#carebarrierid)
- [CareDeterminantId](#caredeterminantid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareDeterminantId](#kq_caredeterminantid)
- [KQ_Id](#kq_id)
- [Name](#name)

### CareBarrierId

- **Field API Name:** `ssot__CareBarrierId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CareDeterminantId

- **Field API Name:** `ssot__CareDeterminantId__c`
- **Data Type:** TEXT
- **Description:** The ID of the care determinant associated with this record.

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
- **Description:** Required. A unique, system-generated identifier for this CareBarrierDeterminant record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareDeterminantId

- **Field API Name:** `KQ_CareDeterminantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareDeterminantId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the relationship between the barrier and the determinant. For example, Mold growth in home: Housing.
