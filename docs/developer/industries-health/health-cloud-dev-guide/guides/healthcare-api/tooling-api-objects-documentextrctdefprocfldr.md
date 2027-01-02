---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 684ac276a57081afe12cb7e7290cecf5a64b135f2f15161d29e996342631c23b
title: DocumentExtrctDefProcFldr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/tooling-api-objects-documentextrctdefprocfldr.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/tooling-api-objects-documentextrctdefprocfldr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6890d65a5f9d99f0fd67ad4d74a4ce9c9123ddf7b60ae28eff8493500801f8ac
products:
  - Health
---

# DocumentExtrctDefProcFldr

Represents a Document Extraction Definition Processing Folder record in your Salesforce org. This object is available in API version 67.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Supported REST API Calls

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### ContentHubRepositoryId

-   **Type**: Reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Files Connect Repository ID of this Document Extraction Definition Processing Folder.
-   **Relationship Name**: ContentHubRepository
-   **Relationship Type**: Lookup
-   **Refers To**: ContentHubRepository

### CreatedById

-   **Type**: Reference
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: The Created By ID of this Document Extraction Definition Processing Folder.
-   **Relationship Name**: CreatedBy
-   **Relationship Type**: Lookup
-   **Refers To**: User

### CreatedDate

-   **Type**: Datetime
-   **Properties**: Defaulted on create, Filter, Sort
-   **Description**: The Created Date of this Document Extraction Definition Processing Folder.

### DocumentExtractionDefId

-   **Type**: Reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Document Extraction Definition ID of this Document Extraction Definition Processing Folder.
-   **Relationship Name**: DocumentExtractionDef
-   **Relationship Type**: Lookup
-   **Refers To**: DocumentExtractionDef

### FolderPath

-   **Type**: Textarea
-   **Properties**: Create, Update
-   **Description**: The Folder Path of this Document Extraction Definition Processing Folder.

### FolderType

-   **Type**: Picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Possible values**:

    -   `Amazon`—Amazon S3
    -   `AzureBlob`—Azure Blob
    -   `ContentFolder`—Content Folder

### Id

-   **Type**: Id
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: The Document Extraction Definition Processing Folder ID of this Document Extraction Definition Processing Folder.

### IsDeleted

-   **Type**: Boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: The Deleted of this Document Extraction Definition Processing Folder.

### LastModifiedById

-   **Type**: Reference
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: The Last Modified By ID of this Document Extraction Definition Processing Folder.
-   **Relationship Name**: LastModifiedBy
-   **Relationship Type**: Lookup
-   **Refers To**: User

### LastModifiedDate

-   **Type**: datetime
-   **Properties**: Defaulted on create, Filter, Sort
-   **Description**: The Last Modified Date of this Document Extraction Definition Processing Folder.

### LastProcessedTime

-   **Type**: Datetime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The Last Processed Time of this Document Extraction Definition Processing Folder.

### ManageableState

-   **Type**: Picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Possible values**:

    -   `beta`—Managed-Beta
    -   `deleted`—Managed-Proposed-Deleted
    -   `deprecated`—Managed-Proposed-Deprecated
    -   `deprecatedEditable`—SecondGen-Installed-Deprecated
    -   `installed`—Managed-Installed
    -   `installedEditable`—SecondGen-Installed-Editable
    -   `released`—Managed-Released
    -   `unmanaged`—Unmanaged

### SystemModstamp

-   **Type**: Datetime
-   **Properties**: Defaulted on create, Filter, Sort
-   **Description**: The System Modstamp of this Document Extraction Definition Processing Folder.

## Usage

Use this object to query and manage Document Extraction Definition Processing Folders in your org. Client applications can create, update, delete, or query records associated with Document Extraction Definition Processing Folder via the API.

