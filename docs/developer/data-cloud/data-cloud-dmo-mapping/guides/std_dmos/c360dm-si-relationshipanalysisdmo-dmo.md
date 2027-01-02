---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d76957ded8653beb5a6e751e1ea1cd8b3446bc49e061f2b8535f07321beee877
title: Relationship Analysis DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-relationshipanalysisdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-relationshipanalysisdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcb4b4b67fc2c3182ffccb63ed8efefb449647ec97e4d44ef98a91c8a61790c8
products:
  - Data 360
---
# Relationship Analysis DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RelationshipAnalysis_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [AiScoringModelRecordIdentifier](#aiscoringmodelrecordidentifier)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiagnosticDetailTxt](#diagnosticdetailtxt)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [JobIdentifier](#jobidentifier)
- [KQ_Id](#kq_id)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [PrimaryObject](#primaryobject)
- [PrimaryRecordIdentifier](#primaryrecordidentifier)
- [Status](#status)
- [TriggerMethodName](#triggermethodname)
- [UsageType](#usagetype)

### AiScoringModelRecordIdentifier

- **Field API Name:** `AiScoringModelRecordIdentifier__c`
- **Data Type:** TEXT
- **Description:** The AI scoring model definition associated with the record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiagnosticDetailTxt

- **Field API Name:** `DiagnosticDetailTxt__c`
- **Data Type:** TEXT
- **Description:** The diagnostic information, such as stage timings, error codes, and flags.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RelationshipAnalysis record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JobIdentifier

- **Field API Name:** `JobIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the asynchronous job or request used by the queue processor.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was last modified.

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** The auto-generated name of the relationship analysis record.

### PrimaryObject

- **Field API Name:** `PrimaryObject__c`
- **Data Type:** TEXT
- **Description:** The type of the primary object, such as Account or Opportunity.

### PrimaryRecordIdentifier

- **Field API Name:** `PrimaryRecordIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the primary record.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the status of the record, such as Active, Stale, or Error.

### TriggerMethodName

- **Field API Name:** `TriggerMethodName__c`
- **Data Type:** TEXT
- **Description:** Specifies the method that triggered the research, such as a manual click or an automated process.

### UsageType

- **Field API Name:** `UsageType__c`
- **Data Type:** TEXT
- **Description:** Specifies the configuration type used to differentiate feature usage, such as Relationship Research.
