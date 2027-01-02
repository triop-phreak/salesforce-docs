---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6484bb30323bd59d1fb1ff8b4c969a40ae87e6a31366f8be752b906eac8c5cd
title: Revenue Management Associated Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/associated-objects/sforce-api-associated-objects-list.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-associated-objects-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a81326741b8373fca4e30b95e080b82b4adace556b5b2c650c52d59c2db56d27
products:
  - Revenue Cloud
---

# Revenue Management Associated Objects

This section provides a list of objects associated to standard objects of Revenue Management with their standard fields.

Some fields may not be listed for some objects. To see the system fields for each object, see [System Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/system_fields.htm) in the *Object Reference for Salesforce and Lightning Platform*.

To verify the complete list of fields for an object, use a describe call from the API or inspect with an appropriate tool. For example, inspect the WSDL or use a schema viewer.

-   **[StandardObjectNameChangeEvent](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-associated-objects-change-event.md)**  


    A ChangeEvent object is available for each object that supports Change Data Capture. You can subscribe to a stream of change events using Change Data Capture to receive data tied to record changes in Salesforce. Changes include record creation, updates to an existing record, deletion of a record, and undeletion of a record. A change event isn’t a Salesforce object—it doesn’t support CRUD operations or queries. It’s included in the object reference so you can discover which Salesforce objects support change events.

-   **[StandardObjectNameFeed](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-associated-objects-feed.md)**  


    _StandardObjectName_ Feed is the model for all feed objects associated with standard objects. These objects represent the posts and feed-tracked changes of a standard object.

-   **[StandardObjectNameHistory](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-associated-objects-history.md)**  


    _StandardObjectName_ History is the model for all history objects associated with standard objects. These objects represent the history of changes to the values in the fields of a standard object.

-   **[StandardObjectNameOwnerSharingRule](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-associated-objects-ownersharingrule.md)**  


    _StandardObjectName_ OwnerSharingRule is the model for all owner sharing rule objects associated with standard objects. These objects represent a rule for sharing a standard object with users other than the owner.

-   **[StandardObjectNameShare](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-associated-objects-share.md)**  


    _StandardObjectName_ Share is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.

-   **[Event](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-event.md)**  


    Represents an event in the calendar. In the user interface, event and task records are collectively referred to as activities.

-   **[Task](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-task.md)**  


    Represents a business activity such as making a phone call or other to-do items. In the user interface, Task and Event records are collectively referred to as activities.


