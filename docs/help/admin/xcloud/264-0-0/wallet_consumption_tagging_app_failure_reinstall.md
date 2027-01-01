---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59a1da83360c46fbee78b7bfe5616daf0352d13287017536cfb3d34222a3eab8
title: Reinstall the Consumption Tagging App If the Installation Fails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_consumption_tagging_app_failure_reinstall.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tagging_app_failure_reinstall.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 097d524c0f19b598a42fe4444d63b385a3855a6730eebd17e336ddee8f6b3123
description: If the app installation fails, you see a red error toast on the Setup page. You must delete the failed installation of the Consumption Tagging app before you attempt to install it again.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Reinstall the Consumption Tagging App If the Installation Fails

If the app installation fails, you see a red error toast on the Setup page. You must delete the failed installation of the Consumption Tagging app before you attempt to install it again.

1. In Setup, go to the **App Install History**.
    
    If you don’t see the Digital Wallet Consumption Tagging app, use the filter to select **Next Gen App Templates**.
    
    ![Next Gen App Templates is template type on the Filters menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-app-install-history-filter.png)
2. From the row-level actions menu, view the log to understand the reasons for the failure, then resolve any issues.
    
    ![In App Install History details, select View Log from the row action menu to view a log to determine installation errors for each task.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-app-install-history-details.png)
3. In Setup, go to App Hub to delete the failed installation of the Consumption Tagging app.
    
    From the row action menu, select **Delete App**.
    
    ![App Hub indicates that the installation for the Consumption Tagging app failed, so you can delete the app from the row action menu so that you can attempt to reinstall it.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-app-hub-failed.png)
4. From Digital Wallet setup, click **Install** to restart the installation process.

After the app is successfully installed, you’re all set to view the Custom Analytics dashboard. From the App Launcher, find and select **Digital Wallet**, then select **Consumption Analytics**.