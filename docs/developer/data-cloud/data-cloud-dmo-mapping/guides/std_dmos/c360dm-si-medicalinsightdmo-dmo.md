---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ae71676c9f2a6fd9023b475523c1314d9bf35b747f25d424c8805d3b2410723
title: Medical Insight DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-medicalinsightdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicalinsightdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa671494be71505c6f4dd2836a7f2c8277ef72357dc7e5ab734e2aae12b88538
products:
  - Data 360
---
# Medical Insight DMO

Represents  the important information observed / heard through various outlets (e.g. meetings, calls, research…) used to build better strategies for better patient care

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MedicalInsight_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentMedicalInsightId** has a FOREIGNKEY relationship with the [Medical Insight DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicalinsightdmo-dmo.md) `Id` field.
- **SourceContextRecordId** has a FOREIGNKEY relationship with the [Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-visitdmo-dmo.md) `Id` field.
- **SourceContextRecordId** has a FOREIGNKEY relationship with the [Managed Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChildMedicalInsightCount](#childmedicalinsightcount)
- [ContentText](#contenttext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultRank](#defaultrank)
- [GoalDefinitionCount](#goaldefinitioncount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ParentMedicalInsightId](#kq_parentmedicalinsightid)
- [KQ_SourceContextRecordId](#kq_sourcecontextrecordid)
- [LastUpvotedDate](#lastupvoteddate)
- [MedicalInsightName](#medicalinsightname)
- [ParentMedicalInsightId](#parentmedicalinsightid)
- [SourceContextObject](#sourcecontextobject)
- [SourceContextRecordId](#sourcecontextrecordid)
- [SourceType](#sourcetype)
- [UpvoteCount](#upvotecount)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChildMedicalInsightCount

- **Field API Name:** `ChildMedicalInsightCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of child insights linked to the medical insight.

### ContentText

- **Field API Name:** `ContentText__c`
- **Data Type:** TEXT
- **Description:** The content of the medical insight, such as observations, signals, or trends regarding patients, Healthcare Professionals, or the broader healthcare environment that have the potential to drive strategic decisions or patient outcomes.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DefaultRank

- **Field API Name:** `DefaultRank__c`
- **Data Type:** DOUBLE
- **Description:** The relative rank of the medical insight, calculated using your organization's custom logic based on engagement signals like upvotes and linked insights.

### GoalDefinitionCount

- **Field API Name:** `GoalDefinitionCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of goal definitions or objectives associated with the medical insight.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the medical insight.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentMedicalInsightId

- **Field API Name:** `KQ_ParentMedicalInsightId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentMedicalInsightId

### KQ_SourceContextRecordId

- **Field API Name:** `KQ_SourceContextRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceContextRecordId

### LastUpvotedDate

- **Field API Name:** `LastUpvotedDate__c`
- **Data Type:** DATETIME
- **Description:** The date when a user last upvoted the medical insight.

### MedicalInsightName

- **Field API Name:** `MedicalInsightName__c`
- **Data Type:** TEXT
- **Description:** The name of the medical insight.

### ParentMedicalInsightId

- **Field API Name:** `ParentMedicalInsightId__c`
- **Data Type:** TEXT
- **Description:** That parent object of the medical insight.

### SourceContextObject

- **Field API Name:** `SourceContextObject__c`
- **Data Type:** TEXT
- **Description:** The object that's the source of the medical insight.

### SourceContextRecordId

- **Field API Name:** `SourceContextRecordId__c`
- **Data Type:** TEXT
- **Description:** The ID of the record that's the source of the medical insight.

### SourceType

- **Field API Name:** `SourceType__c`
- **Data Type:** TEXT
- **Description:** The type of the channel through which the medical insight was captured.

### UpvoteCount

- **Field API Name:** `UpvoteCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of upvotes received for the medical insight.
