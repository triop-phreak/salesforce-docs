---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4505f828825c809b9bdc458b29879bf36d8b098da0a69777ff8d58929768bb9a
title: ContractDocVerContentDoc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/standard-objects/sforce-api-objects-contractdocvercontentdoc.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-contractdocvercontentdoc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa755ce43cd7c78bc7d63fa1812102bba23631058d3fc011dae0825a97c12eb3
products:
  - Salesforce Contracts
---

# ContractDocVerContentDoc

Associates a contract document version with a content document. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### ContentDocumentId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** ID of the content document associated with the contract document version content document.

This is a relationship field.

**Relationship Name:** ContentDocument

**Relationship Type:** Lookup

**Refers To:** ContentDocument

### ContentVersion

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Identifies the content version.

### ContractDocumentVersionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the contract document version.

This is a relationship field.

**Relationship Name:** ContractDocumentVersion

**Relationship Type:** Lookup

**Refers To:** ContractDocumentVersion

### DocumentSourceType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Source where the generated document originated.

Possible values are `Content` or `External`

The default value is 'Content'.

### DocumentType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the document type of the contract.

Possible values are:

-   `AttachedDocument`—Attached Document
-   `ComparisonDocument`—Comparison Document
-   `ContractDocument`—Contract Document
-   `ExternalReviewDocument`—External Review Document
-   `SignedDocument`—Signed Document

### IsGeneratedDocCheckedIn

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the generated document is checked in.

The default value is 'false'.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Lists the contract document name.

### RelatedCntrDocVerContentDocId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the contract document version content document that links PDF and Word documents.

This is a relationship field.

**Relationship Name:** RelatedCntrDocVerContentDoc

**Relationship Type:** Lookup

**Refers To:** ContractDocVerContentDoc

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ContractDocVerContentDocChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm):** Change events are available for the object.

**[ContractDocVerContentDocFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm):** Feed tracking is available for the object.

**[ContractDocVerContentDocHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.

**[ContractDocVerContentDocOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm):** Sharing rules are available for the object.

**[ContractDocVerContentDocShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm):** Sharing is available for the object.

