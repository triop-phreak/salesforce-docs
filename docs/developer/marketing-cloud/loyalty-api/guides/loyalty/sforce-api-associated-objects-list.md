---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 992f47e275e36d1419135aed298ecc6070e30b9d40a10feb3afa804ad39847d1
title: Loyalty Management Associated Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-associated-objects-list.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fe041845130d60be455d468d390b5563796a5813f61a430a09572f5f94ae207
products:
  - Loyalty Management
---

# Loyalty Management Associated Objects

This section provides a list of objects associated to standard objects and their standard fields.

- **[StandardObjectNameChangeEvent](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-change-event.md)**


    A ChangeEvent object is available for each object that supports Change Data Capture. You can subscribe to a stream of change events using Change Data Capture to receive data tied to record changes in Salesforce. Changes include record creation, updates to an existing record, deletion of a record, and undeletion of a record. A change event isn’t a Salesforce object—it doesn’t support CRUD operations or queries. It’s included in the object reference so you can discover which Salesforce objects support change events.

- **[StandardObjectNameFeed](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/standard-objects/sforce-api-associated-objects-feed.md)**


    *StandardObjectName*Feed is the model for all feed objects associated with standard objects. These objects represent the posts and feed-tracked changes of a standard object.

- **[StandardObjectNameHistory](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/standard-objects/sforce-api-associated-objects-history.md)**


    *StandardObjectName*History is the model for all history objects associated with standard objects. These objects represent the history of changes to the values in the fields of a standard object.

- **[StandardObjectName OwnerSharingRule](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/standard-objects/sforce-api-associated-objects-ownersharingrule.md)**


    *StandardObjectName*OwnerSharingRule is the model for all owner sharing rule objects associated with standard objects. These objects represent a rule for sharing a standard object with users other than the owner.

- **[StandardObjectNameShare](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/standard-objects/sforce-api-associated-objects-share.md)**


    *StandardObjectName*Share is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.

- **[Event](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/standard-objects/sforce-api-objects-event.md)**


    Represents an event in the calendar. In the user interface, event and task records are collectively referred to as activities.

- **[Task](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/standard-objects/sforce-api-objects-task.md)**


    Represents a business activity such as making a phone call or other to-do items. In the user interface, Task and Event records are collectively referred to as activities.
