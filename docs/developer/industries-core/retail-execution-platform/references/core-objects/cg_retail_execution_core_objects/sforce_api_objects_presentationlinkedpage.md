---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d532292830e7e2360a463ce9190dfda13b26412cdb909a93debf3250c879d25
title: PresentationLinkedPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_presentationlinkedpage.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_presentationlinkedpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: add2b76a21d32715e492915918a12714479f2cc7e596dd5d8588e8a569e87cff
products:
  - Consumer Goods
---
# PresentationLinkedPage

Represents the connection between a presentation and its associated presentation pages.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DisplayOrder

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Indicates the order of the related presentation page within the overall presentation.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate is not null, the user accessed this record or list view indirectly.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Name of the presentation linked page.

### OriginalPrstLinkedPageId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The source presentation linked page from which this presentation linked page is copied. This field is a relationship field.

**Relationship Name:** OriginalPrstLinkedPage

**Relationship Type:** Lookup

**Refers To:** PresentationLinkedPage

### PresentationId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** Required. Indicates the reference to the presentation. This field is a relationship field.

**Relationship Name:** Presentation

**Relationship Type:** Master-Detail

**Refers To:** Presentation

### PresentationPageId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. Indicates the reference to the presentation page, linking the specific page within the presentation. This field is a relationship field.

**Relationship Name:** PresentationPage

**Relationship Type:** Lookup

**Refers To:** PresentationPage

### SourceSystemIdentifier

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The ID of the record in the external source system for data integrations.

### SourceSystemName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The name of the external source system from which the record was imported.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[PresentationLinkedPageHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
