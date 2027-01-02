---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bc3a9a772bee79fe3797844741911e09409b8f6ecd0a452651bd473802e2651
title: Associated Objects for Retail Execution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cg-retail-associated-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-retail-associated-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae8686bbdb98cfef213f177ce336af93dac49d69dadd16a2cb06d8a91c23ed12
products:
  - Consumer Goods
---

# Associated Objects for Retail Execution

This section provides a list of objects associated to Retail Execution standard objects with their standard fields.

Some fields may not be listed for some objects. To see the system fields for each object, see [System Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/system_fields.htm) in the *Object Reference for Salesforce and Lightning Platform*.

To verify the complete list of fields for an object, use a describe call from the API or inspect with an appropriate tool. For example, inspect the WSDL or use a schema viewer.

-   **[StandardObjectNameChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md)**  


    A ChangeEvent object is available for each object that supports Change Data Capture. You can subscribe to a stream of change events using Change Data Capture to receive data tied to record changes in Salesforce. Changes include record creation, updates to an existing record, deletion of a record, and undeletion of a record. A change event isn’t a Salesforce object—it doesn’t support CRUD operations or queries. It’s included in the object reference so you can discover which Salesforce objects support change events.

-   **[StandardObjectNameFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**  


    *StandardObjectName*Feed is the model for all feed objects associated with standard objects. These objects represent the posts and feed-tracked changes of a standard object.

-   **[StandardObjectNameHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**  


    *StandardObjectName*History is the model for all history objects associated with standard objects. These objects represent the history of changes to the values in the fields of a standard object.

-   **[StandardObjectNameOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**  


    *StandardObjectName*OwnerSharingRule is the model for all owner sharing rule objects associated with standard objects. These objects represent a rule for sharing a standard object with users other than the owner.

-   **[StandardObjectNameShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**  


    *StandardObjectName*Share is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.


