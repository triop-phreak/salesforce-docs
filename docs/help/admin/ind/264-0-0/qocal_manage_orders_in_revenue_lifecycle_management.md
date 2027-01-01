---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a90e6dea15d26086c6f350fa728600fc9e90428b12f466761158609f95f5fe1
title: Manage Orders in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_manage_orders_in_revenue_lifecycle_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_manage_orders_in_revenue_lifecycle_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e274e8027cb22053028c38e50527b04c87a5dbb2f199e888f022260f64ec40e
description: Orders signify a formal agreement between your business and the customer, detailing the products, services, and pricing. Learn how to create and manage orders effectively.
products:
  - Revenue Cloud
release: "264"
---
# Manage Orders in Revenue Cloud

Orders signify a formal agreement between your business and the customer, detailing the products, services, and pricing. Learn how to create and manage orders effectively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

- **[Create an Order](https://help.salesforce.com/s/articleView?id=ind.qocal_create_orders.htm&release=264.0.0&type=5)**  
    Skip the quotation and approval phases for straightforward transactions by generating an order record directly. This process enables you to manage sales that require immediate fulfillment without preliminary quote documentation.
- **[Add an Order Application Usage Type Automatically in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.qocal_improve_usability.htm&release=264.0.0&type=5)**  
    Simplify order creation by using an Apex trigger to populate the Application Usage Type field . This field establishes the application context for the record. For all new orders, it creates an AppUsageAssignments record of type RevenueLifecycleManagement.
- **[Order Lifecycle Management](https://help.salesforce.com/s/articleView?id=ind.qocal_order_lifecycle_management_using_object_state_definitions.htm&release=264.0.0&type=5)**  
    Define the possible states and transitions for an order by using order lifecycle. For example, define states such as Submitted, Processing, and Fulfilled. Then specify that an order state changes from Submitted to Processing and from Processing to Fulfilled.
- **[Order Submission to Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=ind.qocal_order_submission_for_fulfillment.htm&release=264.0.0&type=5)**  
    Submit sales transactions to Dynamic Revenue Orchestrator (DRO) for fulfillment by using the Submit Sales Transaction invocable action in flows or Apex classes. Automating this process via record-triggered flows makes sure that all eligible records enter the fulfillment pipeline immediately upon meeting specified criteria. Customizing order page layouts to include Orchestration Plan and Orchestration Submission Status fields provides users with real-time visibility into the fulfillment progress.
- **[Modify Activated Orders Before Fulfillment in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.qocal_inflight_supplemental_order_amendments.htm&release=264.0.0&type=5)**  
    Use in-flight amendments or supplemental change orders to modify existing orders after activation but before fulfillment. This feature captures changes in a linked order to establish a unified order view, streamline order modification, and improve accuracy.