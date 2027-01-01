---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 972a783c9bbddd3a2a399b8fc5413367fcb3429b72ef00b1d640e8dd686b9200
title: Salesforce Order Management Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5299c4ade7c65f85866273bb7858fa4f90dbb7beb45692de7e1c3ab690b9220
description: Order Management includes flow templates for creating, fulfilling, and servicing orders. The flows automate your business processes by collecting and using data to accomplish order-related tasks, such as returning or canceling an order. Some templates are available only with certain licenses, and some have special implementation considerations. You can customize the flows or run them as is.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Salesforce Order Management Flows

Order Management includes flow templates for creating, fulfilling, and servicing orders. The flows automate your business processes by collecting and using data to accomplish order-related tasks, such as returning or canceling an order. Some templates are available only with certain licenses, and some have special implementation considerations. You can customize the flows or run them as is.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before working with flows, familiarize yourself with Flow Builder. See [Flow Builder](https://help.salesforce.com/articleView?id=flow.htm&language=en_US).

## Salesforce Order Management Lite License (SalesforceOrderManagementLite)

  
| Flow Name | Flow Type | Description |
| --- | --- | --- |
| Cancel Item Flow | Screen Flow | Cancel an order item before fulfillment. |
| Create Order Summary Flow | Autolaunched Flow | Create an Order Summary record from an order. Flow launches when an Order record is created or updated, and its StatusCode is Activated. |
| Create Process Exception Flow | Autolaunched Flow | Create a process exception record from a process exception event. Flow launches when a Process Exception Event platform event is created. |
| Return Item Flow | Screen Flow | Process a blind return on an order after fulfillment. Blind returns don’t require the user to return the item to get a refund. |
| RMA Return Items | Screen Flow | Return an order item RMA after fulfillment. An RMA return requires the item to be returned before a refund is given. |
| RMA Create Credit Memo and Ensure Refunds Flow | Autolaunched Flow | Create a credit memo and ensure the refunds for a return order. Launches when a Managed Return Order record is updated and its StatusCategory is Closed. |

## Salesforce Order Manager Growth License (SalesforceOrderManagementGrowth)

All flows in the Salesforce Order Management Lite license are included in the Growth license. In addition to the Lite flows, customers with Growth get access to these flows.

  
| Flow Name | Flow Type | Description |
| --- | --- | --- |
| Discount Flow | Screen Flow | Apply a discount to an order item. |
| Distributed Order Management (DOM) flows | Various | For more information on the DOM flows, see [Distributed Order Management](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/DOMRoutingPackage.pdf). |
| Even Exchange Flow | Screen Flow | Exchange an item of even value in an order before fulfillment. |
| Exchange with RMA Flow | Screen Flow | Exchange items by using an RMA return. This lets you exchanges items of uneven value after fulfillment. |
| Order on Behalf Of Flow | Screen flow | Create an order, add items, select shipping, and process payment information on behalf of a customer. Is also available through Connected Commerce and as its own standalone license. |
| Reship Order Flow | Screen Flow | Reship an order item after fulfillment. |

## Order on Behalf Of (OrderOnBehalfOrgPerms)

In addition to being part of the Growth and Connected Commerce licenses, the Order on Behalf Of flow is available through a standalone license.

  
| Flow Name | Flow Type | Description |
| --- | --- | --- |
| Order on Behalf Of Flow | Screen flow | Create an order, add items, select shipping, and process payment information on behalf of a customer. |

## Flow Considerations

- Always include the flow type property when customizing flow components. An empty flow type property can cause problems at runtime.
- Flows can’t use localized labels. If you want to include localized screen or message text in a flow, create a copy of the flow with hard-coded text in the desired language.
- If you add a custom field to an object used in a flow, customize the flow to handle it.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_important.png)
    
    Important A change order is an Order record. If you add a required custom field to the Order object, you must update the service flows so that they set that field when creating a change order. If a flow can’t set a required field, it fails.
- A flow that uses Omnichannel Inventory actions must use API version 52.0 or later. When possible, always use the latest API version in your flows.

#### See Also

- [Order Management and Salesforce Flow](https://help.salesforce.com/s/articleView?id=commerce.om_configure_om_flows.htm&release=264.0.0&type=5 "Order Management works with Salesforce Flow to help you to create manual and automated functions. We provide out-of-the-box flow templates for processes such as order summary creation, placing orders on behalf of shoppers, order fulfillment, and order servicing.")
- [Automate Your Business Processes: Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&type=5&language=en_US)