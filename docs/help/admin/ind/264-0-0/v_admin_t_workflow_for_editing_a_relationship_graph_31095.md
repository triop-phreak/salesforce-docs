---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e59e2929427f294fc1e05773ec0e0432c04b1951281c3a12af7c06d1ae7a6bf
title: Workflow for Editing a Relationship Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_workflow_for_editing_a_relationship_graph_31095.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_workflow_for_editing_a_relationship_graph_31095.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b67488b4fbb6c7251b49bef0af6921945550565552e85241d1ac4e801778604
description: After you create a Relationship Graph, you can choose its type, change its appearance, add it to a page, and edit some node and relationship data.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Workflow for Editing a Relationship Graph

After you create a Relationship Graph, you can choose its type, change its appearance, add it to a page, and edit some node and relationship data.

You can translate text in Relationship Graphs using the Salesforce Translation Workbench. See [Support Users in Multiple Languages](https://help.salesforce.com/s/articleView?id=sf.workbench_overview.htm&language=en_US) in the Salesforce Help.

You can edit a Relationship Graph in three places. This editing order is recommended for a new relationship graph because each step prepares you for the next:

1. In the Relationship Graph Admin Config tool, you can:
    
    - Choose the graph type
    - Change the color and line width of nodes
    - Change the shapes of node types
    - Change the colors and line types of relationships
    - Change the information displayed for nodes and relationships
    - Change the background color
    - Filter the objects and relationships that the graph displays
    
    See Use the Relationship Graph Admin Config Tool.
2. In the Vlocity Graph Component Editor in Lightning App Builder, you can:
    
    - Add the Relationship Graph to a page
    - Change the node depth displayed
    - Limit the total number of nodes displayed
    - Specify a particular root object
    - Specify the Timeline direction
    
    This is the only step that applies to Timeline graphs.
    
    See Use the Vlocity Graph Component Editor.
3. Within the Relationship Graph itself, you can:
    
    - Move nodes
    - Search for particular nodes
    - Edit node data
    - Edit relationship data
    
    See Settings for Editing Within a Relationship Graph.

- **[Use the Relationship Graph Admin Config Tool](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_use_the_relationship_graph_admin_config_tool_31150.htm&release=264.0.0&type=5)**  
    Use the Relationship Graph Admin Config Tool to choose the graph type and configure its appearance.
- **[Use the Vlocity Graph Component Editor](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_use_the_vlocity_graph_component_editor_31676.htm&release=264.0.0&type=5)**  
    When you add a Relationship Graph component to a page, you can edit some Relationship Graph settings when you edit the page.
- **[Settings for Editing Within a Relationship Graph](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_settings_for_editing_within_a_relationship_graph_31825.htm&release=264.0.0&type=5)**  
    You can make some changes to a Relationship Graph and its underlying data from within the graph itself. These editing options do not apply to Timeline graphs.