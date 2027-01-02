---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fa21237f339930783e2442fe00c535332804f6a553a687cee5a757065821ecb
title: SignatureTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-signaturetask.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-signaturetask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12fd9f72971a14649030439b53a91ada856127f3cdc1841d8bd2199ba816068a
products:
  - Consumer Goods
---

# SignatureTask

Represents the signature-related information that a visitor captures as part of a visit. This object is available in API version 50.0 and later.



## Supported Calls

   

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`      

   

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Description of the signature task.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the signature task.

### ParentTaskId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Assessment Task associated with the signature task.
-   **Relationship Name**: ParentTask
-   **Relationship Type**: Master-detail
-   **Refers To**: AssessmentTask

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[SignatureTaskChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**: Change events are available for the object.
-   **[SignatureTaskFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[SignatureTaskHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[SignatureTaskOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[SignatureTaskShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

