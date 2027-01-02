---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 970aca9beda5d3c5962e44027530c0b904f75dac8efc392ae4a671e673b55fe4
title: PresentationPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_presentationpage.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_presentationpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9f1c511c81038a69d8413e5381de2bcd348a01d41eae543cf24d920df925428
products:
  - Consumer Goods
---
# PresentationPage

Represents a collection of pages that can be used within a presentation. Each page can contain multiple slides. Pages can be reused across different presentations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActivationDate

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date and time when the presentation page is activated and available for use.

### AdditionalInformation

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Additional comments on the presentation page.

### Category

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the business category of the presentation page.

Possible values are:

-   `Sales`

### ContentDocumentId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The content document that is the PDF or ZIP file containing the content for the presentation page. This field is a relationship field.

**Relationship Name:** ContentDocument

**Relationship Type:** Lookup

**Refers To:** ContentDocument

### DeactivationDate

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date and time when the presentation page is deactivated and no longer available for use.

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The description of the presentation page.

### EmailTemplateId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A lookup field that links the presentation page to a specific email template. This email template can be used for sending studies, statistics, or other relevant content associated with the current presentation page via email. This field is a relationship field.

**Relationship Name:** EmailTemplate

**Relationship Type:** Lookup

**Refers To:** LifeSciEmailTemplate

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Internal Org Unit this field belongs to.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsAdditionalContent

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the page is an asset. Assets are PDF files which can be added to ZIP presentations and referenced by link from any presentation slide. The default value is false .

### IsMandatory

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether a specific page in the presentation must be shown. The default value is false .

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

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the presentation page.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The ID of the user who owns this presentation page. This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PageNumber

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The page number of this page in the presentation PDF file. There's no page number for presentations with ZIP file type.

### PrstContentDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Represents the details of the related presentation content definition record.

This is a relationship field.

**Relationship Name:** PrstContentDefinition

**Relationship Type:** Lookup

**Refers To:** PrstContentDefinition

### SourceSystemIdentifier

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The ID of the record in the external source system for data integrations.

### SourceSystemName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The name of the external source system from which the record was imported.

### Status

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Required. Indicates whether the page is active, meaning it can be included and used in a presentation. Possible values are: Active Inactive

Possible values are:

-   `Active`
-   `Inactive`

### Type

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Required. Specifies the format of the content.

Possible values are:

-   `PDF`
-   `ZIP`
-   `VIDEO`

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the business process of the record.

Possible values are:

-   `Retail`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[PresentationPageHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[PresentationPageOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[PresentationPageShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
