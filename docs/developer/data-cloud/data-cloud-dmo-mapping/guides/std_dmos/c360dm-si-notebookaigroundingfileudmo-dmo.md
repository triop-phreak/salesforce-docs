---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25436a4f8a12b3108b0d297a1660a7ac8fdd6a978b82d79157840390a1ffce1d
title: Notebook Ai Grounding File Udmo DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-notebookaigroundingfileudmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-notebookaigroundingfileudmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78dff6c0e8af6e6facc91f223365f38cf192a4aafbc30e59d057e48d1ff32e6a
products:
  - Data 360
---
# Notebook Ai Grounding File Udmo DMO

Captures target dmo for unstructured

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `NotebookAiGroundingFileUdmo_std__dlm`  
**Category:** Directory_Table  
**Availability:** Available in 258 and later versions  
**Primary Key Field:** FilePath  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [cdp_sys_SourceVersion](#cdp_sys_sourceversion)
- [ContentType](#contenttype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Etag](#etag)
- [FilePath](#filepath)
- [InternalOrganizationId](#internalorganizationid)
- [LastModified](#lastmodified)
- [Metadata](#metadata)
- [ParentId](#parentid)
- [ResolvedFilePath](#resolvedfilepath)
- [Size](#size)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### cdp_sys_SourceVersion

- **Field API Name:** `cdp_sys_SourceVersion__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the cdp sys source version.

### ContentType

- **Field API Name:** `ContentType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the content type.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Etag

- **Field API Name:** `Etag__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the etag.

### FilePath

- **Field API Name:** `FilePath__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the file path.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModified

- **Field API Name:** `LastModified__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modified.

### Metadata

- **Field API Name:** `Metadata__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the metadata.

### ParentId

- **Field API Name:** `ParentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ResolvedFilePath

- **Field API Name:** `ResolvedFilePath__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the resolved file path.

### Size

- **Field API Name:** `Size__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the size. Do not include currency symbols or commas.
