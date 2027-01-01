---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f75cb67fca3362ecd39614fd3b2fbc4ab53b5900948dc2196955aa5f6377b4d4
title: DRO for Order Management Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_dro_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_dro_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6532bb6c6eada864e8b7dd5f9f28665ab9388b5da564623aed8e6ccbc31ebcc6
description: Before you can use DRO with Order Management, enable the feature, clone the necessary flows, and set up Revenue Cloud DRO.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# DRO for Order Management Prerequisites

Before you can use DRO with Order Management, enable the feature, clone the necessary flows, and set up Revenue Cloud DRO.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Make sure you have the necessary licenses enabled:

- Order Management Growth license
- Revenue Cloud RevenueLifecycleManagementAddOn license
- DROAddOn license

Navigate to **Setup** | **Feature Settings** | **Dynamic Revenue Orchestrator** | **Dynamic Revenue Orchestrator Settings**. Enable **Dynamic Revenue Orchestrator** and **In-flight Amendments**.

[Assign permission sets](https://help.salesforce.com/s/articleView?id=ind.dro_permission_sets_in_dynamic_revenue_orchestrator.htm&type=5&language=en_US) based on personas.

[Clone and activate](https://help.salesforce.com/s/articleView?id=commerce.om_flow_copy.htm&type=5&language=en_US) these flows:

- Decomposition Flow
- Freeze Orchestration Plan Flow
- Unfreeze Plan Flow
- DRO Cancel Item
- DRO Return Item
- DRO Return Item RMA

If you have already cloned these flows and made any modifications, the new clone won’t contain your customizations.

Navigate to **Setup** | **Object Manager**. Make the following additions:

- Order Item Summary: Add QuantityOrchestrated and QuantitySubmittedForDro.
- Order Summary Object: Add OrchestrationSbmsStatus and FulfillmentPlan.
- Order Summary Page Layout: Add the Decomposition Viewer LWC component.

Set up DRO for Revenue Cloud.

- [Create Custom Context Definition and Map Business Objects](https://help.salesforce.com/s/articleView?id=ind.dro_create_custom_context_definition_and_map_business_objects.htm&type=5&language=en_US)
- [Map Custom Context Definition with Sales Transaction](https://help.salesforce.com/s/articleView?id=ind.dro_associate_custom_context_definition_with_sales_transaction_attribute.htm&type=5&language=en_US)
- [Configure Procedure Plan Definition for Business Process Orchestration](https://help.salesforce.com/s/articleView?id=ind.dro_configure_procedure_plan_definition_for_business_process_orchestration.htm&type=5&language=en_US)

[Configure DRO to pause at status changes](https://help.salesforce.com/s/articleView?id=commerce.om_configure_dro_pause_steps.htm&release=264.0.0&type=5 "Coordinate fulfillment between Dynamic Revenue Orchestrator (DRO) and Order Management by configuring pause steps that wait for specific Order Management milestones. For example, pause fulfillment until all ordered items are delivered.").

- Configure optional DRO setup.
- [Design Your Order Decomposition](https://help.salesforce.com/s/articleView?id=ind.dro_design_time_decomposition.htm&type=5&language=en_US)
- [Design Your Order Orchestration](https://help.salesforce.com/s/articleView?id=ind.dro_design_time_orchestration.htm&type=5&language=en_US)

#### See Also

- [Dynamic Revenue Orchestration with Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_dro_order_management.htm&release=264.0.0&type=5 "Use the Dynamic Revenue Orchestrator (DRO) with Order Management to manage orders containing both physical products and digital services. With DRO and Order Management, customer service reps (CSRs) can see physical logistics and digital orchestration in one order summary, without switching between systems.")