---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ffb42627d530779e3a8b883aa977c1cf91074d612db37a64ac75980036bd6ea
title: Use the Vlocity Graph Component Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_use_the_vlocity_graph_component_editor_31676.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_use_the_vlocity_graph_component_editor_31676.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 268a6d6ae5f80df31ab7cd290dbd23ae6062e5ee8bee5cb00a5fd0a93f16f63f
description: When you add a Relationship Graph component to a page, you can edit some Relationship Graph settings when you edit the page.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Use the Vlocity Graph Component Editor

When you add a Relationship Graph component to a page, you can edit some Relationship Graph settings when you edit the page.

To edit a Relationship Graph in the Vlocity Graph Component Editor in Lightning App Builder:

1. Go to a page that includes a Relationship Graph. For example, go to the Contacts tab and see if a Relationship Graph for that Contact is displayed.
    
    If no page includes a Relationship Graph, go to a page that could logically include one, such as the Contacts tab.
2. Click the gear icon and select **Edit Page** from the menu.
3. Select the Vlocity Graph or Vlocity Timeline component in the page. The component settings appear in the right panel.
    
    If there is no Relationship Graph in the page, drag a Vlocity Graph or Vlocity Timeline component into the page.
4. For a Vlocity Graph component, select the **Graph Type**, either **Radial Graph**, **Hierarchy**, or **Sankey Diagram**.
5. Type part of the graph name in the **Select Graph** field, then select it from the list.
6. Edit the other Vlocity Graph settings.
7. Click **Save**.

- **[Vlocity Graph Component Editor Settings](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_vlocity_graph_component_editor_settings_31710.htm&release=264.0.0&type=5)**  
    Settings in the Vlocity Graph Component Editor that you can change are listed here, including the number of nodes and the number of relationship degrees.
- **[Example Custom Record Id Class](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_example_custom_record_id_class_31755.htm&release=264.0.0&type=5)**  
    When you configure a Relationship Graph Use the Vlocity Graph Component Editor, by default the Vlocity Graph component uses the Id of the record associated with the page as the root object. You can use an Apex class to provide a different record Id.
- **[JavaScript refreshGraph Method for Lightning Web Components](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_javascript_refreshgraph_method_for_lightning_web_components_31786.htm&release=264.0.0&type=5)**  
    If you embed a Relationship Graph in another Lightning Web Component, you can use the JavaScript refreshGraph method to refresh the Relationship Graph. For example, if another embedded Lightning Web Component lets you change data that might affect the graph, that Lightning Web Component component can refresh the graph after any such change.