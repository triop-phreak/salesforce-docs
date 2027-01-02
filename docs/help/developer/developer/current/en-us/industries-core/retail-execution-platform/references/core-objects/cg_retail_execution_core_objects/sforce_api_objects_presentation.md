---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcdc3134a711650eef8486ef113e341db5e4d4f4a9086351e7c38b1a407f76b9
title: Presentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_presentation.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_presentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34fe5df4796ef1c6f95114f1c33513aa11af5c1f812bf7d8e8239a46eac374e3
products:
  - Consumer Goods
---
# Presentation

Represents a collection of presentations, each with various attributes such as activation dates, the ability to be sent by email, associated tags, and gestures.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActivationDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date from which active presentations become available to sales representatives. If the field is empty, the start date limit is not applied to the presentation.

### AdditionalInformation

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Additional comments on the presentation.

### CanSendByEmail

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Defines whether the presentation can be sent via email. The default value is false .

### Category

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the business category of the presentation.

Possible values are:

-   `Sales`

### DeactivationDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The end date limit during which active presentations are available to sales representatives. If the field is empty, the end date limit isn't applied to the presentation.

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The description of the presentation.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Internal Org Unit this field belongs to.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsCustom

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Identifies whether the presentation was created by a user. The default value is false .

### IsDoubleTapZoomEnabled

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates if the double-tap zoom feature is activated for the presentation. Available only for html presentations. The default value is false .

### IsPdfIncluded

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the presentation includes a PDF file

### IsPinchZoomEnabled

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Enables or disables the pinch-to-zoom functionality in the presentation. The default value is false .

### IsPresentationLocked

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates if the presentation has been locked by an admin, meaning it can no longer be edited. The default value is false .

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

**Description:** Required. Name of the presentation.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the owner or creator of this object. This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PlayerGestureSectionSide

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The gesture with which sales representatives open the Presentation Player menu. Possible values are: SwipeDown SwipeUp TapBottom TapTop

Possible values are:

-   `SwipeDown`
-   `SwipeUp`
-   `TapBottom`
-   `TapTop`

### PresentationScope

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The scope of the presentation. Dependent presentations are referenced by Presentation Page Dependency or Product Guidance Dependency records

Possible values are:

-   `Standard`
-   `SubPresentation`

### PublicDisclaimerContentName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The name of the public content that will be accessible during remote interactions and tied to the presentation. This content is typically linked to important public documents, such as product information or legal disclaimers, which the healthcare professional can view through their browser.

### PublicDisclaimerContentUrl

**Type:** url

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The URL pointing to the public disclaimer.

### ReactionSectionSide

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Determines the location of the sequence rating zone in the presentation player. Possible values are: Left Right

Possible values are:

-   `Left`
-   `Right`

### SourceSystemIdentifier

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** An external ID from the source system for data integrations.

### SourceSystemName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The name of the source system for data integrations.

### Status

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Required. Possible values are: Active Deleted Inactive

Possible values are:

-   `Active`
-   `Deleted`
-   `Inactive`

### Type

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The presentation file type. Possible values are: PDF ZIP

Possible values are:

-   `PDF`
-   `ZIP`

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the business process of the record.

Possible values are:

-   `Retail`

### Version

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A text field to store the presentation’s version.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[PresentationHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[PresentationOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[PresentationShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
