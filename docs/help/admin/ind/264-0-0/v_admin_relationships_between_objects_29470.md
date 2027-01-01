---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7f413a7914f6a6f9a0149edaf295ae9ad97c8c5ef2ca3d0bdffba2eb2fd097e
title: Relationships Between Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_relationships_between_objects_29470.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_relationships_between_objects_29470.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de49b29bdd49b0534ef293407c19c4b1ad2aa2d70358c5f0d650f4feb2d2bca3
description: You can build a Relationship Graph to visualize important connections between people, organizations, and other Salesforce objects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Relationships Between Objects

You can build a Relationship Graph to visualize important connections between people, organizations, and other Salesforce objects.

Vlocity provides two types of Relationship Graphs:

- An _any-object_ Relationship Graph can include Party Model objects and most other sObjects. You can create custom objects to model relationships between objects that aren't part of the Party Model. These graphs are supported in Summer '19 and later releases.
- A _party-bound_ Relationship Graph is an older type that can only include Vlocity Party Model objects: Contacts, Accounts, and Households for nodes and Party Relationships for the relationships between them. These graphs are the only option in Summer '19 and previous releases.

- **[Any-Object Relationship Graphs](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_any_object_relationship_graphs_29494.htm&release=264.0.0&type=5)**  
    A _Relationship Graph_ is a dynamically generated visual representation of relationships between people, organizations, and any other Salesforce objects related to them. It includes _nodes_, which are shapes that represent Contacts, Accounts, and other sObjects, and _edges_, which are lines or flows that represent the relationships between them.
- **[Party-Bound Relationship Graphs](https://help.salesforce.com/s/articleView?id=ind.v_admin_party_bound_relationship_graphs_32055.htm&release=264.0.0&type=5)**  
    It's important to understand your clients' key relationships. Using the Vlocity party model, you can build a relationship graph to visualize important connections between any person, organization, or household. You can make connections between customers, partners, and prospects to identify key people and new business.
- **[Households](https://help.salesforce.com/s/articleView?id=ind.v_admin_households_32715.htm&release=264.0.0&type=5)**  
    Vlocity helps you keep track of clients' relationships using households. Households associate family members with one another and enable you to see the connections on a relationship graph.
- **[Premises](https://help.salesforce.com/s/articleView?id=ind.v_admin_premises_32879.htm&release=264.0.0&type=5)**  
    Vlocity CMT enables you to track premises and assets at a premises. A premises is a physical location and its associated assets. You can capture prospect interest by premises. You can also execute premises-based campaigns.