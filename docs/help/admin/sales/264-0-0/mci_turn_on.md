---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f08ee61f6f7a1b64ea4dd22d51bab2836d08d4cdd37dec0f850fa9056a52f4c8
title: Turn On Momentum Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_turn_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_turn_on.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 358a00c6efd6a7306cb4c8e405327600a9bc71c4f7724e292e90499612593d7f
description: Review the account requirements and complete the prerequisites that apply to your org, then turn on Momentum Capture.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Turn On Momentum Capture

Review the account requirements and complete the prerequisites that apply to your org, then turn on Momentum Capture.

Momentum is incompatible with any prior use of Einstein Conversation Insights.

Momentum and Einstein Activity Capture can run in the same org only if your Microsoft 365 or Google Workspace account connects to Salesforce through user authorization. If you connect through global authorization, [turn off Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.mci_eac_usage.htm&release=264.0.0&type=5 "If you set up Einstein Activity Capture with global authorization, reset and turn it off before you turn on Momentum. Momentum and Einstein Activity Capture can run in the same org only when your Google Workspace or Microsoft 365 account connects to Salesforce through user authorization.") before you turn on Momentum. To learn what changes when you add Momentum, see [Understand the Differences Between Einstein Activity Capture and Momentum Capture](https://help.salesforce.com/s/articleView?id=sales.mci_whats_different_from_eac.htm&release=264.0.0&type=5 "Move some users to Momentum without turning off Einstein Activity Capture, but first review the differences and share information with users so they know what to expect. Einstein Activity Capture and Momentum both sync events and capture email, but they aren’t identical. When users move to Momentum, data capture pauses until they reconnect their Google or Microsoft account to Salesforce. Also, some Einstein Activity Capture features aren’t available in Momentum.").

Momentum is incompatible with Lightning Sync. [Turn off Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.mci_lightning_sync_usage.htm&release=264.0.0&type=5 "Momentum is incompatible with Lightning Sync. Because Salesforce uses the same infrastructure to sync events in both Momentum and Lightning sync, they can’t operate simultaneously. If Lightning Sync is enabled in your org, turn off and delete it before using Momentum. This process deletes all Lightning Sync configurations and data. It can take a few minutes and up to several hours to complete. When the process is completed, you can set up Momentum.") before you turn on Momentum.

To review all requirements and limitations before you turn on Momentum, see [Requirements and Considerations for Momentum](https://help.salesforce.com/s/articleView?id=sales.mci_requirements.htm&release=264.0.0&type=5 "Before you set up Momentum, confirm that your org has the required external accounts and Salesforce features, and check whether any incompatible features are turned on. Momentum requires Google Workspace™ or Microsoft 365™, Data 360, and Einstein Generative AI. Momentum isn’t compatible with Einstein Conversation Insights or Lightning Sync. Momentum and Einstein Activity Capture can be turned on at the same time only if your activity platform connects to Salesforce through user authorization.").

1. From the gear icon, select **Salesforce Go**.
    
    ![From the gear icon, find and open Salesforce Go.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_setup_go.png)
2. Search for and select **Momentum Capture**.
3. In the Complete the Prerequisites section, confirm that Data 360 is turned on.
    
    If Data 360 isn’t turned on, go to Data 360 setup and click **Get Started**. Then, return to Momentum Capture.
4. If you have Einstein Activity Capture turned on, review [Understand the Differences Between Einstein Activity Capture and Momentum Capture](https://help.salesforce.com/s/articleView?id=sales.mci_whats_different_from_eac.htm&release=264.0.0&type=5 "Move some users to Momentum without turning off Einstein Activity Capture, but first review the differences and share information with users so they know what to expect. Einstein Activity Capture and Momentum both sync events and capture email, but they aren’t identical. When users move to Momentum, data capture pauses until they reconnect their Google or Microsoft account to Salesforce. Also, some Einstein Activity Capture features aren’t available in Momentum."), and acknowledge that you understand the requirements and impact to users added to Momentum.
    
    ![Check the box to confirm you’ve reviewed the differences between Momentum and Einstein Activity Capture.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_momentum_eac_together.png)
5. Turn on Momentum Capture.
    
    When you turn on Momentum Capture, Salesforce provisions your org for data capture and syncing and turns on Einstein Generative AI.
6. Review and accept the terms of service.

To continue the Momentum Capture setup, [assign users permission sets](https://help.salesforce.com/s/articleView?id=sales.mci_add_users.htm&release=264.0.0&type=5 "Assign a permission set to determine which users can sync events, capture emails, and record video calls with Momentum. These users also get access to the Momentum call library and related features. In addition to permissions, users must also have their Microsoft or Google account connected to Salesforce and be added to a configuration before they can start using Momentum."), [connect to your activity platforms](https://help.salesforce.com/s/articleView?id=sales.mci_connect_activity_platform.htm&release=264.0.0&type=5 "Connect Google Workspace™ or Microsoft 365™ to Momentum as the primary activity data provider for syncing events, emails, and videos, and select whether you or your users authorize the connection. Optionally, connect Zoom for video call recordings."), and [assign users to a configuration](https://help.salesforce.com/s/articleView?id=sales.mci_manage_configurations.htm&release=264.0.0&type=5 "Configurations determine which data is captured and how it flows between Momentum and the connected accounts for a set of users. The Default Configuration is created for you when you connect to your activity platform during Momentum setup. Add users to a Momentum configuration, or create configurations to customize event sync and email capture for different groups of users or profiles.").

If you turn off Momentum by using this setting, event sync, email capture, and video recording are paused, but your account connection to Momentum remains unchanged. If Einstein Activity Capture is also turned on, Momentum configurations become inactive, but they keep their settings and user assignments. Einstein Activity Capture stays on, and its configurations aren’t affected. After you turn Momentum back on, click **Activate & Sync** in Connect Activity Platforms to reactivate the Default Configuration. Other configurations stay inactive until you reactivate them in Manage Configurations. See [Connect Google, Microsoft, and Zoom to Momentum Capture](https://help.salesforce.com/s/articleView?id=sales.mci_connect_activity_platform.htm&release=264.0.0&type=5 "Connect Google Workspace™ or Microsoft 365™ to Momentum as the primary activity data provider for syncing events, emails, and videos, and select whether you or your users authorize the connection. Optionally, connect Zoom for video call recordings.") and [Add Users and Manage Momentum Configurations](https://help.salesforce.com/s/articleView?id=sales.mci_manage_configurations.htm&release=264.0.0&type=5 "Configurations determine which data is captured and how it flows between Momentum and the connected accounts for a set of users. The Default Configuration is created for you when you connect to your activity platform during Momentum setup. Add users to a Momentum configuration, or create configurations to customize event sync and email capture for different groups of users or profiles."). If you want to stop using Momentum, [delete the Momentum settings](https://help.salesforce.com/s/articleView?id=sales.mci_reset.htm&release=264.0.0&type=5 "To change the email and calendar account connected to Momentum, delete the settings and turn off Momentum. This option deletes all of your configurations, disconnects Zoom, stops event and email sync, and turns off Momentum. However, Einstein Generative AI remains on, and users retain their Momentum permission set assignments. You can’t undo this action.") and have all user accounts disconnected. [Contact Salesforce Customer Support](https://help.salesforce.com/s/articleView?id=005167035&type=1&language=en_US) to get access to the Momentum delete settings option.