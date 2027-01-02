---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7da4bf82c3603ff2bee53530fcdbfee2091b37f411ae611fc4929cf0fab56f29
title: Associated Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/real-time-offer-management-associated-objects.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/real-time-offer-management-associated-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc6a357ab388e6e16816b5eb9bf0106851beb65b93493e5a1ad876c761e5a4b5
products:
  - Marketing
---

# Associated Objects

This section provides a list of objects associated with Real-Time Offer Management standard objects, along with their standard fields.

Some fields may not be listed for some objects. To see the system fields for each object, see [System Fields](https://developer.salesforce.com/docs/atlas.en-us.256.0.object_reference.meta/object_reference/system_fields.htm).

To verify the complete list of fields for an object, use a describe call from the API or inspect with an appropriate tool. For example, inspect the WSDL or use a schema viewer.

-   **[StandardObjectNameChangeEvent](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/associated-objects/sforce-api-associated-objects-change-event.md)**  


    A ChangeEvent object is available for each object that supports Change Data Capture. You can subscribe to a stream of change events using Change Data Capture to receive data tied to record changes in Salesforce. Changes include record creation, updates to an existing record, deletion of a record, and undeletion of a record. A change event isn’t a Salesforce object—it doesn’t support CRUD operations or queries. It’s included in the object reference so you can discover which Salesforce objects support change events.

-   **[StandardObjectNameFeed](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/associated-objects/sforce-api-associated-objects-feed.md)**  


    *StandardObjectName*Feed is the model for all feed objects associated with standard objects. These objects represent the posts and feed-tracked changes of a standard object.

-   **[StandardObjectNameHistory](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/associated-objects/sforce-api-associated-objects-history.md)**  


    *StandardObjectName*History is the model for all history objects associated with standard objects. These objects represent the history of changes to the values in the fields of a standard object.

-   **[StandardObjectNameOwnerSharingRule](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/associated-objects/sforce-api-associated-objects-ownersharingrule.md)**  


    *StandardObjectName*OwnerSharingRule is the model for all owner sharing rule objects associated with standard objects. These objects represent a rule for sharing a standard object with users other than the owner.

-   **[StandardObjectNameShare](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/associated-objects/sforce-api-associated-objects-share.md)**  


    *StandardObjectName*Share is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.


