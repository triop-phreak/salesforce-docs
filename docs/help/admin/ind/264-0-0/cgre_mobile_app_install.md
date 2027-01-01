---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 907998f8153b6ec071cd567ffd44807565d8d931c5af46ce678a9ccc67d48aa6
title: Install the Consumer Goods Cloud Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23ac8049fd537ddfc0b1403fba767fda3c19d88976839484fc742306eb7c0cd3
description: You can install the Consumer Goods Cloud mobile app on iOS and Android tablets.
products:
  - Consumer Goods
release: "264"
---
# Install the Consumer Goods Cloud Mobile App

You can install the Consumer Goods Cloud mobile app on iOS and Android tablets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To install the CG mobile app | CGCloud Sales User OR CGCloud Retail Sales User |

1. Find and download Consumer Goods from the App Store or Google Play Store, depending on your device.
2. If your admin has set up a custom connected app, follow these steps.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_important.png)
    
    Important For sandbox login, the administrator’s QR code must include the custom domain name. Even if you have the consumer key, you still need the custom domain name during login.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_important.png)
    
    Important Use the my.salesforce.com host format on iOS and Android. The lightning.force.com format isn’t supported and causes an authentication error. For example, change https://ability-ability-387-dev-ed.scratch.lightning.force.com to https://ability-ability-387-dev-ed.scratch.my.salesforce.com.
    
    1. Get the QR code from the admin.
    2. Restart the app by scanning the QR code.
    3. Enter your username and password.
3. To log in to a production org, follow these steps.
    1. On the Log In page, enter your username and password.
    2. Tap **Log In**.
4. To log in to a sandbox on an iOS device, follow these steps.
    1. On the Log In page, tap ![Gear icon opens the list of server connections configured in the app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/cg_offline_mobile_app_sdk_login_gear.png).
    2. In Choose Connection, tap **Sandbox**.
    3. Enter your user ID and password.
    4. Tap **Log In to Sandbox**.
5. To log in to a sandbox on an Android device, follow these steps.
    1. On the Log In page, tap the vertical ellipsis icon to open the list of server connections configured in the app.
    2. Tap **Change Server**.
    3. In Change Server, select **Sandbox**.
    4. Enter your user ID and password.
    5. Tap **Log In to Sandbox**.
6. To log in to a custom domain on an iOS device, follow these steps.
    1. On the Log In page, tap ![Gear icon opens the list of server connections configured in the app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/cg_offline_mobile_app_sdk_login_gear.png).
    2. In Choose Connection, tap ![Plus icon adds a server connection.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/cg_offline_mobile_app_sdk_login_plus.png).
    3. In Add Connection, enter the host URL.
    4. If needed, provide a label for the new connection.
    5. Tap **Done** to save the connection.
    6. Enter your username and password.
    7. Tap **Log In to Sandbox**.
7. To log in to a custom domain on an Android device, follow these steps.
    1. On the Log In page, tap the vertical ellipsis icon to open the list of server connections configured in the app.
    2. Tap **Change Server**.
    3. In Change Server, select **Sandbox**.
    4. Tap **Add New Connection**.
    5. In Add Connection, provide a name for the new connection.
    6. Enter the host URL.
    7. Tap **Apply** to save the connection.
    8. Enter your username and password.
    9. Tap **Log In**.
8. After successful authentication, wait for the app content and package to download.
9. If needed, enter the security PIN.
    
    You can now access the app from your device.

If you get an error while downloading the content or the package, exit the app and try again. If the issue persists, contact your Salesforce admin.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note On the Log In page, avoid using the **Use Custom Domain** option because it's not a supported way to log in. You can still log in and use the app, but you'll be prompted to log in more times than the configured interval.