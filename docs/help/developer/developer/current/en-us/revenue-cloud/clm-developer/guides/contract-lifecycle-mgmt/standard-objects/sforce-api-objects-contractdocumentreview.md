---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a9eb00431da12a1f7d33bca486fbd0adeaab9fbdad1d3b300d49c2299453f04
title: ContractDocumentReview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/standard-objects/sforce-api-objects-contractdocumentreview.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-contractdocumentreview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0145d43b52660d77e9779f1231698eb211732cc71d2f289b2498b39b28a3fbf
products:
  - Salesforce Contracts
---

# ContractDocumentReview

Represents the final state of the review process, including details such as the reference object type and review status. This object captures details only after the review request is complete and doesn’t reflect the live state of an ongoing review. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

ContractDocumentReview is available if your org has the DocGen platform license and related addon and user licenses.

## Fields

### AccessLevel

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the reviewer’s access to the document.

Possible values are `View` and `Edit`.

### ContractDocumentVersionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The contract document version associated with the external document.

This field is a relationship field.

**Relationship Name:** ContractDocumentVersion

**Relationship Type:** Lookup

**Refers To:** ContractDocumentVersion

### ExternalReviewerEmail

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The email ID for the document reviewer.

### ExternalReviewerIdentifier

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** The alphanumeric external identifier for the reviewer.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Name of contract document.

### ReviewType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the type of review and the visibility of the document to the reviewers.

Possible values are `Internal`, `PrivateExternal`, and `NonPrivateExternal`.

### Status

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The status of document review. The default value is `NotStarted`.

Possible values are `Completed`—Complete, `InProgress`—In Progress, or `NotStarted`—Not Started

### UnresolvedCommentCount

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The number of unresolved comments in the document.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ContractDocumentReviewChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm):** Change events are available for the object.

**[ContractDocumentReviewFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm):** Feed tracking is available for the object.

**[ContractDocumentReviewHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.

**[ContractDocumentReviewOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm):** Sharing rules are available for the object.

**[ContractDocumentReviewShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm):** Sharing is available for the object.

