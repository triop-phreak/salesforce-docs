---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0da586e30c8b09bac1aae67bc8baf12409cec95bd4ce6825bb1e584123c4e5fc
title: Types of Object Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_types_of_object_relationships_29629.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_types_of_object_relationships_29629.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a73fa586d3c296195a10d221e0a2320cc44160929d1287169b52b49d05faae13
description: You can include almost any Salesforce object types in a Relationship Graph as long as they are related. Choosing which object types to include and which fields to use to match them before you start building your Relationship graph is a best practice.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Types of Object Relationships

You can include almost any Salesforce object types in a Relationship Graph as long as they are related. Choosing which object types to include and which fields to use to match them before you start building your Relationship graph is a best practice.

To review how object relationships are defined in Salesforce, see [Object Relationships Overview](https://help.salesforce.com/s/articleView?id=sf.overview_of_custom_object_relationships.htm&language=en_US) in the Salesforce help.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Vlocity doesn't limit which object types you can include in a Relationship Graph. However, because so many object type combinations are possible, not all combinations have been tested.

The first thing you must determine about any pair of related object types is whether they have a one-to-many or a many-to-many relationship.

**One-to-Many Relationships**

One-to-many relationships are defined by Id references. For example, Account and Contact object types have a one-to-many relationship by default. An Account object can have multiple Contacts associated with it. Each Contact object has an AccountId field that references the Id of one Account object.

Some graph types, such as hierarchy graphs, support only one-to-many relationships.

**Many-to-Many Relationships**

Relationships between Contacts are often many-to-many. These include friendships, coworker relationships, family relationships, and so on. Matching field values isn't sufficient to match objects, because field values aren't guaranteed to be unique for each relationship. Therefore each relationship must be defined individually, in the record of a _relationship object_.

You have a choice of relationship objects for each type of relationship:

- If you have preexisting Party Model objects or you would like to define relationships between Contact, Account, and Household objects without creating custom objects, you can use the Party Model objects (Party Relationship and Party Relationship Type) that Vlocity provides.
- If you don't want to be limited to relationships between Contact, Account, and Household objects, you can create customer-specific Custom Junction objects, which can define many-to-many relationships between almost any related Salesforce objects.