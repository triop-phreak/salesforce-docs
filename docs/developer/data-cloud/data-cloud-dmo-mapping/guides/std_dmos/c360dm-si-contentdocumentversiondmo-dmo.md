---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b50c55f94b53ba50d4f8e43a230d48050cf5ec3ac84d18e6e448b29cc40f4904
title: Content Document Version DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contentdocumentversiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentdocumentversiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36661fd71ee1617cb23e338acc2225fd9d1dec7ae5c184f460d667d5331f32bd
products:
  - Data 360
---
# Content Document Version DMO

## Object Properties

**Object API Name:** `ssot__ContentDocumentVersion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ContentDocumentId** has a FOREIGNKEY relationship with the [Content Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentdocumentdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChecksumText](#checksumtext)
- [ContentDocumentId](#contentdocumentid)
- [ContentDocumentPublishStatus](#contentdocumentpublishstatus)
- [ContentSizeNumber](#contentsizenumber)
- [ContentUrl](#contenturl)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [FileExtensionName](#fileextensionname)
- [FileType](#filetype)
- [FirstPublishLocationId](#firstpublishlocationid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDeleted](#isdeleted)
- [IsLatest](#islatest)
- [KQ_ContentDocumentId](#kq_contentdocumentid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [OwnerId](#ownerid)
- [SystemModstamp](#systemmodstamp)
- [Title](#title)
- [VersionDataText](#versiondatatext)
- [VersionDataUrl](#versiondataurl)
- [VersionNumber](#versionnumber)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChecksumText

- **Field API Name:** `ssot__ChecksumText__c`
- **Data Type:** TEXT
- **Description:** MD5 checksum used to verify integrity of files.

### ContentDocumentId

- **Field API Name:** `ssot__ContentDocumentId__c`
- **Data Type:** TEXT
- **Description:** Required. ID of the document. This is a relationship field. Maximum size is 15 characters.

### ContentDocumentPublishStatus

- **Field API Name:** `ssot__ContentDocumentPublishStatus__c`
- **Data Type:** TEXT
- **Description:** Whether and how the document is published. Valid values are: Public, Personal Library and Upload Interrupted.

### ContentSizeNumber

- **Field API Name:** `ssot__ContentSizeNumber__c`
- **Data Type:** DOUBLE
- **Description:** Size of the document in bytes. Always zero for links.

### ContentUrl

- **Field API Name:** `ssot__ContentUrl__c`
- **Data Type:** TEXT
- **Description:** URL for links. This is only set for links. One of the fields that determines the FileType.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Required. Description of the content version. Maximum size is 255 characters.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** Corresponding record Id from external data source system.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** The system in which the ExternalRecordId was assigned.

### FileExtensionName

- **Field API Name:** `ssot__FileExtensionName__c`
- **Data Type:** TEXT
- **Description:** Required. File extension of the document. Maximum size is 255 characters.

### FileType

- **Field API Name:** `ssot__FileType__c`
- **Data Type:** TEXT
- **Description:** Required. Type of content determined by ContentUrl for links or PathOnClient for documents. Maximum size is 15 characters.

### FirstPublishLocationId

- **Field API Name:** `ssot__FirstPublishLocationId__c`
- **Data Type:** TEXT
- **Description:** ID of the location where the version was first published. Accepts all record IDs supported by ContentDocumentRelationship.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ContentDocumentVersion record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsDeleted

- **Field API Name:** `ssot__IsDeleted__c`
- **Data Type:** BOOLEAN
- **Description:** True if the Content Document file was logically deleted.

### IsLatest

- **Field API Name:** `ssot__IsLatest__c`
- **Data Type:** BOOLEAN
- **Description:** True if the Content Document Version is the latest version of the Content Document.

### KQ_ContentDocumentId

- **Field API Name:** `KQ_ContentDocumentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContentDocumentId

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** User who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Title of the document version.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** ID of the owner of this document. This is a relationship field. Maximum size is 255 characters.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was last modified by a user or by an automated process.

### Title

- **Field API Name:** `ssot__Title__c`
- **Data Type:** TEXT
- **Description:** The title of a document. Maximum size is 255 characters

### VersionDataText

- **Field API Name:** `ssot__VersionDataText__c`
- **Data Type:** TEXT
- **Description:** The content or body of the note, which can include properly formatted HTML or plain text. When a document is uploaded or downloaded via the API, it must be base64 encoded (for upload) or decoded (for download). Any special characters within plain text in the Content field must be escaped. You can escape special characters by calling content.escapeHtml4(). This field can't be set for links. The maximum file size you can upload via the SOAP API is 50 MB. When a document is uploaded or downloaded via the API, it is converted to base64 and stored in VersionData. This conversion increases the document size by approximately 37%. Account for the base64 conversion increase so that the file you plan to upload is less than 50 MB after conversion. If a custom Apex download handler is active, this field is accessed from the API, and the download is not allowed, Salesforce will return a CONTENT_CUSTOMIZED_DOWNLOAD_EXCEPTION error. Maximum size is 255 characters.

### VersionDataUrl

- **Field API Name:** `ssot__VersionDataUrl__c`
- **Data Type:** TEXT
- **Description:** The URL used to fetch a file from the binary data endpoint.

### VersionNumber

- **Field API Name:** `ssot__VersionNumber__c`
- **Data Type:** TEXT
- **Description:** The version number. The number increments with each version of the document, for example, 1, 2, and 3. Maximum size is 255 characters.
