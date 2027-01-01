---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11dfc2af1cdeb4a4d0b8fa51b4e22b38088cf5f95c50763eca9a166de4c45863
title: Settings for Editing Within a Relationship Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_settings_for_editing_within_a_relationship_graph_31825.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_settings_for_editing_within_a_relationship_graph_31825.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d63931338e04faabd991767a47c8b7d9b87214a5e9c78bfac52968974ee17824
description: You can make some changes to a Relationship Graph and its underlying data from within the graph itself. These editing options do not apply to Timeline graphs.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Settings for Editing Within a Relationship Graph

You can make some changes to a Relationship Graph and its underlying data from within the graph itself. These editing options do not apply to Timeline graphs.

Before you can view a Relationship Graph and edit it directly, you must add it to a page. See Use the Vlocity Graph Component Editor.

**Expand and Collapse Child Nodes in Hierarchy Graphs**

In some graphs, you can click the **–** icon on parent nodes to hide the child nodes. The icon changes to a **+**, which you can click to redisplay the child nodes.

**Zoom In and Out**

Use the **+** and **–** icons to zoom in and out.

**Move Nodes and the Legend**

To move a node, drag it. Connected nodes move with it. If the graph has a legend, you can move that as well.

**Search for a Specific Node**

In a large Relationship Graph with many nodes, it might be difficult to find a specific one. You can use the Search field to highlight the node that has the name or Id you entered.

**Filter Nodes**

If UI filtering is enabled for a graph, you can determine which nodes are included in the graph based on field values. To add a filter:

1. Click the **Filter** icon. The Filter Graph Data window appears.
    
    Filters defined in the graph configuration are displayed under **Admin Filters**. These filters can't be edited or overridden.
2. Select the node type on which to filter, for example, **Contact**.
3. Expand **UI Filters** and click **Add Filter**.
4. Select a **Field Name**.
5. Select an **Operator** such as **equals**.
6. Specify a **Compare Value**. This can be a single value or a comma-separated list of values.
7. Click **Apply Filter**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

If a filter excludes the root node, no nodes are displayed and the graph is blank.

**Edit a Node**

To display details about a node, click it. A pop-up displays the details. In some graphs, you can click **View/Edit** in the pop-up to view and change additional details.

**Edit a Relationship**

To display details about a relationship, click it. A pop-up displays the details. In some graphs, you can click **View/Edit** in the pop-up to view and change additional details, or **Delete** to delete the relationship.