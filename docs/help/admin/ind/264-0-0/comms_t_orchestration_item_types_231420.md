---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fcb44a5aea9abd5107d19311e039fdf7720d1f8bfd3f46be4001cce7d27eb3f9
title: Orchestration Item Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_orchestration_item_types_231420.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_types_231420.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab03a758545762d5163c4c9267372503248bb24515f5f9595a1a486275e9d123
description: Orchestration plans use orchestration item types to define actions for orchestration items. Actions are triggered when an item reaches the Ready state.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Orchestration Item Types

Orchestration plans use orchestration item types to define actions for orchestration items. Actions are triggered when an item reaches the Ready state.

Industries Order Management supports the following Orchestration Item Types:

- **Callout:** During order fulfillment, callouts communicate with external (third-party) systems. See [Orchestration Item Types: Callout](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_typescallout_231482.htm&release=264.0.0&type=5 "When fulfilling orders, Industries Order Management often communicates with external (third-party) systems. The method for communicating with those systems is through an orchestration item called a callout.").
- **Push Event:** A push event temporarily stops the fulfillment process when an external system or a Salesforce user makes a specific change to the associated Order Line Item or Fulfillment Request Line. If certain conditions are met, then it allows the process to continue. See [Orchestration Item Types: Push Event](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_typespush_event_231721.htm&release=264.0.0&type=5 "A push event is an orchestration item that temporarily stops the fulfillment process when an external system or Salesforce user makes a specific change to an associated OLI (Order Line item) or FRL (Fulfillment Request Line).").
- **Auto Task:** An auto task processes internal data and automatically executes by invoking an Apex class that's associated with the orchestration item. See [Orchestration Item Types: Auto Task](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_typesauto_task_231449.htm&release=264.0.0&type=5 "An auto task processes internal data and automatically executes by invoking an Apex class that's associated with the orchestration item.").
- **Milestone:** A milestone automatically executes when all prerequisite items are complete. See [Orchestration Item Types: Milestone](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_typesmilestone_231709.htm&release=264.0.0&type=5 "A milestone task represents a point in the fulfillment process between different flows of control and is completed when all of its dependencies have been completed.").
- **Manual Task:** A manual task requires a fulfillment operator take an action at a particular place in the fulfillment flow, for example, an approval of an order. See [Orchestration Item Types: Manual Task](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_typesmanual_task_231496.htm&release=264.0.0&type=5 "A manual task is used when user input is needed at a particular place in the fulfillment flow, for example, an approval (like a credit check) or manual enrichment of data onto an order.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

Orchestration item states are managed by Order Management, and other than marking a callout as failed, you should never personally change the state of an orchestration item. Doing so leads to failed orders.

- **[Orchestration Item Types: Auto Task](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_typesauto_task_231449.htm&release=264.0.0&type=5)**  
    An auto task processes internal data and automatically executes by invoking an Apex class that's associated with the orchestration item.
- **[Orchestration Item Types: Callout](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_typescallout_231482.htm&release=264.0.0&type=5)**  
    When fulfilling orders, Industries Order Management often communicates with external (third-party) systems. The method for communicating with those systems is through an orchestration item called a callout.
- **[Orchestration Item Types: Manual Task](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_typesmanual_task_231496.htm&release=264.0.0&type=5)**  
    A manual task is used when user input is needed at a particular place in the fulfillment flow, for example, an approval (like a credit check) or manual enrichment of data onto an order.
- **[Orchestration Item Types: Milestone](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_typesmilestone_231709.htm&release=264.0.0&type=5)**  
    A milestone task represents a point in the fulfillment process between different flows of control and is completed when all of its dependencies have been completed.
- **[Orchestration Item Types: Push Event](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_typespush_event_231721.htm&release=264.0.0&type=5)**  
    A push event is an orchestration item that temporarily stops the fulfillment process when an external system or Salesforce user makes a specific change to an associated OLI (Order Line item) or FRL (Fulfillment Request Line).