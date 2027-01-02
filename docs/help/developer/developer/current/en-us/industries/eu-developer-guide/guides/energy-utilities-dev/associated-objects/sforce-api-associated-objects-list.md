---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7122d090443c73de684c8571c7428e42444270928679bf4868ad726d8a4e7e1a
title: Energy and Utilities Associated Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/associated-objects/sforce-api-associated-objects-list.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-associated-objects-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b0db363bde9a11a5d45a82eb2c6df1c0ad7fb9798afd2c5fa790c4bab4a8a3e
products:
  - Energy and Utilities
---

# Energy and Utilities Associated Objects

This section provides a list of objects associated to standard objects with their standard fields.

Some fields may not be listed for some objects. To see the system fields for each object, see [System Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/system_fields.htm) in the _Object Reference for Salesforce and Lightning Platform_.

To verify the complete list of fields for an object, use a describe call from the API or inspect with an appropriate tool. For example, inspect the WSDL or use a schema viewer.

The following list links to reference information for these associated objects in the _Object Reference for Salesforce and Lightning Platform_.

- [StandardObjectNameChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  A ChangeEvent object is available for each object that supports Change Data Capture. You can subscribe to a stream of change events using Change Data Capture to receive data tied to record changes in Salesforce. Changes include record creation, updates to an existing record, deletion of a record, and undeletion of a record. A change event isn’t a Salesforce object—it doesn’t support CRUD operations or queries. It’s included in the object reference so you can discover which Salesforce objects support change events.

- [StandardObjectNameFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  `StandardObjectName`Feed is the model for all feed objects associated with standard objects. These objects represent the posts and feed-tracked changes of a standard object.

- [StandardObjectNameHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  `StandardObjectName`History is the model for all history objects associated with standard objects. These objects represent the history of changes to the values in the fields of a standard object.

- [StandardObjectNameOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

  `StandardObjectName`OwnerSharingRule is the model for all owner sharing rule objects associated with standard objects. These objects represent a rule for sharing a standard object with users other than the owner.

- [StandardObjectNameShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  `StandardObjectName`Share is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.
