---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 722948152e203495889132bb821687a317ab9b2d4fa73813186ef77b0b651f8c
title: Turn Off Lightning Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_lightning_sync_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_lightning_sync_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d58d84e99f5e94777aa88dd26429a3e007d7a71826b3e669ad247268cc4ca9db
description: Momentum is incompatible with Lightning Sync. Because Salesforce uses the same infrastructure to sync events in both Momentum and Lightning sync, they can’t operate simultaneously. If Lightning Sync is enabled in your org, turn off and delete it before using Momentum. This process deletes all Lightning Sync configurations and data. It can take a few minutes and up to several hours to complete. When the process is completed, you can set up Momentum.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Turn Off Lightning Sync

Momentum is incompatible with Lightning Sync. Because Salesforce uses the same infrastructure to sync events in both Momentum and Lightning sync, they can’t operate simultaneously. If Lightning Sync is enabled in your org, turn off and delete it before using Momentum. This process deletes all Lightning Sync configurations and data. It can take a few minutes and up to several hours to complete. When the process is completed, you can set up Momentum.

If you need help to turn off or delete Lightning Sync, contact [Salesforce Customer Support](https://help.salesforce.com/s/articleView?id=005167035&type=1&language=en_US).

1. From Setup, in the Quick Find box, enter Sync.
2. Select the integration that you use, either Outlook or Gmail. Confirm that Lightning Sync is turned on. If it’s not, turn it on.
    
    ![Lightning Sync is enabled in Setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_ls_turn_on.png)
3. In Setup, open the settings for the integration that you don’t use.
    - If you use Lightning Sync for Microsoft Outlook, select **Gmail Integration**.
    - If you use Lightning Sync for Gmail, select **Outlook Integration**.
4. Turn on **Lightning Sync**.
5. When prompted, click **Delete**.
    
    If you don’t see this window, walk through the Lightning Sync setup fields in the previous step using minimal and fake data.
    
    ![Click Delete to turn off Lightning Sync.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_ls_delete.png)

#### See Also

- [About Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)
- [Data Services Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US)
- [Reset Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_setup_reset.htm&type=5&language=en_US)
- [Connect Your Email and Calendar to Salesforce with Einstein Activity Capture or Inbox](https://help.salesforce.com/s/articleView?id=sales.aac_connect_additional_accounts.htm&type=5&language=en_US)