---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 592d2d95956110db2361b0c6d8103c07ebfc13881306959a9dc20b0dd1a0aafb
title: ContentDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_contentdocument.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_contentdocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbbefed2d9c4e22b2f398e87cb56ec4d8194bd3c177ad7d615ca45adbb176336
products:
  - Consumer Goods
---
# ContentDocument

Represents a document that has been uploaded to a library in Salesforce CRM Content or Salesforce Files.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ArchivedById

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** The ID of the user who archived the document. This field is available in API version 24.0 and later.

This is a relationship field.

**Refers To:** User

### ArchivedDate

**Type:** date

**Properties:** Filter, Group, Nillable, Sort

**Description:** The date when the document was archived. This field is available in API version 24.0 and later.

### ContentAssetId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort, Update

**Description:** If the ContentDocument is an asset file, this field points to the asset. For most objects, the value of this field is null. This field is available in API version 38.0 and later. This is a relationship field.

**Relationship Name:** ContentAsset

**Relationship Type:** Lookup

**Refers To:** ContentAsset

### ContentModifiedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** Date the document was modified. ContentModifiedDate updates when, for example, the document is renamed or a new document version is uploaded. When you’re uploading the first version of a document, ContentModifiedDate can be set to the current time or anytime in the past. This field is available in API version 32.0 and later.

### ContentSize

**Type:** int

**Properties:** Filter, Group, Nillable, Sort

**Description:** The size of the document in bytes for files smaller than 2 GB. If the file is 2 GB or larger, use the ContentSizeLong field This field is available in API version 31.0 and later.

### ContentSizeLong

**Type:** long

**Properties:** Filter, Group, Nillable, Sort

**Description:** The size of the document in bytes. This field is available in API version 65.0 and later. We recommend that you use this field instead of ContentSize even for files smaller than 2 GB.

### Description

**Type:** textarea

**Properties:** Filter, Nillable, Sort, Update

**Description:** A description of the document. This field is available in API version 31.0 and later.

### FileExtension

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** File extension of the document. This field is available in API version 31.0 and later.

### FileType

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** Type of document, determined by the file extension. This field is available in API version 31.0 and later.

### IsArchived

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the document has been archived ( true ) or not ( false ).

### IsInternalOnly

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates that a file is for internal use only. When true , prevents users with the Query Non Vetoed Files permission from viewing and performing SOQL query on public and non vetoed files in a Data Cloud org. Default value is false . This field is available in API version 62.0 and later.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed a record related to this record or list view .

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed this record or list view . If this value is null, this record or list view might only have been referenced ( LastReferencedDate ) and not viewed.

### LatestPublishedVersionId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** ID of the latest document version (ContentVersion). This is a relationship field.

**Relationship Name:** LatestPublishedVersion

**Relationship Type:** Lookup

**Refers To:** ContentVersion

### MalwareScanDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The date the document was scanned for malware.

### MalwareScanStatus

**Type:** picklist

**Properties:** Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Indicates whether the document was scanned for malware and whether it's safe or malicious. `NotScanned`—The file hasn't yet been scanned for malware. This is the default value. `Scheduled`—The file scan is in progress. `Clean`—The file was scanned and doesn't contain malware. `Malicious`—The file was scanned and contains malware. `Skipped`—The file can't be scanned because it's either larger than 100 MB or it's a Salesforce-generated file, such as a Content Note. `Failed`—The file wasn't scanned because of an error.

Possible values are:

-   `Clean`
-   `Failed`
-   `Malicious`
-   `NotScanned`
-   `Scheduled`
-   `Skipped`

### OwnerId

**Type:** reference

**Properties:** Filter, Group, Sort, Update

**Description:** ID of the owner of this document. This is a relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** User

### ParentId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort, Update

**Description:** ID of the library that owns the document. Created automatically when inserting a ContentVersion via the API for the first time. This field is available in API version 24.0 and later when Salesforce CRM Content is enabled.

This is a relationship field.

**Refers To:** ContentWorkspace

### PublishStatus

**Type:** picklist

**Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort

**Description:** Indicates if and how the document is published. Valid values are: P —The document is published to a public library and is visible to other users. Label is Public . R —The document is published to a personal library and is not visible to other users. Label is Personal Library . U —The document is not published because publishing was interrupted. Label is Upload Interrupted .

Possible values are:

-   `P`
-   `R`
-   `U`

### SharingOption

**Type:** picklist

**Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Controls whether sharing is frozen for a file. Only administrators and file owners with Collaborator access to the file can modify this field. Default is Allowed , which means that new shares are allowed. When set to Restricted , new shares are prevented without affecting existing shares. This field is available in API versions 35.0 and later.

Possible values are:

-   `A`
-   `R`

### SharingPrivacy

**Type:** picklist

**Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Controls sharing privacy for a file. Only administrators and file owners with Collaborator access to the file can modify this field. Valid values are: N —Default. Label is Visible to Anyone With Record Access P —The file is private on records but can be shared selectively with others. Label is Private on Records . This field is available in API versions 41.0 and later.

Possible values are:

-   `N`
-   `P`

### Title

**Type:** string

**Properties:** Filter, Group, idLookup, Sort, Update

**Description:** The title of a document.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[ContentDocumentHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
