---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 218d5a9f9e06298af7a1f915482c0325fd0a517d2c1fb9fb7c5c9a5604134774
title: Harmonized Content DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-harmonizedcontentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-harmonizedcontentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3f12b1d2ace7f163b71c156a6c2d7634180e3885a5de951e7a9c0482efe12ea
products:
  - Data 360
---
# Harmonized Content DMO

Unstructured documents that have been normalized and enriched into a common schema.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `HarmonizedContent_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [Attachments](#attachments)
- [Author](#author)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CitationReference](#citationreference)
- [ConnectorType](#connectortype)
- [ContentType](#contenttype)
- [DataCloudContentId](#datacloudcontentid)
- [DataSource](#datasource)
- [DataSourceId](#datasourceid)
- [DataSourceObject](#datasourceobject)
- [DataSourceObjectId](#datasourceobjectid)
- [DeveloperName](#developername)
- [Errors](#errors)
- [Etag](#etag)
- [FilePath](#filepath)
- [FileSizeMbytes](#filesizembytes)
- [HarmonizationMetadata](#harmonizationmetadata)
- [Id](#id)
- [InternalOrganization](#internalorganization)
- [InternalOrganizationId](#internalorganizationid)
- [IsHarmonized](#isharmonized)
- [KQ_Id](#kq_id)
- [Labels](#labels)
- [Language](#language)
- [LastModified](#lastmodified)
- [LastSeen](#lastseen)
- [Metadata](#metadata)
- [OriginalContentType](#originalcontenttype)
- [OriginId](#originid)
- [ParentId](#parentid)
- [QuestionsAnswers](#questionsanswers)
- [ResolvedFilePath](#resolvedfilepath)
- [Score](#score)
- [ShortDescription](#shortdescription)
- [Source](#source)
- [SourceUrl](#sourceurl)
- [Summary](#summary)
- [TagMetadata](#tagmetadata)
- [Text](#text)
- [Title](#title)
- [TocId](#tocid)
- [TocMetadata](#tocmetadata)
- [TocOrder](#tocorder)
- [TocParent](#tocparent)

### Attachments

- **Field API Name:** `Attachments__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the attachments.

### Author

- **Field API Name:** `Author__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the author.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CitationReference

- **Field API Name:** `CitationReference__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the citation reference.

### ConnectorType

- **Field API Name:** `ConnectorType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the connector type.

### ContentType

- **Field API Name:** `ContentType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the content type.

### DataCloudContentId

- **Field API Name:** `DataCloudContentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSource

- **Field API Name:** `DataSource__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the data source.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObject

- **Field API Name:** `DataSourceObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the data source object.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeveloperName

- **Field API Name:** `DeveloperName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the developer name.

### Errors

- **Field API Name:** `Errors__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the errors.

### Etag

- **Field API Name:** `Etag__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the etag.

### FilePath

- **Field API Name:** `FilePath__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the file path.

### FileSizeMbytes

- **Field API Name:** `FileSizeMbytes__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the file size mbytes. Do not include currency symbols or commas.

### HarmonizationMetadata

- **Field API Name:** `HarmonizationMetadata__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the harmonization metadata.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganization

- **Field API Name:** `InternalOrganization__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the internal organization.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsHarmonized

- **Field API Name:** `IsHarmonized__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is harmonized (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Labels

- **Field API Name:** `Labels__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the labels.

### Language

- **Field API Name:** `Language__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the language.

### LastModified

- **Field API Name:** `LastModified__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modified.

### LastSeen

- **Field API Name:** `LastSeen__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the last seen.

### Metadata

- **Field API Name:** `Metadata__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the metadata.

### OriginalContentType

- **Field API Name:** `OriginalContentType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the original content type.

### OriginId

- **Field API Name:** `OriginId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ParentId

- **Field API Name:** `ParentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### QuestionsAnswers

- **Field API Name:** `QuestionsAnswers__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the questions answers.

### ResolvedFilePath

- **Field API Name:** `ResolvedFilePath__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the resolved file path.

### Score

- **Field API Name:** `Score__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the score.

### ShortDescription

- **Field API Name:** `ShortDescription__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the short description.

### Source

- **Field API Name:** `Source__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the source.

### SourceUrl

- **Field API Name:** `SourceUrl__c`
- **Data Type:** TEXT
- **Description:** The URL for source url.

### Summary

- **Field API Name:** `Summary__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the summary.

### TagMetadata

- **Field API Name:** `TagMetadata__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the tag metadata.

### Text

- **Field API Name:** `Text__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the text.

### Title

- **Field API Name:** `Title__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the title.

### TocId

- **Field API Name:** `TocId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TocMetadata

- **Field API Name:** `TocMetadata__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the toc metadata.

### TocOrder

- **Field API Name:** `TocOrder__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the toc order.

### TocParent

- **Field API Name:** `TocParent__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the toc parent.
