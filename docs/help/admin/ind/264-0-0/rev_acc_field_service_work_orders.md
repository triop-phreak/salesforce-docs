---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c111432fe08147a372b1b78f859e0d1e92d4b7d0ffa646a383afdc20f04cc62c
title: Dynamic Revenue Orchestrator Field Service Work Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_field_service_work_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_field_service_work_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8292ba559ea7cccbb1150b6d75303571a8e03f682269345871a74d93a250f9cc
description: Coordinate field work with fulfillment by creating work orders and waiting for completion or cancellation before continuing.
products:
  - Revenue Cloud
release: "264"
---
# Dynamic Revenue Orchestrator Field Service Work Orders

Coordinate field work with fulfillment by creating work orders and waiting for completion or cancellation before continuing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Dynamic Revenue Orchestrator Field Service Work Order Automation is the Order Orchestration bundle for products that need installation, on-site service, or field maintenance. A fulfillment step creates a work order from the fulfillment order line item. The plan pauses until that work order is completed or canceled, and then fulfillment continues.

The bundle installation loads the Create Field Service Work Orders workspace, the Work Order Fulfillment step group, and two steps: Create Work Order and Wait for Work Order Completion. The default work type name is Installation, and the default priority is High.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Install and evaluate the bundle in a sandbox. Add the step group only to fulfillment plans for products that need field work.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example A hardware order reaches the Create Work Order step. The flow creates an Installation work order at High priority and sets Field Service Status to In Progress. When the technician completes the work order, the status updates and the fulfillment plan continues.

- **[Field Service Work Order Components](https://help.salesforce.com/s/articleView?id=ind.rev_acc_field_service_components.htm&release=264.0.0&type=5)**  
    Review the flow, permission set, fields, and fulfillment steps installed with the Field Service work order bundle.
- **[Prepare Field Service Work Order Fulfillment](https://help.salesforce.com/s/articleView?id=ind.rev_acc_prepare_field_service.htm&release=264.0.0&type=5)**  
    Assign the Connect Fulfillment to Field Service permission set, confirm the work type and price book entries, and add the step group to products that need field work.