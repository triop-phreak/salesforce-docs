---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5007d578cdcb3145b1825f6ec707d4fde6b95481cc01c32004fa2bfba5bb579
title: Explore the Consumer Goods Setup Assistant (Base Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_setup_assistant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_setup_assistant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f0aa058e7acc3a892b4b0a632cdfcba99a87ee7e4850f18df511bb5921f6f83
description: The Consumer Goods app includes a Consumer Goods Setup Assistant tool that you can use to perform key setup tasks. Alternatively, you can perform these tasks from Setup and object tabs in the Consumer Goods app.
products:
  - Consumer Goods
release: "264"
---
# Explore the Consumer Goods Setup Assistant (Base Model)

The Consumer Goods app includes a Consumer Goods Setup Assistant tool that you can use to perform key setup tasks. Alternatively, you can perform these tasks from Setup and object tabs in the Consumer Goods app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_warning.png)

Warning The Consumer Goods Setup Assistant isn’t supported on the Salesforce mobile app. Attempts to use the assistant on the mobile app can result in exceptions.

If the Consumer Goods Setup Assistant tab doesn’t appear on the Consumer Goods app navigation bar, manually add the tab.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important The Consumer Goods Setup Assistant is recommended for admin users. Before enabling the Consumer Goods Setup Assistant tab for non-admin users, grant them the object access necessary to create and edit Consumer Goods objects. Also make sure that non-admin users understand that they can’t set up permissions.

1. From Setup, in the Quick Find box, enter App Manager, and then select **App Manager**.
2. On the Lightning Experience App Manager Setup page, edit the Consumer Goods app.
3. Select **Navigation Items**.
4. Move **Consumer Goods Setup Assistant** to **Selected Items**, and then save your changes.
5. From the App Launcher, find and open the Consumer Goods app.
6. Select the Consumer Goods Setup Assistant tab.
    
    If you don’t see the Consumer Goods Setup Assistant tab, enable it for your profile.
    
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click the profile that you want to update.
    3. Under Tab Settings, for Consumer Goods Setup Assistant, select **Default On**, and then save your changes.