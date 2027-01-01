---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70413f5704cad5616305a52ca947eb2134b3a31d272c6e75c67ebaa4ea0ee36b
title: Any-Object Relationship Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_any_object_relationship_graphs_29494.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_any_object_relationship_graphs_29494.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc75cd5998c65e480c189290d823cbc4dc0a471dc4fca735df76db270fe20e8a
description: A Relationship Graph is a dynamically generated visual representation of relationships between people, organizations, and any other Salesforce objects related to them. It includes nodes, which are shapes that represent Contacts, Accounts, and other sObjects, and edges, which are lines or flows that represent the relationships between them.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Any-Object Relationship Graphs

A _Relationship Graph_ is a dynamically generated visual representation of relationships between people, organizations, and any other Salesforce objects related to them. It includes _nodes_, which are shapes that represent Contacts, Accounts, and other sObjects, and _edges_, which are lines or flows that represent the relationships between them.

The _root object_ (or context) is the object to which all other objects in a graph are directly or indirectly related. It is the starting point of graph generation. The _depth_ (or degrees) of a graph is the number of relationship levels from the root object.

The following figure shows a radial relationship graph:

**Relationship Graph Example**

![This radial relationship graph includes Contacts and Accounts and has a depth of 3. The root object is a Contact named Nancy Gomes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/radialgraph.png)

Note that the personal relationships in the figure are shown in a different color. In radial graphs, you can assign different colors and line styles to relationships based on the strength of those relationships.

You can display additional information about nodes and edges when you click them. The following figures show node and edge clicks.

**Node Click**

![Clicking Big Tech displays additional information about the Account.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/radialgraphnodeclick.png)

**Edge Click**

![Clicking the edge between Nancy and Big Tech displays information about the relationship.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/radialgraphrelclick.png)

A _party-bound_ Relationship Graph is an older type that can only include Vlocity Party model​Salesforce Industries Communications, Media, and Energy Party Model objects: Contacts, Accounts, and Households for nodes and Party Relationships for the relationships between them. These graphs are supported in previous releases. For more information, see Party-Bound Relationship Graphs.

An _any-object_ Relationship Graph can include Party Model objects and most other sObjects. The topics in this section describe how to create and edit any-object Relationship Graphs. Creating them involves creating sObjects and assigning proper field values. Editing them involves using graphical tools.

In addition to radial graphs, other graph types are available. The following figure shows a Sankey diagram:

**Sankey Diagram**

![This Sankey diagram shows relationships between energy providers, grids, and cities, including the amount of power delivered and consumed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/sankey.png)

The following figure shows a hierarchy graph:

**Hierarchy Graph**

![This hierarchy graph shows a three-level org chart of Big Tech employees.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/orgchartwithtitles.png)

The following figure shows a timeline graph:

**Timeline Graph**

![This timeline graph shows durations of professional and personal relationships for a Contact.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/timeline.png)

For a full list of graph types and their settings, see Use the Relationship Graph Admin Config Tool.

- **[Edit User Profiles to Enable Relationship Graph Access](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_edit_user_profiles_to_enable_relationship_graph_access_29559.htm&release=264.0.0&type=5)**  
    Salesforce enforces user profile restrictions for Apex classes that Aura and Lightning Web Components use. To access Relationship Graphs, users must have permission in their profiles or permission sets to access the APIGraphV1Controller and RelationshipGraphController Apex classes.
- **[Workflow for Creating a Relationship Graph](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_workflow_for_creating_a_relationship_graph_29605.htm&release=264.0.0&type=5)**  
    Creating a Relationship Graph involves creating the data for the relationships that the graph displays and for the graph itself.
- **[Workflow for Editing a Relationship Graph](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_workflow_for_editing_a_relationship_graph_31095.htm&release=264.0.0&type=5)**  
    After you create a Relationship Graph, you can choose its type, change its appearance, add it to a page, and edit some node and relationship data.
- **[Delete a Relationship Graph](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_delete_a_relationship_graph_31879.htm&release=264.0.0&type=5)**  
    You can delete a Relationship Graph.
- **[Change Custom Settings for Relationship Graphs](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_change_custom_settings_for_relationship_graphs_31901.htm&release=264.0.0&type=5)**  
    You can change custom settings that affect Relationship Graph and org performance.
- **[Custom Settings for Relationship Graphs](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_custom_settings_for_relationship_graphs_31948.htm&release=264.0.0&type=5)**  
    Relationship Graph custom settings affect caching, nodes and degrees on the graph, logging, and performance.