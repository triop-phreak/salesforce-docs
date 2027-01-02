---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e130bf081bdf708bf3aa93c4ebe9bb6f96cb3d07b70fc19931f622e38644ccd
title: Job Position Pay Grade DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-jobpositionpaygradedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobpositionpaygradedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2278ed75c00e2b1303e490c19b4f49d44aa836ef8306cba22b15e85c2bfcf3d6
products:
  - Data 360
---
# Job Position Pay Grade DMO

## Object Properties

**Object API Name:** `ssot__JobPositionPayGrade__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **JobPositionId** has a FOREIGNKEY relationship with the [Job Position DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobpositiondmo-dmo.md) `Id` field.
- **PositionPayGradeId** has a FOREIGNKEY relationship with the [Position Pay Grade DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-positionpaygradedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [JobPositionId](#jobpositionid)
- [KQ_Id](#kq_id)
- [KQ_JobPositionId](#kq_jobpositionid)
- [KQ_PositionPayGradeId](#kq_positionpaygradeid)
- [Name](#name)
- [PositionPayGradeId](#positionpaygradeid)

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
- **Description:** Required. A unique, system-generated identifier for this JobPositionPayGrade record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JobPositionId

- **Field API Name:** `ssot__JobPositionId__c`
- **Data Type:** TEXT
- **Description:** The job position associated with the job position pay grade.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_JobPositionId

- **Field API Name:** `KQ_JobPositionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for JobPositionId

### KQ_PositionPayGradeId

- **Field API Name:** `KQ_PositionPayGradeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PositionPayGradeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the job position pay grade.

### PositionPayGradeId

- **Field API Name:** `ssot__PositionPayGradeId__c`
- **Data Type:** TEXT
- **Description:** The position pay grade associated with the job position pay grade.
