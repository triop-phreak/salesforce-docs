---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 89f20fb9384982463b62551d96502044d40ba3fd102d52a0f9df2c5c43381e2d
title: API Visualizer Architecture Visualization
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/visualizer/architecture-visualization.md
canonical_url: https://docs.mulesoft.com/visualizer/architecture-visualization
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cfaad21fa2a84f20ff772858435da8aa0cfd37463ee9391d2a2cfa5c5d4916d2
description: MuleSoft Documentation Site
products:
  - API Visualizer
latest: true
---
---
product: API Visualizer
---

# API Visualizer Architecture Visualization

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Architecture visualization shows the topology of your application network. Use it to document
and share your network structure without exposing metrics. You can change display names, add tags,
and assign nodes to layers directly in the canvas.

## Access API Visualizer

1.  Log in to Anypoint Platform.

2.  In the navigation bar, select **Runtimes** > **API Visualizer**, or select **API Visualizer** in
    **Management Center**.

    If API Visualizer isn’t available, contact your MuleSoft administrator to make sure that you
    have the correct permissions to access the application.

## View Information About One Service in Your Network

When you select a node within the canvas, the node and its dependency stack are highlighted and all
unconnected nodes are unavailable. API Visualizer displays information about the node in a card.
This card is divided into the following tabs:

- **Details** Provides information about the node.

- **Customization** Provides information about the layer to which the node is assigned and the tags
  assigned to the node. You can [edit the node’s display name](https://docs.mulesoft.com/visualizer/customize-your-canvas#display-name)
  or [change the layer](https://docs.mulesoft.com/visualizer/layers#set-a-layer-ui) and [tags](https://docs.mulesoft.com/visualizer/use-tags-in-visualizer#set-tag-ui) from
  this section.

## Filter Your View

When you select a node (service) that has dependents and dependencies, you have the option to also
select all nodes related to the service you selected. If the node you select does not have
dependents and dependencies, this option is not offered.

You can hide nodes through what you select in the canvas:

- To hide a single node, select it, and then click **Hide selected service**.

- To hide multiple nodes, multiselect them, and then click **Hide selected services**.

- To hide all of the services other than the selected nodes, click **Hide other services**. If you
  want to hide everything that is not related to a given dependency stack, select a node and then
  click **Select dependents and dependencies**, which selects all nodes related to the service which
  you selected. Then, click **Hide other services**.

You can search for a node (service) in the **Search services** text field. Services containing your
search in any part of their name are highlighted, while others fade.

## Export Your Network View

You can export the view of your network showing on your canvas to a PNG file by clicking the
**Export as Image** button next to the zoom controls in the bottom right.

If you customized your view, the customized network topology is exported.

## See More

- [Defining a View in API Visualizer](https://docs.mulesoft.com/visualizer/view)

- [Using Tags in API Visualizer](https://docs.mulesoft.com/visualizer/use-tags-in-visualizer)

- [Using Layers in API Visualizer](https://docs.mulesoft.com/visualizer/layers)
