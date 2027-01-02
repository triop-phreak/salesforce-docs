---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21685623fa22531bea5fd54b9050b01c04dce44ad5b862cd8b34de61cfa0718e
title: SignatureTaskLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-signaturetasklineitem.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-signaturetasklineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6745278cc67336c5133d98009fa537112b1b952a15f209d7ccff1cad0fbb3e62
products:
  - Consumer Goods
---

# SignatureTaskLineItem

Represents a junction between a signature task and a digital signature captured in a visit. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`      

## Fields

### DigitalSignatureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the digital signature collected in a visit.
-   **Relationship Name**: DigitalSignature
-   **Refers To**: DigitalSignature

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the signature task line item.

### ParentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Assessment task or signature task associated with this line item.
-   **Relationship Name**: Parent
-   **Refers To**: AssessmentTask, SignatureTask

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[SignatureTaskLineItemChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[SignatureTaskLineItemFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[SignatureTaskLineItemHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[SignatureTaskLineItemOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[SignatureTaskLineItemShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

