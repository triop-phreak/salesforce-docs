---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b996ee6f1a108f3aee4d4342c4bb2ac9b757059ce0cbcf93bdcb62c0e3cc0d0
title: NonProfit Cloud Associated Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/associated-objects/npc-associated-objects-list.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-associated-objects-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 869c9c38485a0399a20ad84d6807481cce9debd8ddfaa0f72d611e3589d89dd0
products:
  - Nonprofit
---

# NonProfit Cloud Associated Objects

This section provides a list of objects associated to Nonprofit Cloud standard objects with their standard fields.

Some fields may not be listed for some objects. To see the system fields for each object, see [System Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/system_fields.htm) in the _Object Reference for Salesforce and Lightning Platform_.

To verify the complete list of fields for an object, use a describe call from the API or inspect with an appropriate tool. For example, inspect the WSDL or use a schema viewer.

- **[StandardObjectNameShare](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-associated-objects-share.md)**

  *StandardObjectName*Share is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.

- **[StandardObjectNameOwnerSharingRule](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-associated-objects-ownersharingrule.md)**

  *StandardObjectName*OwnerSharingRule is the model for all owner sharing rule objects associated with standard objects. These objects represent a rule for sharing a standard object with users other than the owner.

- **[StandardObjectNameHistory](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-associated-objects-history.md)**

  *StandardObjectName*History is the model for all history objects associated with standard objects. These objects represent the history of changes to the values in the fields of a standard object.

- **[StandardObjectNameChangeEvent](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-associated-objects-change-event.md)**

  A ChangeEvent object is available for each object that supports Change Data Capture. You can subscribe to a stream of change events using Change Data Capture to receive data tied to record changes in Salesforce. Changes include record creation, updates to an existing record, deletion of a record, and undeletion of a record. A change event isn’t a Salesforce object—it doesn’t support CRUD operations or queries. It’s included in the object reference so you can discover which Salesforce objects support change events.

- **[StandardObjectNameFeed](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-associated-objects-feed.md)**

  *StandardObjectName*Feed is the model for all feed objects associated with standard objects. These objects represent the posts and feed-tracked changes of a standard object.
