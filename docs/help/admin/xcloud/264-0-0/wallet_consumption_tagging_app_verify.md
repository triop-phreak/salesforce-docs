---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d9856f63a1686969470f569157ddd6f13946b374f2cdf5363610d3f7f4227fc
title: (Optional) View the Consumption Tagging App Installation Artifacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_consumption_tagging_app_verify.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tagging_app_verify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 287c86a222dcb1d380589a74e4794ca616905b8a4293491a57e6c702d5c6331f
description: The Digital Wallet setup page indicates when you have successfully installed the Consumption Tagging app. However, you can optionally dig deeper to verify that the metadata, objects, and Tableau Next assets were installed, and where you can see them.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# (Optional) View the Consumption Tagging App Installation Artifacts

The Digital Wallet setup page indicates when you have successfully installed the Consumption Tagging app. However, you can optionally dig deeper to verify that the metadata, objects, and Tableau Next assets were installed, and where you can see them.

## View Installation Status in App Hub

A green check mark in the Digital Wallet setup page indicates that you successfully installed the Consumption Tagging app. App Hub provides the status of the app installation: `Success` or `Failed`. In this example, you can see that the Consumption Tagging app installation was successful.

From Setup, find and select **App Hub**.

![App Hub indicates that the installation of the Digital Wallet Consumption Tagging app was successful.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-app-hub-success.png)

If the installation fails, you can view details in a log file in App Install History. See [Reinstall the Consumption Tagging App If the Installation Fails](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tagging_app_failure_reinstall.htm&release=264.0.0&type=5 "If the app installation fails, you see a red error toast on the Setup page. You must delete the failed installation of the Consumption Tagging app before you attempt to install it again.") for details.

## View Installation Artifacts in App Install History

Make sure that all the objects, metadata, data model objects (DMOs), and semantic data models (SDMs) were installed correctly.

From Setup, find and select **App Install History**.

![App Install History enables you to click the App Name to view that the metadata and objects were installed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-app-install-history.png)

If you view the installation details, sometimes, you see a warning for the `readiness_dataspace_query_dmo` task that begins with `404 NOT_FOUND`. You can safely ignore this warning. The installer is checking to make sure that you don’t already have the Consumption Insights DMO installed.

![The install history shows a warning message, 404 NOT\_FOUND, which you can safely ignore.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-app-install-history-dmo-warning.png)

## View the Semantic Data Models (SDMs) in Data 360

In the Data 360 Semantic Layer tab, you can see the two SDMs that the Consumption Tagging app installs.

![In Data 360, the Semantic Layer tab enables you to view the SDMs that were installed as part of the Consumption Tagging app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-consumption-tagging-app-sdms.png)