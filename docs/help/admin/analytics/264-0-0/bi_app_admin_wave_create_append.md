---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ed81fedd4ecc9da87b93abe6e73bb9c2d3d26f9bf6b9275ab204a76a103e504
title: Create an Event Monitoring Analytics App That Incrementally Refreshes Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_admin_wave_create_append.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_admin_wave_create_append.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56aab26111d90f3e619a9645385fb994fe07df181ef193c7c977c15eca523dc4
description: Create an Event Monitoring Analytics app and configure it to incrementally add new event log file data since the last dataset update. This configuration reduces the likelihood of reaching row count limits and your 24 hourly rolling upload limit. It also speeds up dataset refreshes for large datasets.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create an Event Monitoring Analytics App That Incrementally Refreshes Data

Create an Event Monitoring Analytics app and configure it to incrementally add new event log file data since the last dataset update. This configuration reduces the likelihood of reaching row count limits and your 24 hourly rolling upload limit. It also speeds up dataset refreshes for large datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs)
              and Lightning Experience.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and
                <strong>Unlimited</strong> Editions
              </p>
              <p style="margin-bottom:0;">Requires Salesforce Shield or
                Salesforce Event Monitoring add-on subscriptions.</p>
            </td>
          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39875e46">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39875e46 ">To use Event Monitoring Analytics apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39875e46 ">Use CRM Analytics Templated Apps</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39875e46 ">To create and manage Event Monitoring Analytics apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39875e46 ">Access Event Monitoring Analytics Templates and Apps</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39875e46 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39875e46 ">Manage CRM Analytics Templated Apps</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39875e46 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39875e46 ">Edit CRM Analytics Dataflows</td>
          </tr>
        </tbody>
      </table>

If you haven’t enabled permissions and event log file integration, complete the steps in [Enable CRM Analytics and Event Monitoring Integration with CRM Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_app_event_monitor_enable_select_psl.htm&release=264.0.0&type=5 "After Salesforce provisions you with the Event Monitoring Analytics Apps license, enable CRM Analytics and Event Monitoring.").

To minimize your chances of hitting your 24 hourly rolling upload limit, apply this configuration to all of your Event Monitoring Analytics apps.

1. Log in to Salesforce.
2. Select CRM Analytics from the App Picker.
3. Click **App**, select **Event Monitoring Analytics App**, and then click **Continue**.
4. Click **Continue** until the Event Monitoring Analytics App - Personalize wizard appears.
5. Continue through the wizard, and accept the default settings or select new values.
6. Enable the **Add only new event log file data to existing datasets?** setting.
7. Name your app.
8. Click **Create**. The app creation process can take a while. To check the progress, select **Data Manager** from the gear menu at the top of the page. If any part of your app creation fails, you must recreate the app.
9. After your app is ready to go, you can share it with other users in your org. Remember that only users with the Manage CRM Analytics Templated Apps and Access Event Monitoring Analytics Templates and Apps permissions can see the app. To share your app, hover your mouse over the app tile on the CRM Analytics home screen and click **Share**. You can also share from the app.

Because event log files have a 24-hour generation period, you don’t see your data in the app for the first day after you create it. Incrementally refreshing data means that your apps accrue data daily over the 30-day retention period starting the first day they’re created.

Event log file data is available for the past 30 days. If you have a Developer Edition org, it’s available for the last 24 hours.

We recommend that you schedule your dataflows to run daily.

- **[Considerations for Incremental Refreshes to Event Monitoring Analytics App Datasets](https://help.salesforce.com/s/articleView?id=analytics.bi_app_admin_wave_append_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when you configure your app to incrementally refresh datasets.