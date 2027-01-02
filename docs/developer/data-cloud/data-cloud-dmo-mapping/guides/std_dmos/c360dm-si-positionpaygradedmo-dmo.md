---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f986251ce606f2222e373d0d357a9c2bd8228aeddd9db06fb018a1ed43a19dcf
title: Position Pay Grade DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-positionpaygradedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-positionpaygradedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b958c403b02fad92e252f10f3dea1e703eeeacb0529670f89671693c5b5c5f9
products:
  - Data 360
---
# Position Pay Grade DMO

## Object Properties

**Object API Name:** `ssot__PositionPayGrade__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PositionId** has a FOREIGNKEY relationship with the [Position DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-positiondmo-dmo.md) `Id` field.
- **PayGradeId** has a FOREIGNKEY relationship with the [Pay Grade DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paygradedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PayGradeId](#kq_paygradeid)
- [KQ_PositionId](#kq_positionid)
- [Name](#name)
- [PayGradeId](#paygradeid)
- [PositionId](#positionid)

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
- **Description:** Required. A unique, system-generated identifier for this PositionPayGrade record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PayGradeId

- **Field API Name:** `KQ_PayGradeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PayGradeId

### KQ_PositionId

- **Field API Name:** `KQ_PositionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PositionId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the position pay grade.

### PayGradeId

- **Field API Name:** `ssot__PayGradeId__c`
- **Data Type:** TEXT
- **Description:** The pay grade associated with the position pay grade.

### PositionId

- **Field API Name:** `ssot__PositionId__c`
- **Data Type:** TEXT
- **Description:** The position associated with the position pay grade.
