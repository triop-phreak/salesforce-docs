---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e350356e7d433db08dd7890ae0201030486f36d0b961496beaa0ab68a77c0fc
title: Simulate Fulfillment Outcomes for Routing Rule Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_routing_simulation.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_routing_simulation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c66d296eeff4dd18533c8d5f5d2aca1cde1fd76031cbe0e4c26b28993bfdb728
description: Analyze routing rule group performance by simulating how your historical orders would’ve been routed under the conditions of different rule groups. The simulation shows the average fulfillment time, how often fulfillment orders split, and the percent of orders that were successfully routed. It then compares those metrics to how the orders were actually routed.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Simulate Fulfillment Outcomes for Routing Rule Groups

Analyze routing rule group performance by simulating how your historical orders would’ve been routed under the conditions of different rule groups. The simulation shows the average fulfillment time, how often fulfillment orders split, and the percent of orders that were successfully routed. It then compares those metrics to how the orders were actually routed.

You can only run one simulation at a time. However, after you run a simulation, the simulation data remains in a tab, so you can compare multiple simulations.

1. In the Rule Management tab of Order Fulfillment Setup, open the Simulation tab.
2. Select a rule group to simulate data for.
3. Select whether the simulation uses the draft or live version of the group.
4. Set a data window. The data window determines what historical orders are simulated under the conditions of your rule group.
5. Click **Simulate**. Simulations can take a while to run, so refresh the page periodically to update the status.
    
    The simulation appears, showing how the historical data would have routed if it used the selected rule group. Compare this data alongside the routing that actually occurred. The simulation also shows the weight of each rule in the rule group and which fulfillment locations would’ve been selected.