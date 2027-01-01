---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05cbf3041506ca296ab438fb796278d1ee6d41ee607d5fa2cf3f1410f4710685
title: Create an App to Sync Imported External Stationary Asset Data with CRM Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_create_external_stationary_asset_data_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_create_external_stationary_asset_data_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1b03ae2d9b1ad20dc98a15cab271e885b879164631d22a2a837f377571d92eb
description: If you created a remote connection to import your external stationary asset data into CRM Analytics, sync the data with CRM Analytics by creating an app by using the External Stationary Asset Data template.
products:
  - Net Zero
release: "264"
---
# Create an App to Sync Imported External Stationary Asset Data with CRM Analytics

If you created a remote connection to import your external stationary asset data into CRM Analytics, sync the data with CRM Analytics by creating an app by using the External Stationary Asset Data template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. From the App Launcher, find and select **Analytics Studio**.
2. Click **Create**, and then select **App**.
3. Select the **External Stationary Asset Data** template, and then click **Continue**.
4. Review the preview page, and then click **Continue**.
5. Choose to create an app or to use settings from an existing app, and then click **Continue**.
    
    Analytics performs a compatibility check of the data in Salesforce.
    
    1. If the compatibility check fails, follow the instructions in the error message to resolve the issues, and then try to create the app again.
    2. If the compatibility check completes successfully, click **Looks good, next**.
6. Select the external connection that you configured to import your company’s external stationary asset data into CRM Analytics.
7. Select an object that you configured for data sync as part of the external connection and then click **Looks good, next**.
8. To map and sync the external stationary asset data with CRM Analytics, select the fields of the object that stores the external data, and then click **Looks good, next**.
9. Enter a name for your app, and then click **Create**.
    
    The creation of the app takes a few minutes. When the process is complete, refresh the page to view your app.

The app generates a CRM Analytics dataset that stores the external stationary asset data. You can use this dataset to develop your predictions. To view the dataset, go to the Datasets tab.

#### See Also

- [Create Apps from CRM Analytics Templates: Start Here](https://help.salesforce.com/articleView?id=analytics.bi_app_prebuilt_getting_started.htm&type=5&language=en_US)
- [Einstein Discovery Capacities and Requirements](https://help.salesforce.com/articleView?id=analytics.bi_edd_limits.htm&type=5&language=en_US)