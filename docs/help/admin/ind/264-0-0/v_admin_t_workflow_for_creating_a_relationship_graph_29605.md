---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d41585221559398b836ab3084066b4652382d84367b9e44918d6fc4620354c7c
title: Workflow for Creating a Relationship Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_workflow_for_creating_a_relationship_graph_29605.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_workflow_for_creating_a_relationship_graph_29605.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1dd0a773c0eed6d718b461f5cf63efdb9989cb804608c87974436f5a9018cee
description: Creating a Relationship Graph involves creating the data for the relationships that the graph displays and for the graph itself.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Workflow for Creating a Relationship Graph

Creating a Relationship Graph involves creating the data for the relationships that the graph displays and for the graph itself.

To create a Relationship Graph, you must:

1. Choose which related objects to include. See Types of Object Relationships.
    
    For many-to-many relationships, you have two options:
    
    - You can use the Vlocity Party Model, which includes relationships between Account, Contact, and Household objects. You can use existing Party Relationship and Party Relationship Type objects or create new ones. See Define Relationships Using the Party Model.
    - You can create your own Custom Junction objects, each of which can model a relationship between almost any two related Salesforce objects. For example, you could model relationships between Contact and Asset objects, or between Account and Order objects. See Custom Junction Object Field Mapping.
2. Create the Relationship Graph and the template of its object and relationship types. See Workflow for Creating a Relationship Graph Template.
    
    The Relationship Graph Admin Template tool guides you through this process.
3. Map Party Relationship or Custom Junction object fields to Relationship Graph Traversal object fields. See Relationship Graph Traversal Object Fields and Mappings.
    
    For Party Relationship objects, many of these fields are mapped for you. For Custom Junction objects, you might need to do more mapping. In either case, only a few mappings are required.

- **[Types of Object Relationships](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_types_of_object_relationships_29629.htm&release=264.0.0&type=5)**  
    You can include almost any Salesforce object types in a Relationship Graph as long as they are related. Choosing which object types to include and which fields to use to match them before you start building your Relationship graph is a best practice.
- **[Define Relationships Using the Party Model](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_define_relationships_using_the_party_model_29649.htm&release=264.0.0&type=5)**  
    You can use the Party Model to define many-to-many relationships among Contact, Account, and Household objects.
- **[Custom Junction Object Field Mapping](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_custom_junction_object_field_mapping_30080.htm&release=264.0.0&type=5)**  
    A Custom Junction object is a customer-specific custom object that defines a many-to-many relationship between two other objects. To use a Custom Junction object in a Relationship Graph, you must map its fields to the fields of a Relationship Graph Traversal object. You can include any additional fields that you need.
- **[Workflow for Creating a Relationship Graph Template](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_workflow_for_creating_a_relationship_graph_template_30232.htm&release=264.0.0&type=5)**  
    Creating a relationship graph involves creating the graph metadata, nodes, and traversals. A node represents an object. A traversal represents a relationship between objects.
- **[Include Related Object Fields in a Relationship Graph](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_include_related_object_fields_in_a_relationship_graph_30586.htm&release=264.0.0&type=5)**  
    Although a Relationship Graph node retrieves from a single object type, and a traversal from two objects types, you can select specific fields in other related objects. For example, in a Contact node, you can retrieve the Name of the Account associated with the Contact.
- **[Relationship Graph Traversal Object Fields and Mappings](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_relationship_graph_traversal_object_fields_and_mappings_30649.htm&release=264.0.0&type=5)**  
    When you create a Relationship Graph traversal, you must map a few required traversal fields to relationship fields. For Party Relationship and Custom Junction objects, many more traversal field mappings are optional.