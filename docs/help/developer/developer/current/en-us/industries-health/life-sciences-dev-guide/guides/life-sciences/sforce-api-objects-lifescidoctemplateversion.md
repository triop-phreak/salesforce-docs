---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fb51a9d17dfe2c27dc041a10b159daad19b7fe69590a05bf0965ef80e3da441
title: LifeSciDocTemplateVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescidoctemplateversion.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescidoctemplateversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1afdf1c2afffd3801809c9e247e8bd23b503fe14a8493630bc802421fcf6c1dc
products:
  - Life Sciences
---

# LifeSciDocTemplateVersion

Stores version-specific template information.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### FileIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. Key of the file that's stored in Amazon s3.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Determines whether a template version is active.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view.

    If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.


### LifeScienceDocumentTemplateId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. The Life Science document template for which this version record is created. This field is a relationship field.
-   **Relationship Name**: LifeScienceDocumentTemplate
-   **Relationship Type**: Master-detail
-   **Refers To**: LifeScienceDocumentTemplate (the master object)

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the Life Science document template version.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An external ID from the source system for data integrations.

### SourceSystemName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the source system for data integrations.

### VersionNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. Indicates which order template versions were loaded.

