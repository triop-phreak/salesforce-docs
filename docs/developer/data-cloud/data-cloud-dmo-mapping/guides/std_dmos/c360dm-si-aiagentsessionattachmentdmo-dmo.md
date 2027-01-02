---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ba4a93d3d05b4596d1b4b92f2f2fba19872d5ae1a78ca61697090864ebc64af
title: Ai Agent Session Attachment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-aiagentsessionattachmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentsessionattachmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f2b5ca6283b802641912e3d7841eb4a7c76b81f374c7f7e654da652ec542581
products:
  - Data 360
---
# Ai Agent Session Attachment DMO

Stores metadata and file paths for attachments linked to AI Agent Sessions.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AiAgentSessionAttachment_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AiAgentSessionId** has a FOREIGNKEY relationship with the [AI Agent Session DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentsessiondmo-dmo.md) `Id` field.


## Fields

- [AiAgentSessionId](#aiagentsessionid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentDocumentVersionId](#contentdocumentversionid)
- [CreatedTimestamp](#createdtimestamp)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalSourceId](#externalsourceid)
- [FilePathName](#filepathname)
- [FileType](#filetype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AiAgentSessionId](#kq_aiagentsessionid)
- [KQ_Id](#kq_id)
- [SourceName](#sourcename)

### AiAgentSessionId

- **Field API Name:** `AiAgentSessionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentDocumentVersionId

- **Field API Name:** `ContentDocumentVersionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CreatedTimestamp

- **Field API Name:** `CreatedTimestamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the created timestamp.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FilePathName

- **Field API Name:** `FilePathName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the file path name.

### FileType

- **Field API Name:** `FileType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the file type.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AiAgentSessionId

- **Field API Name:** `KQ_AiAgentSessionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AiAgentSessionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### SourceName

- **Field API Name:** `SourceName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the source name.
