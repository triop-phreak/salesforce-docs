---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41ebab939a61024a1459543383c491abe8c97f4a8a8a3c4d719f3ab9c90226ee
title: Associated Objects (Feed, History, OwnerSharingRule, Share, and ChangeEvent Objects)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/associated-objects/sforce-api-associated-objects-list.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52cc88b78bd6a393c8ea4b4ebb1f1873e9c9cea48ebc0332b582d7e1b262e9b7
products:
  - Salesforce Platform
---

# Associated Objects (Feed, History, OwnerSharingRule, Share, and ChangeEvent Objects)

This section provides a list of objects associated to standard objects and their standard fields.

Some fields may not be listed for some objects. To see the system fields for each object, see [System Fields](https://developer.salesforce.com/docs/platform/object-reference/guide/system-fields.html).

To verify the complete list of fields for an object, use a describe call from the API or inspect with an appropriate tool. For example, inspect the WSDL or use a schema viewer.

- **[StandardObjectNameFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)**


    *StandardObjectName*Feed is the model for all feed objects associated with standard objects. These objects represent the posts and feed-tracked changes of a standard object.

- **[StandardObjectNameHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)**


    *StandardObjectName*History is the model for all history objects associated with standard objects. These objects represent the history of changes to the values in the fields of a standard object.

- **[StandardObjectNameOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)**


    *StandardObjectName*OwnerSharingRule is the model for all owner sharing rule objects associated with standard objects. These objects represent a rule for sharing a standard object with users other than the owner.

- **[StandardObjectNameShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)**


    *StandardObjectName*Share is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.

- **[StandardObjectNameChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)**


    A ChangeEvent object is available for each object that supports Change Data Capture. You can subscribe to a stream of change events using Change Data Capture to receive data tied to record changes in Salesforce. Changes include record creation, updates to an existing record, deletion of a record, and undeletion of a record. A change event isn’t a Salesforce object—it doesn’t support CRUD operations or queries. It’s included in the object reference so you can discover which Salesforce objects support change events.
