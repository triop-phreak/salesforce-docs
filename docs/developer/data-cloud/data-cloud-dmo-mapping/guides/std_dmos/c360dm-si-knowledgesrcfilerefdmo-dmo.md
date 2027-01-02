---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 913e0bf6ff686a2bbdc6d238462c3a4ba494cfbbd5adf115e50158131c4d3f5a
title: Knowledge Src File Ref Dmo DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-knowledgesrcfilerefdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-knowledgesrcfilerefdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e3684c3dee8697c1b52db7cb5d8fa4981acad4aaeeed4dfb72f2d9639bafd6c
products:
  - Data 360
---
# Knowledge Src File Ref Dmo DMO

Captures target dmo for unstructured

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `KnowledgeSrcFileRefDmo_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 258 and later versions  
**Primary Key Field:** FilePath  

## Relationships

- **FilePath** has a FOREIGNKEY relationship with the [Notebook Ai Grounding File Udmo DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-notebookaigroundingfileudmo-dmo.md) `FilePath` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [cdp_sys_SourceVersion](#cdp_sys_sourceversion)
- [ContainerId](#containerid)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FileName](#filename)
- [FilePath](#filepath)
- [FileType](#filetype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDeleted](#isdeleted)
- [KQ_FilePath](#kq_filepath)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [Name1](#name1)
- [OwnerId](#ownerid)
- [SfdcOrganizationId](#sfdcorganizationid)
- [SourceFileStatus](#sourcefilestatus)
- [SystemModstamp](#systemmodstamp)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### cdp_sys_SourceVersion

- **Field API Name:** `cdp_sys_SourceVersion__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the cdp sys source version.

### ContainerId

- **Field API Name:** `ContainerId__c`
- **Data Type:** TEXT
- **Description:** Identifier of the container that holds this knowledge source file reference.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FileName

- **Field API Name:** `FileName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the file name.

### FilePath

- **Field API Name:** `FilePath__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the file path.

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

### IsDeleted

- **Field API Name:** `IsDeleted__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is deleted.

### KQ_FilePath

- **Field API Name:** `KQ_FilePath__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FilePath

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### Name1

- **Field API Name:** `Name1__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the name1.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the user who owns this record.

### SfdcOrganizationId

- **Field API Name:** `SfdcOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SourceFileStatus

- **Field API Name:** `SourceFileStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the source file status.

### SystemModstamp

- **Field API Name:** `SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last system modification.
