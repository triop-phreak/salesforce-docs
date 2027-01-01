---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe3838e2a84e694205c35d10cf216341cb93452c4642beddeaf404f0040bf11d
title: The Orchestration Plan View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_the_orchestration_plan_view_231121.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_the_orchestration_plan_view_231121.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 424c4a97dc69bef4aa5736677bbf6e855119f53e01c69d5f5a587f0be1d2d8c1
description: After an order has been submitted and decomposed, the Orchestration Plan is generated. The Orchestration Plan View shows orchestration items and their dependencies on each other.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# The Orchestration Plan View

After an order has been submitted and decomposed, the Orchestration Plan is generated. The Orchestration Plan View shows orchestration items and their dependencies on each other.

![The Orchestration Plan View showing various orchestration items.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/sample_orch_plan_view.png)

The Orchestration Plan View features a dynamic layout of orchestration items and their dependencies. Here are some things you can do in the Orchestration Plan View:

- To focus on a particular position in the plan view, click and drag the view, and zoom in and out.
- To see a menu with a list of actions for an orchestration item, right-click the orchestration item.
- To see the state of an orchestration item, check the header color or icon in the top-left corner of the orchestration item. If you're unsure what state the color or icon represents, you can hover your cursor over the orchestration item. A pop-up opens and shows the state as well as the name and type of the orchestration item.
    
    ![A pop-up showing the state, as well as the name and type of the orchestration item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/orch_item_state_plview.png)
- To see the jeopardy status of an orchestration item, check the text at the bottom of the orchestration item.
    
    ![Two Orchestration Items, one with Jeopardy Status Critical and the other with Jeopardy Status Normal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/jeop_status_orch_item.png)
    
    For more information about jeopardy status, see [Manage Jeopardy (Service Level Agreements)](https://help.salesforce.com/s/articleView?id=ind.comms_t_manage_jeopardyservice_level_agreements__238386.htm&release=264.0.0&type=5 "Industries Order Management can inform you when an order is at risk of missing its assigned service level agreement (SLA). The jeopardy status appears on Order Items, Orchestration Items, Orders, Fulfillment Requests and Fulfillment Request Lines.").
- To highlight any orchestration item dependencies, click an orchestration item. The line that shows a relationship between orchestration items turns red, displaying the dependency chain.
    
    ![A dependency is shown with a red line linking several orchestration items.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/dependencies_planview.png)
    
    To use the keyboard, press the Tab key to toggle focus between orchestration items. Press the Enter key to highlight dependencies.
- To free up some space, collapse orchestration items by clicking the Collapse button. Click the Collapse button again to revert to the expanded orchestration items.
    
    ![The Collapse button is highlighted, and the orchestration items are shown in a collapsed layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/collapse_plan_view_btn.png)
- To see the orchestration plan definition details for the associated orchestration items, click the bottom link that is shown to the left of the swim lane.
    
    ![The Orchestration Plan Definition link is highlighted to the left of an orchestration item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/orch_plan_link.png)
- To reset the layout back to the original plan view layout, click the Redraw button.
    
    ![The Undo button is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/undo_btn_planview.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    The Redraw button doesn’t pull the latest data from the database, it only resets the layout using the same data.
- To print the plan view, first arrange the layout the way you'd like it, then click Print, and follow the prompts.
    
    ![The print button is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/print_btn_planview.png)