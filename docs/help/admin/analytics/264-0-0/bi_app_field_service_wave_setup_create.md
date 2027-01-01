---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed1afe46e7f59394c9f522fa72d01452fb31d03e2900f788867e0e5c4c522ac8
title: Set Up and Create the Field Service Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_field_service_wave_setup_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_field_service_wave_setup_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14f9a03be0f315969e4f7c5a8b18e22551e5572d8ae407412fd72d1c2199e1af
description: Set up Field Service Analytics app permissions, make sure your org is enabled to use Field Service, and assign field level security correctly so you can create and share the app.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Set Up and Create the Field Service Analytics App

Set up Field Service Analytics app permissions, make sure your org is enabled to use Field Service, and assign field level security correctly so you can create and share the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39334e36">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39334e36 ">To create and manage CRM Analytics apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39334e36 ">Manage CRM Analytics Templated Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39334e36 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39334e36 ">“Edit CRM Analytics Dataflows”</td>

          </tr>
        </tbody>
      </table>

Set Up Field Service Analytics App Permissions

The Service Analytics license provides access to the Field Service Analytics app. To set up permissions for Field Service Analytics, follow the detailed instructions starting at [Set Up Permissions for the Service Analytics App](https://help.salesforce.com/s/articleView?id=analytics.bi_help_setup_service_wave_permissions.htm&release=264.0.0&type=5 "Set up your organization to use the Service Analytics by enabling CRM Analytics and creating and assigning permission sets.").

Make Sure That Field Service Is Enabled in Your Org

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important Important: Your org must be enabled to use Field Service and its new standard object model to use Field Service Analytics.

1. Go to Salesforce Setup.
2. Enter Field Service in the Quick Find/Search box. If Field Service Settings appears in Setup, click it.
3. In the center window, under Field Service Settings, check to see if the box for Enable Field Service is checked.
    
    ![Field Service Setting showing Field Service enabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_field_service_wave_field_service_settings.png)

If you’re unsure that your org is set up to use Field Service, contact your Salesforce representative.

Assign Field Level Security

Before you create Field Service Analytics, set [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US) to enable the CRM Analytics Integration User to see all fields you want your app to include. Integration users run the dataflow, and if they don’t have proper field-level security permissions, the dataflow can fail. For instructions, see [Create and Share the Service Analytics App](https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_wave_create.htm&release=264.0.0&type=5 "Follow these steps to create Service Analytics and start uncovering the value of your Salesforce data—fast."), Step 2.

Create Field Service Analytics

When you’ve completed the previous setup processes, create Field Service Analytics.

1. Go to CRM Analytics.
2. Click Create in the upper right corner.
3. Select the Field Service Analytics template.
4. Name your app and click Create.

CRM Analytics creates your app, which can take a few minutes while CRM Analytics runs a new dataflow and creates the app’s dashboards. Refresh your browser, and click the app you just created to see the dashboards.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important When users are deactivated, they lose share and delete access to all apps they manage. To avoid "stranding" an app, be sure that manager access is assigned to at least one active user BEFORE deactivating the user who's the manager of the app.

Share Field Service Analytics

Now that you’ve created the app, share it with users in your organization. You can only share it with users who have the “Use CRM Analytics Templated Apps” and “Access Service Cloud Analytics Templates and Apps” permissions enabled.

1. Open your app if it’s not already open. If you’ve navigated away from CRM Analytics Studio, go back to it, select **All Items**, find your app, and click it.
2. Click the Share icon ![The Analytics Studio share app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_app_share.png)at upper right.
3. In the next screen, use the search field under **Invite others:** to find other users in your org.
4. Select whether you want to make the selected user a Viewer, Editor, or Manager of the app.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)
    
    Important Users with the “Use Analytics Templated Apps” permission and Editor or Manager access to the app can create, edit, and delete assets in the app.
5. Click **Add**, then click **Save**.