---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1b0ccbee70a3facb068fbec3e0650f7e1621a502879a1afe57eca310b8005f6
title: Use the Relationship Graph Admin Config Tool
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_use_the_relationship_graph_admin_config_tool_31150.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_use_the_relationship_graph_admin_config_tool_31150.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 893a9dc766cdd48c78e2120d6baab24e4c01007dda7887906ea0174345a32040
description: Use the Relationship Graph Admin Config Tool to choose the graph type and configure its appearance.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Use the Relationship Graph Admin Config Tool

Use the Relationship Graph Admin Config Tool to choose the graph type and configure its appearance.

To edit a Relationship Graph in the Relationship Graph Admin Config tool:

1. Open the App Launcher and then select **Relationship Graph Admin**.
2. To edit an existing graph, click the drop-down menu on the right for the graph and select **Edit Graph**.
3. Specify the **Test Data Settings**:
    
    - Enter or select the **Object Type**. This can be any object type that the graph includes.
    - Enter or select the **Record Name**. For example, if the object type is Contact, enter the name of a Contact.
        
        The **Record Id** is displayed.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)
        
        Tip
        
        You can copy the Record Id value and use it in the Vlocity Graph Component EditorUse the Vlocity Graph Component Editor.
    - Enter a **Number of Degrees** to specify the depth of relationships that the **Graph Preview** displays.
    - Click **Fetch** to retrieve the test data.
4. Expand the **Graph Preview** so you can see the effect of each change you make.
    
    The preview includes zoom (**+** and **–**) and Refresh icons. You can also search for an object Name or Id and highlight its node.
5. Select the **Graph Type**, either **Radial Graph**, **Hierarchy**, or **Sankey Diagram**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    Timeline graphs don't require configuration in the Relationship Graph Admin Config tool. To specify a Timeline graph, use the Vlocity Graph Component EditorUse the Vlocity Graph Component Editor.
6. Use the graph settings.
7. Click **Save Configuration**.

- **[Settings for Radial Graphs](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_settings_for_radial_graphs_31212.htm&release=264.0.0&type=5)**  
    The following Relationship Graph Admin Config tool settings apply to radial graphs.
- **[Settings for Hierarchy Graphs](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_settings_for_hierarchy_graphs_31366.htm&release=264.0.0&type=5)**  
    The following Relationship Graph Admin Config tool settings apply to hierarchy graphs.
- **[Settings for Sankey Diagrams](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_settings_for_sankey_diagrams_31483.htm&release=264.0.0&type=5)**  
    The following Relationship Graph Admin Config tool settings apply to Sankey diagrams.
- **[Settings for All Graph Types](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_settings_for_all_graph_types_31539.htm&release=264.0.0&type=5)**  
    A few Relationship Graph Admin Config tool settings apply to all graph types.
- **[Filter Objects and Relationships in the Graph Using JSON](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_filter_objects_and_relationships_in_the_graph_using_json_31631.htm&release=264.0.0&type=5)**  
    Advanced users can add filters to the Relationship Graph JSON. If you add filters, then for each specified field and record type, any data that isn't specified is omitted from the graph.