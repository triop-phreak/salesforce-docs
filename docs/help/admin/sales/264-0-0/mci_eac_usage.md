---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2f941e0fb2227298bdfcc39adc35a2c5c9902cc91d57c81759511a85ca76adf
title: Reset and Turn Off Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_eac_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_eac_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ad81e9b0af646f54cdbb6690449b6cecb886dd85141c635662d3541f85ebc25
description: If you set up Einstein Activity Capture with global authorization, reset and turn it off before you turn on Momentum. Momentum and Einstein Activity Capture can run in the same org only when your Google Workspace or Microsoft 365 account connects to Salesforce through user authorization.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Reset and Turn Off Einstein Activity Capture

If you set up Einstein Activity Capture with global authorization, reset and turn it off before you turn on Momentum. Momentum and Einstein Activity Capture can run in the same org only when your Google Workspace or Microsoft 365 account connects to Salesforce through user authorization.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Momentum data capture is limited to users assigned a Momentum permission set. This number can be smaller than the number of users who currently use Einstein Activity Capture.

Momentum and Einstein Activity Capture (EAC) both sync events and capture email, but they handle some data differently. See [Understand the Differences Between Einstein Activity Capture and Momentum Capture](https://help.salesforce.com/s/articleView?id=sales.mci_whats_different_from_eac.htm&release=264.0.0&type=5 "Move some users to Momentum without turning off Einstein Activity Capture, but first review the differences and share information with users so they know what to expect. Einstein Activity Capture and Momentum both sync events and capture email, but they aren’t identical. When users move to Momentum, data capture pauses until they reconnect their Google or Microsoft account to Salesforce. Also, some Einstein Activity Capture features aren’t available in Momentum."). Before you move from EAC to Momentum, evaluate your org and user needs to make sure that your team is ready to transition.

1. From Setup, use the Quick Find box to find and select **Einstein Activity Capture**.
2. Select **Settings**.
3. On the Summary tab, from the dropdown menu, select **Reset Einstein Activity Capture**.
    
    ![Reset Einstein Activity Capture on the Summary tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_eac_usage_eac_reset.png)
4. On the Settings tab, turn off Einstein Activity Capture.
    
    ![Turn off Einstein Activity Capture on the Settings tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_eac_usage_eac_turn_off.png)

After you turn off Einstein Activity Capture, [turn on Momentum](https://help.salesforce.com/s/articleView?id=sales.mci_turn_on.htm&release=264.0.0&type=5 "Review the account requirements and complete the prerequisites that apply to your org, then turn on Momentum Capture.").

For help with turning off EAC or with deleting any previously connected data sources, [contact Salesforce Customer Support](https://help.salesforce.com/s/articleView?id=005167035&type=1&language=en_US).