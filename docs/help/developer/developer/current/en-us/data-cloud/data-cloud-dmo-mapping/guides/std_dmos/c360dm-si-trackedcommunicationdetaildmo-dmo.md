---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9372899f5eb7ac8ddf8cc2d024fc4cbc46707c5d483c2ab076f6ae6c8176793
title: Tracked Communication Detail DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-trackedcommunicationdetaildmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-trackedcommunicationdetaildmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0929d471e0c93e4d642661d2535968c799704953ec1cd53c66bd8125ebc0af74
products:
  - Data 360
---
# Tracked Communication Detail DMO

Represents detail information associated with a tracked communication record.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `TrackedCommunicationDetail_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TrackedCommunicationId** has a FOREIGNKEY relationship with the [Tracked Communication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-trackedcommunicationdmo-dmo.md) `Id` field.
- **DetailReferenceRecordId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **DetailCodeRecordId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DetailCodeRecordId](#detailcoderecordid)
- [DetailCodeRecordObject](#detailcoderecordobject)
- [DetailRefereceRecordObject](#detailreferecerecordobject)
- [DetailReferenceRecordId](#detailreferencerecordid)
- [DetailType](#detailtype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_DetailCodeRecordId](#kq_detailcoderecordid)
- [KQ_DetailReferenceRecordId](#kq_detailreferencerecordid)
- [KQ_Id](#kq_id)
- [KQ_TrackedCommunicationId](#kq_trackedcommunicationid)
- [TrackedCommDetailName](#trackedcommdetailname)
- [TrackedCommunicationId](#trackedcommunicationid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DetailCodeRecordId

- **Field API Name:** `DetailCodeRecordId__c`
- **Data Type:** TEXT
- **Description:** The code set that contains the information to be added to the tracked communication record when the detail type is Category, Medium, Reason Code, or Payload.

### DetailCodeRecordObject

- **Field API Name:** `DetailCodeRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the detail code record.

### DetailRefereceRecordObject

- **Field API Name:** `DetailRefereceRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the detail reference record.

### DetailReferenceRecordId

- **Field API Name:** `DetailReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** The detail record that contains the information to be added to the tracked communication record when the detail type is about.

### DetailType

- **Field API Name:** `DetailType__c`
- **Data Type:** TEXT
- **Description:** The type of information that you're adding to the tracked communication record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_DetailCodeRecordId

- **Field API Name:** `KQ_DetailCodeRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DetailCodeRecordId

### KQ_DetailReferenceRecordId

- **Field API Name:** `KQ_DetailReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DetailReferenceRecordId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_TrackedCommunicationId

- **Field API Name:** `KQ_TrackedCommunicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TrackedCommunicationId

### TrackedCommDetailName

- **Field API Name:** `TrackedCommDetailName__c`
- **Data Type:** TEXT
- **Description:** The name of the tracked communication detail.

### TrackedCommunicationId

- **Field API Name:** `TrackedCommunicationId__c`
- **Data Type:** TEXT
- **Description:** The parent tracked communication record you're adding information to.
