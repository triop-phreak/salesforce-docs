---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af568535eb3e0c5ae4aad21f926013239c6ccddc0f2baacab1d5b7dd544b48a0
title: Change a Consumption Threshold for a Specific Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_change_threshold_specific_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_change_threshold_specific_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f7485ad767ec3a8b4a86857f40af4a430076364bdd0b5c11c2d7e6b881f837a
description: Learn how to configure the Digital Wallet Consumption Threshold Alerts flow to only send notifications when a specific card reach a certain usage threshold.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Change a Consumption Threshold for a Specific Card

Learn how to configure the Digital Wallet Consumption Threshold Alerts flow to only send notifications when a specific card reach a certain usage threshold.

## Find the Card Definition Developer Name

1. Click View Consumption Details for the desired card.
2. In the page URL, look for c\_\_card=YourCardDefinitionDeveloperName. See an example below.
3. Now follow the instructions in Assign a New Decision Outcome and Conditions.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_example.png)

Example

In the URL below, the card definition developer name is PlatformServicesCard:

`https://myorg.lightning.force-com/standard-ConsumptionCards?c__view=cardDetail&c__card=PlatformServicesCard&c__env=Production&c__model=PrePurchased`

## Assign a New Decision Outcome and Conditions

1. Ensure that you complete the steps above in Find the Card Definition Developer Name.
2. Create a new flow with the Consumption Threshold Alerts template or open an existing Consumption Threshold Alerts flow to edit it.
3. With the flow open, click the Check Card Conditions element in the flow itself or click the element in the toolbox in the side panel to edit it.
4. Create a new decision outcome. Give it a name based on the type of card you’re targeting, such as "Data Cloud Card." Salesforce recommends that you don't remove the existing decision paths.
5. In the Order Outcome sidebar, move the new decision outcome above the existing ones. This gives it the highest priority.
6. In the Outcome Details pane, add conditions to check for the desired card definition developer name.
    
    1. Set Resource to Current Item from Loop Cards > cardDefinitionDeveloperName.
    2. Set Operator to Equals.
    3. Set Value to the single card definition developer name.
    4. Repeat for each card you wish to target. If you’re adding more than one condition, you’ll need to change Condition Requirements to Execute Outcome to Any Condition is Met (OR).
    5. Return to the main Flow Builder pane.
    
    ![Shows steps 4, 5, and 6](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-alerts-threshold-one-card-step-4-5-6-2025-01-22.png)
7. Add an assignment element to your new decision branch. This will be used to set the AlertTriggerType variable.
    1. Click the + under your new decision branch. Select the Assignment element type.
    2. In the edit pane, go to Set Variable Values.
    3. Set Resource to AlertTriggerType.
    4. Set Operator to Equals.
    5. Set Value to the desired AlertTriggerType.
        
        If you want to send an alert when a percentage of the consumption card has been consumed, such as 60%, use the AlertTriggerType\_ThresholdPercent constant.
        
        If you want to send an alert when a raw consumption value has been reached, such as 100,000 credits, use the AlertTriggerType\_ThresholdUnits constant.
    6. Name the element appropriately.
8. Add another assignment element immediately following the one you just created.
    1. Click the + under your previous assignment element.
    2. Select the Assignment element type.
    3. In the edit pane, go to Set Variable Values.
    4. Set Resource to ThresholdValues.
    5. Set Operator to Add.
    6. For Value, enter the desired threshold value to alert on, as an integer.
    7. Repeat for as many thresholds as you wish to add.
    8. Name the element appropriately. See an example below of a flow with a new decision branch added.
        
        ![View of the completed flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-alerts-threshold-one-card-completed-2025-01-22.png)
9. To keep your changes, click **Save**.
    
    The original flow template stays the same.
10. To start notifications, click **Activate**.