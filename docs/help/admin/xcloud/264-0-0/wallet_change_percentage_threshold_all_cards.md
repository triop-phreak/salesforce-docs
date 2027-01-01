---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13b5711ec9b3b59623976c88b25eb788415b71da5dea299b0578d87c62ec1201
title: Change a Percentage Threshold for all Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_change_percentage_threshold_all_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_change_percentage_threshold_all_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57c57f43da6f1083a78c6b3d175e772f38eecf6f269b370e078a283054e7b183
description: Learn how to change a usage threshold your org has to reach before the Consumption Threshold Alerts flow sends notifications.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Change a Percentage Threshold for all Cards

Learn how to change a usage threshold your org has to reach before the Consumption Threshold Alerts flow sends notifications.

1. Create a new flow with the Consumption Threshold Alert template or open an existing Consumption Threshold Alerts flow to edit it.
2. With flow open, click the Assign Thresholds element in the flow itself or click the element from the toolbox in the side panel to edit it.
3. When the edit pane opens, find the Set Variable Values section.
4. To remove a threshold, click the trash icon at the end of the row. Salesforce recommends that you don't remove the 100% threshold. Removing that thresholds means you won't be notified if you exceed 100% of your entitlements on any consumption cards.
5. To add a threshold, add a new assignment row.
    1. Click **Add Assignment**.
    2. For Variable, select **ThresholdValues**.
    3. For Operator, select **Add**.
    4. For Value, enter the desired threshold value to alert on, as an integer. For example, enter 50 if you would like to receive a 50% alert.
6. To keep your changes, click **Save**. The original flow template stays the same.
7. To start notifications, click **Activate**.
    
    ![View of flow with steps 2-7 highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-alerts-flow-threshold-change-all-cards-2025-03-17.png)