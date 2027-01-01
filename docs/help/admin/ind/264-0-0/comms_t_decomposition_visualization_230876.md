---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29da38577e8965fd05b7e300d05a9df37e59412b3f6b9b3b9cf70d08be4cfd39
title: Decomposition Visualization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_decomposition_visualization_230876.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_decomposition_visualization_230876.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 015d00b7f8999800f670c67b47421ba39f8ef869d908899f79e1759c1530e1c9
description: The Decomposition View shows a color-coded tree diagram of the executed order rules, as well as the decomposition relationships between commercial and technical products.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Decomposition Visualization

The Decomposition View shows a color-coded tree diagram of the executed order rules, as well as the decomposition relationships between commercial and technical products.

As orders are submitted to Industries Order Management, the decomposition function starts and executes the decomposition rules. The outcome of the decomposition process includes a set of decomposed fulfillment requests that map the order line items (products) on the source order to a set of fulfillment requests (product specifications) that represent the technical items to fulfill on an order.

You can view the rules that executed as well as the inputs to the decomposition algorithm and the output. Color coding lets you quickly distinguish between items that were added to the tree as opposed to items that existed prior to decomposition. This is useful for decomposition debugging.

From an order, scroll down to **Decomposition View**. The decomposition view opens. From the top of the view, click the appropriate icon to print the entire decomposition tree, view the original order, view the orchestration plan, or (from the gear icon) see options about what information to view.

![The Decomposition Visualization view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_decomp_view.png)

Tree views show the decomposition relationships between commercial and technical products. You can expand or collapse the attribute panels to show or hide attributes, either at the order item level or for the entire order.

The left side of the diagram shows the original commercial order (source order) that was submitted to Order Management from the order capture system.

Decomposition rules result in generation of the decomposed fulfillment requests containing technical products. These are presented as nodes on the right side of the diagram. There is only one top-level item per fulfillment request line. Click the chain icon from a source product on the left side of the diagram to highlight the corresponding decomposed fulfillment request on the right side of the diagram. Click the chain icon on the right side of the diagram to see how the product is further decomposed into additional products. For more information, see [Multi-Level Decomposition Modeling.](https://help.salesforce.com/s/articleView?id=ind.comms_t_multi_level_decomposition_modeling_230398.htm&release=264.0.0&type=5 "A multi-level decomposition is an order decomposition configuration where a sales order is recursively decomposed into lower tiers.")

The newly generated technical products have their own child relationships, per catalog definition, that are enriched onto the decomposed fulfillment requests. You can see the relationship by clicking the chain icon for a decomposed fulfillment request. You can also define additional rules that populate attributes onto the decomposed fulfillment requests. The resulting parameters are shown nested below each technical product.

![A selected link button, showing its child highlighted in blue.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om__dcom__chain__icn.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

Clicking the chain button also highlights inactive, previously linked, fulfillment requests in red.

For example, if you submitted a supplemental order to amend an existing order, but that supplemental order failed due to conditions that were set, the fulfillment request item is no longer actively related to the supplemental order. But the fulfillment request item stills appears in the decomposition view, and if you click the source item, that fulfillment request item is highlighted in red.

Click the Decomposition Relationship Definitions button (it's three dots, just to the right of the link button) to see a list of the decomposition relationship definitions associated with that item. Click one of the items in the list to see the definition.

![A list of the decomposition relationship definitions associated with an item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-decomp-dr-list.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note If you don't see the Decomposition Relationship Definitions button (three dots), try changing permissions. Make sure that the following field is able to be read: `Decomposition Relationship Metadata`

Click the Gear button to open a menu which allows you to set which labels appear in the cards. For more information, see [Choose the Card Labels in the Decomposition View](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_configure_card_labels_in_the_decomposition_view.htm&release=264.0.0&type=5 "Choose what labels you want to see within the order and fulfillment request line item cards in the Decomposition View. For example, you can choose to show the fulfillment status or associated supplemental actions, or choose to not show them at all."). You can also click the Print button for the option to print the entire decomposition hierarchy, even if it's too large to view on the screen.

You can see information for each source order item detail, such as ID and Name, and upstream attribute name by hovering your mouse over the item until a tooltip containing the information appears. You can also see various details and information by clicking one of the following items:

- Options to show or hide the attribute panel
- Asset and Inventory Item Links
- Order Product Detail Link
- Fulfillment Request Link
- Fulfillment Request Line Link
    
    ![A view of the decomposition visualization, shoeing the item name, line number, action, and more.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_lwc_decompview_detail.png)

Color-coding of the action indicates the following information:

- Green: Move-Add
- Red: Move-Disconnect
- Gray: Sub Actions
- Blue: Modify, Suspend or Resume

If the order is not decomposed, a message indicates that decomposition is not available because the order is not yet decomposed.