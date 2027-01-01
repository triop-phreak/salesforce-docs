---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec0559e910bf58bdb987aeb9d226a131d8fb8e1f2f8e0eb84dfd34788d1fac74
title: Create and Share Sales Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_sales_wave_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_wave_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7578330ea3f2993e7f91438f28eed9fc84096d04a61e4c3914e796a65c267b6
description: Follow these steps to create Sales Analytics and start uncovering the value of your Salesforce data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create and Share Sales Analytics

Follow these steps to create Sales Analytics and start uncovering the value of your Salesforce data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d199047e25">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199047e25 ">To create and manage CRM Analytics apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199047e25 ">Manage CRM Analytics Templated Apps</td>
          </tr>
        </tbody>
      </table>

For rapid app creation, choose Basic creation, which uses default settings to create Sales Analytics. To set up Sales Analytics according to your team’s specific Sales Cloud analytics requirements, choose Custom creation.

If you use the Sales Cloud [Forecasting](https://help.salesforce.com/s/articleView?id=sales.forecasts3_intro.htm&language=en_US) feature to store quota data, the data is automatically available to Sales Analytics. If you track quotas outside of Salesforce, you need to upload a quota’s .CSV to include quotas in Sales Analytics dashboards. See [Forecasting and Quotas Data in Sales Analytics](https://help.salesforce.com/articleView?id=analytics.bi_app_sales_wave_update_dataset.htm&language=en_US).

1. Log in to Salesforce and open CRM Analytics Studio. In Salesforce Classic, select **CRM Analytics** Studio from the Lightning Platform menu (top right of the Salesforce window). In Lightning Experience, from the App Launcher (![The Lightning Experience Apps Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/app_launcher_icon.png)), find and open the **CRM Analytics Studio** app.
2. Click Create, select App, select Sales Analytics, and then click Continue to open the configuration wizard. _If you’ve created an app before_: Choose between creating a brand new app or creating an app based on settings from a previously created app. Click Continue. Sales Analytics runs a compatibility check against your org to be sure it includes the data to successfully create the app’s datasets and dashboards. If it doesn’t, follow the instructions in the error message to add the required data and start the app creation process again.
3. When the org compatibility check succeeds, click Looks good, next.
4. Choose between using preselected standard settings or custom settings to set up your app. Select Basic to set up your app quickly based on standard settings determined by the org compatibility check. The standard settings include forecasting if you use the Sales Cloud [Forecasting](https://help.salesforce.com/s/articleView?id=sales.forecasts3_intro.htm&language=en_US) feature. Select Custom to open the configuration wizard, which you use to make your own, custom settings to reflect the way you and others on your team want to view data.
5. If you choose Basic: You’re almost done. Click Looks good, next, and skip to Step 9.
6. If you choose Custom: Click Looks good, next. The wizard asks you to choose Salesforce objects to add to Sales Analytics. It then takes you through a set of questions about how you prefer to view data. Go to [Customize Sales Analytics with the Configuration Wizard](https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_wave_configurator.htm&release=264.0.0&type=5 "Create Sales Analytics with the configuration wizard so the app reflects how your company prefers to view Salesforce data.") for complete instructions on how to use the wizard.
7. Give your app a name that’s easily recognizable to others in your company and click Create. That starts a dataflow that creates the app and its assets (which include a dataflow definition file, datasets, and dashboards).
8. Before it creates your app, Sales Analytics checks to see that the CRM Analytics Integration User has access to all fields in Salesforce you want your app to use. The check happens in the background, and if it succeeds, the app creates successfully. If it fails, you see an error that says the Integration User does not have access to specific fields. If you receive that error, here’s what to do:
    1. In Salesforce Setup, go to Manage Users, then Profiles.
    2. Open the profile for the Analytics Cloud Integration User.
    3. Scroll down to Field Level Security and click View next to the objects indicated in the error message.
    4. Check Read Access for the fields indicated in the error message.
    5. Refresh your browser cache, and click Create again.
9. The app creation process can take a few minutes. You can check the status of the dataflow: Open the CRM Analytics Home page, click the gear menu at the upper right of the page, and select Data Manager. From the pulldown menu, select Dataflow View and look for your app.

#### See Also

- [Customize Sales Analytics with the Configuration Wizard](https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_wave_configurator.htm&release=264.0.0&type=5 "Create Sales Analytics with the configuration wizard so the app reflects how your company prefers to view Salesforce data.")
- [Upgrade Sales Analytics App](https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_wave_upgrade.htm&release=264.0.0&type=5 "Take advantage of the latest Sales Analytics features by upgrading your app when we release a new version.")

## Share the App with Users

Now that you’ve created the app, share it with users in your organization. You can only share it with users who have the Use CRM Analytics Templated Apps and Access Sales Cloud Analytics Templates and Apps permissions enabled.

1. Open your app if it’s not already open. If you’ve navigated away from CRM Analytics Studio, go back to it, select **All Items**, find your app, and click it.
2. Click the Share icon ![The Analytics Studio share app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_app_share.png) at upper right.
3. In the next screen, use the search field under **Invite others:** to find other users in your org.
4. Select whether you want to make the selected user a Viewer, Editor, or Manager of the app. Users with the “Use Analytics Templated Apps” permission and Editor or Manager access to the app can create, edit, and delete assets in the app.
5. Click **Add**, then click **Save**.

When users are deactivated, they lose share and delete access to all apps they manage. To avoid "stranding" an app, be sure that manager access is assigned to at least one active user BEFORE deactivating the user who's the manager of the app.