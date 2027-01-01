---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a61805cb8fcf79cba0aa0a86aa098ef2647c392fc7426a64e7b21573a06cfab
title: Troubleshoot Digital Wallet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca6c9de21009ffcc56529cf67f9ac931878251bb143f9d266fdf61d6d1ed4dd4
description: Find solutions and guidance for common issues you can encounter when using Digital Wallet and its associated features.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Troubleshoot Digital Wallet

Find solutions and guidance for common issues you can encounter when using Digital Wallet and its associated features.

## Issue: Add Credits Button Not Visible on Flex Credits Detail Page

**Description:**You want to purchase a Flex Credits add-on. But when you view the consumption details for the Flex Credits consumption card, you don’t see the Add Credits button.

**Workaround/Solution:**To purchase a Flex Credits add-on, the org must be a Data 360 Home org and have at least one active Flex Credits pre-purchased contract. Other potential issues include:

- You don’t have access to the Your Account app.
- You aren’t assigned the Manage Billing permission.
- Your active Flex Credits contract uses a billing model other than pre-purchased.
- The Your Account app is undergoing monthly maintenance. You can confirm the maintenance window in the Your Account app.

See Salesforce Help: [Manage Your Salesforce Account](https://help.salesforce.com/s/articleView?id=xcloud.users_checkout.htm&language=en_US&type=5).

## Issue: Consumption Cards Not Visible

**Description:** You don’t see any consumption cards when you access Digital Wallet.

**Workaround/Solution:** Make sure all these requirements are met:

- You’re in a production org. Digital Wallet isn’t available in sandboxes.
- Data Cloud is enabled in your org. See Salesforce Help: [Turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US&type=5).
- If you’re a non-admin user, you’re assigned the “View Consumption” permission. See “Digital Wallet Access for Non-Admin Users” in [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.").
- Consumption Cards visibility is set to `Default On`. See “Tab Visibility for Digital Wallet Tabs” in [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.").
- You have a Data Cloud Provisioning license and not a Customer Data Platform (CDP) license. See Salesforce Help: [Data 360 Editions and Licenses](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&language=en_US&type=5).
- If you’re an Identity User, you must access Digital Wallet in the Your Account app. See “Access for Your Account Identity Users to View Consumption Cards” in [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.").

## Warning: 404 NOT\_FOUND Warning in App Install History

**Description:** After you install the Consumption Tagging app, you go to the App Install History to verify the installation. There, you see a warning for the `readiness_dataspace_query_dmo` task that begins with `404 NOT_FOUND`.

![The install history shows a warning message, 404 NOT\_FOUND, which indicates that the installer was validating that you have only one copy of the data model object (DMO).](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-app-install-history-dmo-warning.png)

**Workaround/Solution:** You can safely ignore this warning. The installer is checking to make sure that you don’t already have the Consumption Insights DMO installed.

## Issue: You Can’t Find the Digital Wallet Setup Page

**Description:** In Setup, you can’t find the Digital Wallet page.

**Workaround/Solution:** Be sure you’re in a Digital-Wallet-enabled production org. The Digital Wallet setup page isn’t available in sandboxes or Data Cloud One companion orgs.

## Issue: You Can’t Install the Consumption Tagging App

**Description:** When installing the Consumption Tagging app from the Digital Wallet setup page, you see a warning that the TenantEnrichedUsageEvent data lake object (DLO) `isn't in the selected data space or can't be loaded`. If you know that the TenantEnrichedUsageEvent DLO is added to the specified data space, this warning is likely due to:

- The Digital Wallet app isn’t functioning properly.
- You don’t have the appropriate permissions to access the TenantEnrichedUsage DLO, which is likely due to your Data 360 Governance policy.

**Workaround/Solution:** First, determine that your Digital Wallet app is functioning properly. In Digital Wallet, check to see if you can see Consumption Cards. If so, Digital Wallet is working. If not, contact Salesforce Customer Support. If you see consumption cards, it’s likely that you don’t have access to the TenantEnrichedUsageEvent DLO. See Salesforce Help: [Policy-Based Governance in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_policy_based_governance_dg.htm&language=en_US&type=5), or contact your Salesforce admin for assistance.

## Issue: View Consumption Insights by Tags Dashboard Isn’t Showing Any Data

**Description:** When you open the View Consumption Insights by Tags dashboard, none of the reports are showing any data and you see the message, `This report can no longer be edited or run. Your administrator has disabled all reports for the custom object, or its relationships have changed.`

**Workaround/Solution:** To fix the issue, delete the dashboard and reports so you can reinstall them.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_important.png)

Important Be sure to perform the steps in the documented order.

1. In the Digital Wallet org, go to **Dashboards** | **All Folders**.
2. Open the Consumption Insights by Tags folder.
    - Delete the Digital Wallet Consumption Insights by Tags dashboard.
    - If you saved other dashboards in this folder, move or delete them.
3. Go to **Reports** | **All Folders**.
4. Open the Consumption Insights by Tags folder.
    - Delete all Digital Wallet reports in this folder.
    - If you saved other reports in this folder, move or delete them.
5. In the App Launcher, open the **Recycle Bin**, then permanently delete the dashboard and reports.
6. Go back to **Dashboards** | **All Folders**, then delete the Consumption Insights by Tags folder.
7. Go back to **Reports** | **All Folders**, then delete the Consumption Insights by Tags folder.

Now, our daily cron job can do the rest of the work. Check back tomorrow to access the reinstalled dashboard and reports.

## Issue: I Don't See Digital Wallet in My Org

**Description:** You don't see Digital Wallet or any of its associated features in the App Launcher.

**Workaround/Solution:** Check to see if any of these scenarios applies to you.

- You only see Digital Wallet Consumption Cards if you've purchased a Digital Wallet-enabled consumption-based product.
- Digital Wallet consumption cards require that Data 360 is turned on. Sometimes, Data 360 can't be auto-provisioned. See Salesforce Help: [Turn On Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US).
- If you're a standard user, be sure that you have the appropriate permissions to access Digital Wallet. See Salesforce Help: [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.").
- If you know that you have the proper permissions but still can’t see Consumption Cards, it’s likely due to the tab settings for the profile or permission set to which you’re assigned. Ask your Salesforce admin to check the tab visibility setting and set it to `Default On`. See Salesforce Help: [Tab Settings](https://help.salesforce.com/s/articleView?id=platform.permissions_tab_settings_ref.htm&language=en_US) for details.

## Issue: I Don't See License Utilization in My Org

**Description:** You don’t see the Digital Wallet app or License Utilization when you log into your org.

**Workaround/Solution:**

- Make sure that you have access to this feature. Contact your Salesforce admin to request access. See Salesforce Help: [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.").
- Ask your Salesforce admin to check that the tab visibility for the permission set or profile that contains the View License Utilization user permission, and set it to `Default On`. See Salesforce Help: [Tab Settings](https://help.salesforce.com/s/articleView?id=platform.permissions_tab_settings_ref.htm&language=en_US) for details.

## Issue: I Don’t See Licenses for Some of Our Purchased Products

**Description:** In License Utilization, you don’t see licenses for some Salesforce products, for example, MuleSoft or Tableau, or another product from a formerly acquired company. Some acquired products provide their license information on a separate page or portal.

**Workaround/Solution:** You can view license utilization information in Digital Wallet for all products that are sold directly from Salesforce and provisioned to a force.com tenant. For other Salesforce products, view Salesforce Help for the product to determine where to view license information. Contact your account executive if you have questions.

## Error: “Data failed to load. Try again later.”

**Description:** You see this error and a blank License Utilization page.

**Workaround/Solution:** Be sure you're in an org that contains Salesforce products that were provisioned to a force.com tenant. Contact Salesforce Customer Support or your account executive for assistance.