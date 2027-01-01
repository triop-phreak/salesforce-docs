---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2aa1138224e5f686bfe57003758252ac77e35c9e2c8f696e7765dadfdcde5d35
title: Set Up the Consumer Goods Cloud Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_setup_cg_offline_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_setup_cg_offline_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4046bb02fd1ca886b63bdf051ecee9928a7ad9e5b04ade5dbdf0a0b5bcf5a17b
description: Field reps use Consumer Goods Cloud offline mobile app to record data while executing visits, even when they’re offline. You can customize the app by using Visual Studio based Modeler for Consumer Goods Cloud. Use the Sync Management app to configure how data gets synced with Salesforce.
products:
  - Consumer Goods
release: "264"
---
# Set Up the Consumer Goods Cloud Offline Mobile App

Field reps use Consumer Goods Cloud offline mobile app to record data while executing visits, even when they’re offline. You can customize the app by using Visual Studio based Modeler for Consumer Goods Cloud. Use the Sync Management app to configure how data gets synced with Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

From Spring’24, the Consumer Goods Cloud offline mobile app comes integrated with a default Consumer Goods Cloud connected app. For new users, after you download the CG Cloud offline mobile app from App Store or Play Store, open the app and log in with your credentials to use the app. When existing users upgrade their CG Cloud offline mobile app to Spring’24 or later, the mobile app automatically switches to the default CG Cloud connected app. You can install the CG Cloud connected app in your org and configure its security policies to let your field reps use the CG Cloud connected app. If your company prefers to continue using the company-specific or custom connected app set up in Winter’24 or earlier, share the QR code of the custom connected app with the mobile app users to relaunch the mobile app and log in. Similarly, if your company prefers to use a custom connected app in Spring’24 or later, create a custom org and share its QR code with the field reps to use it for launching the mobile app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note A user with an admin permission set can only configure the offline mobile app but not use the app.

- **[Configure Default Mobile Theme](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_add_default_theme_mobile_app.htm&release=264.0.0&type=5)**  
    Apply the standard UI theme to your Consumer Goods offline mobile app.
- **[Create a Connected App for the Consumer Goods Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_connected_apps.htm&release=264.0.0&type=5)**  
    To enable the Consumer Goods Cloud offline mobile app integrate with Salesforce via APIs, use the default connected app. From Spring’24, the CG Cloud offline mobile app comes integrated with a default Consumer Goods Cloud connected app. To switch to a company-specific or custom connected app, you can create a custom org and share its QR code with your sales reps to connect their CG Cloud offline mobile app to this custom connected app.
- **[Set the Default Visit Record Type](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_configure_record_types.htm&release=264.0.0&type=5)**  
    Configure record types to view visits from mobile devices.
- **[Configure the Distribution Reorganization Settings](https://help.salesforce.com/s/articleView?id=ind.cg_task_configure_distribution_reorg.htm&release=264.0.0&type=5)**  
    The distribution reorganization settings, together with sync rules, tracked objects, and named queries, determine the records that are shown in offline mobile devices. Typically, you create distribution reorganization settings for visits and orders.
- **[Design the Consumer Goods Cloud Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_design_cg_offline_app.htm&release=264.0.0&type=5)**  
    To design the Consumer Goods Cloud mobile app, use Visual Studio (VS) Code Based Modeler for Consumer Goods Cloud. You can customize many aspects of the app according to your requirements.
- **[Deploy Customizations to the Consumer Goods Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_deploy_cg_offline_app.htm&release=264.0.0&type=5)**  
    Create a deployment package of the customized mobile app artefacts in Visual Studio Code Based Modeler. Then, deploy this package to all users or specific users of the Consumer Goods Cloud mobile app by using the Sync Management app.
- **[Configure the Consumer Goods Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_configure_cg_offline_app.htm&release=264.0.0&type=5)**  
    You can configure the Consumer Goods Cloud offline mobile app to set up languages for translation, create picklist mappings, activate weekends in the visit calendar, and set up API keys for Google Maps. Restart the app after you change app settings or configurations.
- **[Considerations for Working with the Consumer Goods Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_considerations_cg_offline_app.htm&release=264.0.0&type=5)**  
    Know the feasible activities as part of the Base Model, how to configure address fields as part of the Enhanced Model, and functionalities that aren’t compatible on the Consumer Goods Cloud offline mobile app.

#### See Also

- [Install the Consumer Goods Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_install_off_app.htm&type=5&language=en_US)