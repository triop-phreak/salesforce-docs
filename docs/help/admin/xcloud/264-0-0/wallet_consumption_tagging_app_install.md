---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12708adb36a200c60da52066616d33e521bb4c836f31051a0d779bccf182a314
title: Install the Consumption Tagging App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_consumption_tagging_app_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tagging_app_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cacc8ed46e045ca71fe2434dfb643cd1eb18a8ff4d57367b5c286c9e843f09fd
description: The Consumption Tagging app contains the required metadata and objects (data lake objects and semantic data models) for consumption tags and the Tableau Next assets for the Consumption Analytics dashboard. This Tableau Next dashboard uses billing data and standard consumption tags to provide you with granular insights, interactive visualizations, and usage forecasts.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Install the Consumption Tagging App

The Consumption Tagging app contains the required metadata and objects (data lake objects and semantic data models) for consumption tags and the Tableau Next assets for the Consumption Analytics dashboard. This Tableau Next dashboard uses billing data and standard consumption tags to provide you with granular insights, interactive visualizations, and usage forecasts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_note.png)

Note Installing the Consumption Tagging app in a sandbox or Data Cloud One companion org isn’t supported.

The Consumption Tagging app includes:

- Consumption Insights data model object (DMO)
- Consumption Insights Semantic Model (SDM) for standard consumption tags
- Consumption Insights Extended Semantic Model (SDM) for custom consumption tags (currently in pilot)
- Consumption Analytics Tableau Next workspace and dashboard assets

We recommend that you don’t delete any of the installed objects and assets, even if you don’t plan to use the associated feature.

Before you begin, see Salesforce Help: [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.") to see the permissions required to install the app. After you verify that you have the proper permissions to install the Consumption Tagging app, go to Digital Wallet setup page to begin the process.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_tip.png)

Tip As you complete the steps in setup, a green checkmark appears to indicate successful completion. If you're sure that you completed a step but don't see the checkmark, refresh the Digital Wallet setup page. After you successfully complete the prerequisite steps, the Install button becomes available.

1. From Setup, find and select **Digital Wallet**.
    
    If you don’t see the Digital Wallet setup page, be sure you’re in a Digital-Wallet-enabled production org.
2. Make sure that you have the required permissions to perform the setup and installation.
    
    Continue to the next step when you see a green checkmark (1).
3. Add the TenantEnrichedUsage Event DLO to a data space, if you haven't already.
    
    A data space acts as a logical partition or container for data, models, and features. The TenantEnrichedUsageEvent DLO contains the billing metrics and standard consumption tags that provide the data for the visualizations. After you complete this step, you're ready to install the app (2).
    
    ![The Digital Wallet setup page with the prerequisites successfully completed as indicated by green checkmarks. The Install button is now enabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-dw-setup-prereqs.png)
4. Click **Install** to install the Consumption Tagging app.
    
    If you know that the TenantEnrichedUsageEvent DLO is added to the correct data space, but you see a warning message that you can’t load it, then the likely issues are either:
    
    - The Digital Wallet app isn’t functioning properly, or
    - You don’t have access to the TenantEnrichedUsage Event DLO due to your Data 360 Governance policy.
    
    See “Issue: You Can’t Install the Consumption Tagging App” in Salesforce Help: [Troubleshoot Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_troubleshoot.htm&release=264.0.0&type=5 "Find solutions and guidance for common issues you can encounter when using Digital Wallet and its associated features.") for details.
5. Select the data space to install the Consumption Tagging app metadata and objects, then click **OK**.
    
    Be sure to select a data space that contains the TenantEnrichedUsageEvent DLO.

Next: assign users the appropriate license and permissions to view the Consumption Analytics dashboard. See [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.") for details.

- **[Reinstall the Consumption Tagging App If the Installation Fails](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tagging_app_failure_reinstall.htm&release=264.0.0&type=5)**  
    If the app installation fails, you see a red error toast on the Setup page. You must delete the failed installation of the Consumption Tagging app before you attempt to install it again.
- **[(Optional) View the Consumption Tagging App Installation Artifacts](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tagging_app_verify.htm&release=264.0.0&type=5)**  
    The Digital Wallet setup page indicates when you have successfully installed the Consumption Tagging app. However, you can optionally dig deeper to verify that the metadata, objects, and Tableau Next assets were installed, and where you can see them.

#### See Also

- [TenantEnrichedUsageEvent Data Lake Object](https://help.salesforce.com/s/articleView?id=xcloud.wallet_teue_reference.htm&release=264.0.0&type=5 "The TenantEnrichedUsageEvent Data Lake Object (DLO) is an enriched version of the TenantBillingUsageEvent DLO, specifically created and optimzed for consumption reporting. In addition to capturing raw usage data, it contains standard consumption tags that provide metadata alongside billing usage to enable further slicing and dicing for more advanced insights. This DLO fuels the data provided in the Digital Wallet out-the-box-reports and dashboards, and enables you to build your own custom reports. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.")
- [_Salesforce Help_: Data 360 Standard Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&language=en_US)
- [_Salesforce Help_: Tableau Next Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&language=en_US)
- [_Salesforce Help_: Manage Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&language=en_US)
- [_Salesforce Help_: Data Governance and Security](https://help.salesforce.com/s/articleView?id=data.c360_a_data_governance.htm&language=en_US)