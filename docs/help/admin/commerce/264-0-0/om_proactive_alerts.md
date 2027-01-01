---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02a224e11683009c5d425591245aa0c62efb4ef38b18b983a58ab6e72844aceb
title: Agentforce Proactive Fulfillment Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_proactive_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_proactive_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f130a094e978f63454bf7269528baae10e41bef92c71046b6a305ca29bbb736
description: Stay ahead of supply chain volatility by transforming insights from the Analytics Dashboard into actionable recommendations. Agentforce continuously monitors fulfillment orders and triggers proactive alerts when it detects fulfillment risks by evaluating real-time disruptions like weather alerts and operational inefficiencies, such as processing delays, workflow or lay out issues. Use these recommendations to trigger autolaunched flows so that Agentforce can temporarily exclude specific locations and reroute existing allocated orders or update the processing time of slower locations to mitigate delays before they affect the customer experience.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Agentforce Proactive Fulfillment Alerts

Stay ahead of supply chain volatility by transforming insights from the Analytics Dashboard into actionable recommendations. Agentforce continuously monitors fulfillment orders and triggers proactive alerts when it detects fulfillment risks by evaluating real-time disruptions like weather alerts and operational inefficiencies, such as processing delays, workflow or lay out issues. Use these recommendations to trigger autolaunched flows so that Agentforce can temporarily exclude specific locations and reroute existing allocated orders or update the processing time of slower locations to mitigate delays before they affect the customer experience.

### Required Editions

To help you manage fulfillment operations based on weather conditions, Agentforce integrates with the National Weather Service (NWS). When you use this feature, Agentforce shares your data with the NWS to retrieve weather alerts. Agentforce then uses this information to recommend or trigger actions in Order Management.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- To use Agentforce Order Management, your data streams must connect to Data 360, Data 360 permissions sets, and Order Management. See [Turn on Data 360,](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US) [Data 360 Standard Permission Sets](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_userpermissions.htm&type=5), [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&type=5&language=en_US).
- Review the necessary data stream setup. See [Order Management Analytics](https://help.salesforce.com/s/articleView?id=commerce.om_analytics_overview.htm&type=5&language=en_US).
- Create data streams between Order Management and Data 360 using data kits. See [Share Data Using Order Management File-Based Data Kits](https://help.salesforce.com/s/articleView?id=commerce.om_share_data_using_om_data_kits.htm&type=5&language=en_US).
- From Setup, in the Quick Find box, enter Omnichannel Inventory, and then enable Omnichannel Inventory.. See [Omnichannel Inventory Implementation](https://help.salesforce.com/s/articleView?id=commerce.inv_omnichannel_inventory_implementation_guide.htm&type=5&language=en_US)
- Create data streams between Omnichannel Inventory (OCI) and Data 36 using data kits. See [Share Data Using Omnichannel Inventory File-Based Data Kits](https://help.salesforce.com/s/articleView?id=commerce.inv_share_data_using_oci_data_kits.htm&type=5&language=en_US).
- In addition to Agentforce, your org needs the Agentforce Employee add-on liciense. To add it, contact your Salesforce Account Executive.

## Set Up Agentforce Order Routing

Follow the steps below to set up Agentforce Order Routing.

1. Enable Einstein Generative AI and Agentforce.
    1. From Setup, in the Quick Find box, enter and select **Einstein Setup**.
        
        If you can’t find Einstein Setup, make sure that your org meets the prerequisites for generative AI features. For more information, contact your Salesforce Account Executive.
    2. Turn on **Einstein**.
    3. From Setup, in the Quick Find box, enter and select **Agentforce Agents**.
    4. Turn on **Agentforce**.
2. Configure the Order Routing agent.
    1. From Setup, in the Quick Find box, enter and select **Agentforce Agents**.
    2. Click **New Agent**.
    3. Select the **Agentforce for Order Management** template, and click **Next**.
    4. The required Subagents are preselected. Click **Next**.
    5. Name the agent, and for Company, enter Your company specializes in efficient order routing.
    6. Click **Next**.
    7. Select the language and tone for your agent's conversational responses.
    8. Click **Create**, and activate the agent.
3. Assign user access to the agent.
    1. From Setup, in the Quick Find box, enter and select **Agentforce Agents**.
    2. Select **Order Routing Agent**.
    3. From Agent Access, click **Add**.
    4. Select the Permission sets and profiles that include Agent Access. Only users with this permission set can interact with this agent.
    5. Click **Add**.

## Insights and Recommendations

Top Insights and Recommendations identified by Agentforce.

### Example Insights and Recommendations

In this example, each insight represents a unique fulfillment risk that Agentforce identifies and ranks by severity. Each card features a recommended action that dynamically changes to match the problem with the most effective mitigation action.

![Insights and Recommendation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/om_example_insights_and%20recommendations.png)

- If processing times triple in Chicago, Agentforce recommends creating a routing rule to exclude that location.
- If Agentforce identifies a consistent delay in Dallas as a calibration issue, it recommends updating the location’s estimated processing time.
- For proactive threats, such as a National Weather Service flood warning for Seattle, Agentforce suggests creating a weather-protection rule.

## Review and Respond to Proactive Alerts

Review proactive alerts and decide how to respond based on the recommendations. Agentforce identifies fulfillment inefficiencies and provides recommendations, such as updating fulfillment processing time or creating routing rules.

1. To view alerts, go to **App Launcher** | **| Order Management** | **| OM Analytics** | **| Top Insights and Recommendations** (1) .
    
    If you don’t see the Agentforce icon (2), make sure that you’ve enabled Agentforce and activated Agentforce for Order Management. See Set Up Agentforce Order Routing.
2. Review the alerts, which include action buttons based on the specific insight, and choose your action. Depending on the data, Agentforce recommends that you click **Create a Rule** or **Update** Processing Time (3).
    
    ![Top Insights and Recommendation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/om_review_alerts.png)
    
    1. To create a rule, click **Create Rule**.
    2. Select an existing rule group or create one.
    3. Converse with the agent to create the rule.
        
        ![Create Rule](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/om_create_rule.png)
    
    1. To update the processing time, click **Update**.
    2. Review the details and respond Yes.
    3. Click **Confirm** to update the order processing time.
        
        ![Update Processing Time](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/om_update_processing_time.png)