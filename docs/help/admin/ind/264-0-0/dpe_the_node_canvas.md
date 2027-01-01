---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad110bdaed8491b0a38a4d89567e60c62ccc0c1e12cd441002f324b7e158b9c0
title: Data Processing Engine Node Canvas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_the_node_canvas.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_the_node_canvas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2e8e8aa2abcea8447eac690a46290f50d5db48f52e71ab92f14afdda17fa5c8
description: The node canvas provides a visual representation of your definition’s nodes, so you can see how the nodes are related to one another. Each node type has a different color, and the icons indicate what the definition contains.
products:
  - Cross Cloud
release: "264"
---
# Data Processing Engine Node Canvas

The node canvas provides a visual representation of your definition’s nodes, so you can see how the nodes are related to one another. Each node type has a different color, and the icons indicate what the definition contains.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

![The node canvas showing icons for nine different nodes in the definition.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/Node_canvas_eg1.png)

To configure or delete a node or highlight its path, click the node to open the menu.

![On the node canvas, a node is highlighted, and the Actions menu is open. The menu shows three options: Highlight Path, Delete, and Configure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/node_canvas_nodemenu.png)

To create nodes, [Add Data Source Nodes to Your Definition](https://help.salesforce.com/s/articleView?id=ind.dpe_create_a_node.htm&release=264.0.0&type=5 "Use the Data Source node to define the origin of the data that the definition must transform and process. Data sources can include objects, files, CRM Analytics datasets and the supported data source types differ based on the definition's runtime platform. Before you add transformation nodes in a definition, add the data sources. Every definition must have at least one data source node."). For information about reference nodes, see [View Reference Nodes](https://help.salesforce.com/s/articleView?id=ind.dpe_view_reference_nodes.htm&release=264.0.0&type=5 "Select a node and view the details of other nodes that currently reference elements of it, such as node sources and mapped fields. These nodes that reference the selected node are known as reference nodes. If you make changes to a node, it’s helpful to know its reference nodes to anticipate any changes that need to be made to them, too.").

Use the ![The three node view control buttons are shown: zoom out, fit to screen, and zoom in.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/node_canvas_viewctrls.png) button to zoom in or out or fit the layout to the screen.

To view the nodes contained in your definition, click **Nodes and Variables**.

![The Nodes and Variables button is highlighted. The Nodes list shows various node type names, with the Data Source node showing two data source nodes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/nodes_list.png)