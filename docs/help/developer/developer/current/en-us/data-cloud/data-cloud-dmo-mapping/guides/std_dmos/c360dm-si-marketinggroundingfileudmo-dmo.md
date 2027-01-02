---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc3bb4b7b0d01f9f84ac8935e08be2d0422a7d8ffc2c9e8162c525bdad4340d3
title: Marketing Grounding File U Dmo DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-marketinggroundingfileudmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketinggroundingfileudmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28dc6353924f31205285cfadc4e9550e2cf314c59d31b7e82247e0f577329e34
products:
  - Data 360
---
# Marketing Grounding File U Dmo DMO

Captures target dmo for unstructured

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MarketingGroundingFileUDmo_std__dlm`  
**Category:** Directory_Table  
**Availability:** Available in 260 and later versions  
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
- [KQ_FilePath](#kq_filepath)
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

### KQ_FilePath

- **Field API Name:** `KQ_FilePath__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FilePath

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
