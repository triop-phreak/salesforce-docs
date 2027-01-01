---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f94efd275a9ebd1c40c30696bf2c62346e15de75b00a85316421ab42cc0e4e8
title: Salesforce Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_om_order_managment.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_om_order_managment.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 840ea4d8866492cee6f66823affcdf9973bd0432be9176c2ee8b73f7bb71c72f
description: Modify and customize routing logic through agents and UI-based rule groups. Receive tailored suggestions for your org from the Order Management agent. Provide more accurate delivery estimations to more users.
products:
  - Cross Cloud
release: "262"
---
# Salesforce Order Management

Modify and customize routing logic through agents and UI-based rule groups. Receive tailored suggestions for your org from the Order Management agent. Provide more accurate delivery estimations to more users.

- **[Salesforce Order Management Features Released Monthly](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_om_monthly.htm&release=262.0.0&type=5)**  
    The Summer ’26 release includes updates happening from April through July 2026. See the Spring ’26 Release Notes for previous months.
- **[Agentforce for Salesforce Order Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_om_agentforce.htm&release=262.0.0&type=5)**  
    Use the Order Management agent to temporarily exclude fulfillment locations from routing.
- **[Chatter is Turned Off by Default on New Orgs](https://help.salesforce.com/s/articleView?id=release-notes.rn_om_chatter_turned_off_new_orgs.htm&release=262.0.0&type=5)**  
    Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter.
- **[Mitigate Supply Chain Issues with Proactive Fulfillment Alerts](https://help.salesforce.com/s/articleView?id=release-notes.rn_om_proactive_alerts.htm&release=262.0.0&type=5)**  
    Manage supply chain disruptions before they impact your customers. Agentforce continuously monitors your orders to flag at-risk locations so that you can intervene early. Get recommended changes to your order routing logic to help fix the root causes of order disruption. With proactive alerts, reduce last-minute fixes, save your reps’ time on exception handling, and protect your customer delivery promises.
- **[Manage Order Routing Logic with UI-Based Rules](https://help.salesforce.com/s/articleView?id=release-notes.rn_om_manage_routing_logic_through_rules.htm&release=262.0.0&type=5)**  
    Update routing and fulfillment logic directly in the UI and reduce lengthy, manual updates in Salesforce Flow. Create a rule group and add either custom rules or preconfigured rules: inventory availability, location proximity, overstock, and split optimization. Add weights to the rules in your group for greater routing customization.
- **[Use Custom Routing Rule Logic for Delivery Estimations](https://help.salesforce.com/s/articleView?id=release-notes.rn_om_delivery_estimation_routing_rules.htm&release=262.0.0&type=5)**  
    Provide customers with more accurate delivery estimations by using your store’s custom routing logic to calculate estimation. Assign a routing rule group as the routing logic, and delivery estimations use that logic when determining the shipping time.
- **[Modify Routing Logic with Custom Weighted Rules](https://help.salesforce.com/s/articleView?id=release-notes.rn_om_custom_weighted_rules.htm&release=262.0.0&type=5)**  
    Create custom weighted rules to refine routing logic. Custom weighted rules score locations based on standard and custom objects.
- **[Get Insight into Order Routing](https://help.salesforce.com/s/articleView?id=release-notes.rn_om_routing_explainer.htm&release=262.0.0&type=5)**  
    View the details of order routing and location selection on the new Routing Explanation panel of the fulfillment order page. The explanation panel provides a breakdown of a location’s scores and why it was selected.
- **[Avoid Markdowns by Routing Orders to At-Risk Locations](https://help.salesforce.com/s/articleView?id=release-notes.rn_om_markdown_avoidance.htm&release=262.0.0&type=5)**  
    Create markdown avoidance routing rules to prioritize products from locations that face upcoming markdowns.
- **[Compare Simulations of Routing Rule Groups to Optimize Fulfillment](https://help.salesforce.com/s/articleView?id=release-notes.rn_om_simulation.htm&release=262.0.0&type=5)**  
    Simulate how your order history would’ve performed under the conditions of a different rule group, and compare that simulation to the actual order routing. Run multiple simulations to compare various routing groups, and use the simulated data to choose the rule group that performs best.
- **[Manage Physical and Digital Products in a Unified Order View](https://help.salesforce.com/s/articleView?id=release-notes.rn_om_manage_physical_and_digital_products_in_a_unified_order_view.htm&release=262.0.0&type=5)**  
    Bring physical logistics and digital orchestration together in one order summary by integrating Order Management with Dynamic Revenue Orchestrator (DRO). Your service agents and fulfillment teams can track fulfillment for orders that contain physical items and digital line items without switching systems.
- **[Cancel and Return Orders Without Disrupting Fulfillment Plans](https://help.salesforce.com/s/articleView?id=release-notes.rn_om_cancel_and_return_orders.htm&release=262.0.0&type=5)**  
    Cancel digital items or return physical items from your orchestrated orders while keeping fulfillment plans intact. With new flows for Order Management, you can freeze a plan, cancel digital line items that haven't reached the point of no return, and process returns for physical items. After reconciliation, the plan is automatically updated and unfrozen. If you abandon a cancellation midway, use the unfreeze flow to recover and resume normal operations.
- **[Expand Region and Shipment Coverage for Delivery Estimations](https://help.salesforce.com/s/articleView?id=release-notes.rn_om_expanded_delivery_estimations.htm&release=262.0.0&type=5)**  
    You can now provide delivery estimations for customers in the UK and Canada. We’ve also added Royal Mail and Canada Post to the list of supported carriers.
- **[Improve Delivery Estimation Accuracy by Using Processing Times](https://help.salesforce.com/s/articleView?id=release-notes.rn_om_processing_times.htm&release=262.0.0&type=5)**  
    Create location-specific or item-specific processing times to more accurately predict how long it takes to fulfill an order.
- **[Configure Paths on the Return Order and Shipment Objects](https://help.salesforce.com/s/articleView?id=release-notes.rn_om_add_paths_return_shipment.htm&release=262.0.0&type=5)**  
    Configure a path on the bottom of the Return Order and Shipment objects so that customer service reps can track the progress of a task.
- **[Set the Reserved at Location Field in Standard Reports](https://help.salesforce.com/s/articleView?id=release-notes.rn_om_add_reserved_location_to_reports.htm&release=262.0.0&type=5)**  
    The option to set Reserved at Location is supported on all standard reports.
- **[New Invocable Actions](https://help.salesforce.com/s/articleView?id=release-notes.rn_om_new_invocable_actions.htm&release=262.0.0&type=5)**  
    Use new invocable actions for Salesforce Order Management.