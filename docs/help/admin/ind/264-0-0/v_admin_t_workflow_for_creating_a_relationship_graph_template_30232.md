---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ee5a05049df349a8cc0899d5441048afd16e1756be8446f340cc90649a537d9
title: Workflow for Creating a Relationship Graph Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_workflow_for_creating_a_relationship_graph_template_30232.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_workflow_for_creating_a_relationship_graph_template_30232.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 971f41b1c41e4307607d4e16f1dbcc2b47747e953a3550f827f8a2dbafcb4fbc
description: Creating a relationship graph involves creating the graph metadata, nodes, and traversals. A node represents an object. A traversal represents a relationship between objects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Workflow for Creating a Relationship Graph Template

Creating a relationship graph involves creating the graph metadata, nodes, and traversals. A node represents an object. A traversal represents a relationship between objects.

To create a Relationship Graph and the template of its objects and relationships:

1. Create the Relationship Graph metadata. See Create the Relationship Graph.
2. Configure the first two nodes. These reference objects that have a relationship, such as Account and Contact or two Contacts. See Configure a Relationship Graph Node.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)
    
    Tip
    
    Although you can configure nodes and traversals in any order, it's usually easier to configure the nodes first.
3. Configure the first traversal. This references the relationship between the objects. See one of these topics:
    
    - Configure a One-to-Many Traversal
    - Configure a Party Relationship Traversal
    - Configure a Custom Junction Object Traversal
4. Add more nodes if necessary. See Add a Relationship Graph Node.
5. Add more traversals if necessary. See Add a Relationship Graph Traversal.

- **[Create the Relationship Graph](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_create_the_relationship_graph_30269.htm&release=264.0.0&type=5)**  
    The first task in creating a Relationship Graph is to create the graph object.
- **[Configure a Relationship Graph Node](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_configure_a_relationship_graph_node_30302.htm&release=264.0.0&type=5)**  
    To configure a node, you must select an object type, specify a name, and select fields.
- **[Configure a One-to-Many Traversal](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_configure_a_one_to_many_traversal_30339.htm&release=264.0.0&type=5)**  
    Some graph types, such as hierarchy graphs, support only one-to-many relationships. To configure a one-to-many traversal, you must specify the object types, the field that defines the relationship between them, and a default value representing the strength of the relationship.
- **[Configure a Party Relationship Traversal](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_configure_a_party_relationship_traversal_30392.htm&release=264.0.0&type=5)**  
    To configure a Party Relationship traversal, you must specify the Relationship Type, a name, a default strength value, and object fields.
- **[Configure a Custom Junction Object Traversal](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_configure_a_custom_junction_object_traversal_30454.htm&release=264.0.0&type=5)**  
    To configure a Custom Junction traversal, you must specify the Relationship Object, a name, and all the required field mappings.
- **[Add a Relationship Graph Node](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_add_a_relationship_graph_node_30521.htm&release=264.0.0&type=5)**  
    Some graphs display more than two object types and need more than two nodes.
- **[Add a Relationship Graph Traversal](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_add_a_relationship_graph_traversal_30557.htm&release=264.0.0&type=5)**  
    In some graphs, the same two object types can have more than one type of relationship. For example, two Contacts can be friends, relatives, coworkers, a manager and a subordinate, and so on. You can add parallel traversals to the same two nodes.