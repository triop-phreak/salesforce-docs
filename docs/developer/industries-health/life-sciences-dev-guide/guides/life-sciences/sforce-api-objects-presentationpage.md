---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5149e823ec5f552bd77d0fba358537f2f545351821b63ff3382ee073919ce601
title: PresentationPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-presentationpage.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-presentationpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 740e28117126b97fe7c24aa6fd8d54863421294427173d9ae58201634e565543
products:
  - Life Sciences
---

# PresentationPage

Represents a collection of pages that can be used within a presentation. Each page can contain multiple slides. Pages can be reused across different presentations. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActivationDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the presentation page is activated and available for use.

### ContentDocumentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The content document that is the PDF or ZIP file containing the content for the presentation page.

  This field is a relationship field.

- **Relationship Name**: ContentDocument
- **Refers To**: ContentDocument

### DeactivationDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the presentation page is deactivated and no longer available for use.

### EmailTemplateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A lookup field that links the presentation page to a specific email template. This email template can be used for sending studies, statistics, or other relevant content associated with the current presentation page via email.

  This field is a relationship field.

- **Relationship Name**: EmailTemplate
- **Refers To**: LifeSciEmailTemplate

### IsAdditionalContent

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the page is an asset. Assets are PDF files which can be added to ZIP presentations and referenced by link from any presentation slide.
- **Default value**: `false`

### IsMandatory

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether a specific page in the presentation must be shown.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

  If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the presentation page.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who owns this presentation page.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### PageNumber

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The page number of this page in the presentation PDF file. There's no page number for presentations with ZIP file type.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The ID of the record in the external source system for data integrations.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the external source system from which the record was imported.

### SpeakerNote

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The approved speaker notes, talking points, context, and presenter guidance associated with the presentation page.

  Available in API version 69.0 and later.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Required. Indicates whether the page is active, meaning it can be included and used in a presentation.
- **Possible values**:

  - `Active`
  - `Inactive`

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Required. Specifies whether the content is in PDF, VIDEO, or ZIP format.
- **Possible values**:

  - `PDF`
  - `VIDEO`
  - `ZIP`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PresentationPageFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [PresentationPageHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [PresentationPageShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
