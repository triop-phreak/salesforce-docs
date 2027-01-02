---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 598cbab7a9b42b663ef0160a97e5f415f90d0a2691c04c11551860e21d36f131
title: Competency Related Object DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-competencyrelatedobjectdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-competencyrelatedobjectdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc4653572341000b0f9f31ad73e49ae1c27729f0e71f059a6a01ed8f09738f16
products:
  - Data 360
---
# Competency Related Object DMO

Represents a junction between competency and another object.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CompetencyRelatedObject_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CompetencyId** has a FOREIGNKEY relationship with the [Competency DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-competencydmo-dmo.md) `Id` field.
- **RelatedToId** has a FOREIGNKEY relationship with the [Involvement Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-involvementgroupdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompetencyId](#competencyid)
- [CompetencyRelatedObjectName](#competencyrelatedobjectname)
- [CompetencyType](#competencytype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CompetencyId](#kq_competencyid)
- [KQ_Id](#kq_id)
- [KQ_RelatedToId](#kq_relatedtoid)
- [RelatedToId](#relatedtoid)
- [RelatedToObject](#relatedtoobject)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompetencyId

- **Field API Name:** `CompetencyId__c`
- **Data Type:** TEXT
- **Description:** The competency related to the object.

### CompetencyRelatedObjectName

- **Field API Name:** `CompetencyRelatedObjectName__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the competency related object.

### CompetencyType

- **Field API Name:** `CompetencyType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the competency. Example values include Achieved, Acquired

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CompetencyId

- **Field API Name:** `KQ_CompetencyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CompetencyId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedToId

- **Field API Name:** `KQ_RelatedToId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedToId

### RelatedToId

- **Field API Name:** `RelatedToId__c`
- **Data Type:** TEXT
- **Description:** The object id related to the competency.

### RelatedToObject

- **Field API Name:** `RelatedToObject__c`
- **Data Type:** TEXT
- **Description:** The related record's object associated with the competency related object.
