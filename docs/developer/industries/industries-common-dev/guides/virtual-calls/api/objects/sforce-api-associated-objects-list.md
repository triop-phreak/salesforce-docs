---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe9db79b09a516209f5ca956148adb972b66d804f1bbc937f2ac3f8f6c0552f9
title: Associated Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/virtual-calls/api/objects/sforce-api-associated-objects-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-associated-objects-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36e153def0342beaed37a1f5fcb063f856ae2de4fe9ea89075aada051fb308fd
products:
  - Industry Solutions
---

# Associated Objects

This section provides a list of objects associated to Industries standard objects and their standard fields.

Some fields may not be listed for some objects. To see the system fields for each object, see [System Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/system_fields.htm) in the _Object Reference for Salesforce and Lightning Platform_.

To verify the complete list of fields for an object, use a describe call from the API or inspect with an appropriate tool. For example, inspect the WSDL or use a schema viewer.

- **[*StandardObjectName*ChangeEvent](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-associated-objects-change-event.md)**

  A ChangeEvent object is available for each object that supports Change Data Capture. You can subscribe to a stream of change events using Change Data Capture to receive data tied to record changes in Salesforce. Changes include record creation, updates to an existing record, deletion of a record, and undeletion of a record. A change event isn’t a Salesforce object—it doesn’t support CRUD operations or queries. It’s included in the object reference so you can discover which Salesforce objects support change events.

- **[*StandardObjectName*Feed](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-associated-objects-feed.md)**

  *StandardObjectName*Feed is the model for all feed objects associated with standard objects. These objects represent the posts and feed-tracked changes of a standard object.

- **[*StandardObjectName*History](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-associated-objects-history.md)**

  *StandardObjectName*History is the model for all history objects associated with standard objects. These objects represent the history of changes to the values in the fields of a standard object.

- **[*StandardObjectName*OwnerSharingRule](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-associated-objects-ownersharingrule.md)**

  *StandardObjectName*OwnerSharingRule is the model for all owner sharing rule objects associated with standard objects. These objects represent a rule for sharing a standard object with users other than the owner.

- **[*StandardObjectName*Share](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-associated-objects-share.md)**

  *StandardObjectName*Share is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.
