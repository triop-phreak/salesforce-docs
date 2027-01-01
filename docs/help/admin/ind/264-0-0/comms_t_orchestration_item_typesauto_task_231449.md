---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5accf61807051a7ebe9ee4bf86c137d33f0543b680bc3fd90a49aacd9879c86e
title: "Orchestration Item Types: Auto Task"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_orchestration_item_typesauto_task_231449.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_typesauto_task_231449.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3689312f6094c223b74f191eef8583812ce3ef1c1f282f927f2833e0a466f272
description: An auto task processes internal data and automatically executes by invoking an Apex class that's associated with the orchestration item.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Orchestration Item Types: Auto Task

An auto task processes internal data and automatically executes by invoking an Apex class that's associated with the orchestration item.

Order Management supports the following item implementations:

- Technical Assetization: A common use of an auto task is to create assets as one of the last steps of order processing. Order Management provides an out-of-the-box item implementation called Assetize and an Apex class called XOMAutoTaskAssetizer to perform this function as part of the managed package.
    
    Technical assetization means storing the output of decomposition to the technical inventory in Order Management. This is different from commercial assetization, which stores the commercial products selected by the customer in Salesforce, creating a snapshot of the products or services to which the customer has subscribed.
    
    In Order Management, you can use an Assetize auto task from a commercial product or a technical product to create assets and inventory items.
    
    You don't always need to persist technical products in inventory. Sometimes, you only need to create a decomposition rule to generate a payload to send to an external system. In this case, the technical product is more of an event than a product you need to keep track of in inventory. For example, a technical product could be a one-off event like sending a thank you email or shipping a promotional T-shirt as part of an offer. While you may want to create a decomposition to ease the interaction with the shipping system, you do not need to keep that object in the inventory. To view the inventory items, you can add the Inventory Items-related list to the Account layout. The items are stored in the vlocity\_cmt\_\_InventoryItem\_\_c table. The name of the inventory item is provided by the LineNumber field from the Fulfillment Request Line of the order that created the inventory item.
    
    In Order Management, use the Not Assetizable check box when creating a technical product to specify whether or not a technical product should be assetized within the Order Management technical asset tables. To assetize commercial products, the orchestration plan with assetize orchestration item must be associated with the commercial product, not a technical product.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    An assetizable product cannot be a child of non-assetizable product.

See [Orchestration Item Associations to Fulfillment Request Lines and Order Items](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_associations_to_fulfillment_request_lines_and_orderitems_231900.htm&release=264.0.0&type=5 "If an orchestration plan definition is associated with a technical product, its orchestration items are associated with a fulfillment request line. If an orchestration plan definition is associated with a commercial product, its orchestration items are associated with an order line item.")

- Propagate Attributes from Fulfillment Requests: You can propagate the attributes from fulfillment request lines to their source order items. When you create the item implementation for the organization, you can then create an orchestration item to propagate the attributes for specific orchestration plans. For information on how to propagate attributes from fulfillment requests to order items, see [Propagating Attributes from Fulfillment Requests to Order ItemsPropagate Attributes from Fulfillment Requests to Order Items (Back-Propagation)](https://help.salesforce.com/s/articleView?id=ind.comms_t_propagate_attributes_from_fulfillment_requests_to_order_itemsback_propagation__232481.htm&release=264.0.0&type=5 "Configure back-propagation so that data received during fulfillment is passed \"back\" to an order line item or upstream fulfillment request line.").
- Send data to an integration procedure in OmniStudio: An auto task using the XOMTaskAutotaskIntegrationProcedure implementation sends information about an order to an integration procedure that you've already created. See [Default Auto Task to Support Integration Procedures](https://help.salesforce.com/s/articleView?id=ind.comms_t_default_auto_task_to_support_integration_procedures_236370.htm&release=264.0.0&type=5 "Omnistudio offers integration procedures (IPs) for working with external systems. Order Management provides a way to send data about your order item or fulfillment request line to an IP with no coding required. Do so by adding an auto task with the XOMAutoTaskInvokeIntegrationProcedure implementation.")