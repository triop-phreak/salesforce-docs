---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3a525e0e681975c3edef32da4565f84526cf3c35813f9a2f49df57a1cc3473f
title: Create an Event Monitoring Analytics App That Refreshes All Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_admin_wave_create_overwrite.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_admin_wave_create_overwrite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a66e417d6aa3160e1783098bb3cac5c95c48655b674d12ac06a7f8a649d023c
description: Set up an Event Monitoring Analytics app that fully refreshes your dataset with new daily event log file data. This configuration overwrites all dataset data daily.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create an Event Monitoring Analytics App That Refreshes All Data

Set up an Event Monitoring Analytics app that fully refreshes your dataset with new daily event log file data. This configuration overwrites all dataset data daily.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning
              Experience.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong>
                Editions</p>
              <p style="margin-bottom:0;">Requires Salesforce Shield or Salesforce Event Monitoring add-on
                subscriptions.</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d125932e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125932e46 ">To use Event Monitoring Analytics apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125932e46 ">Use CRM Analytics Templated Apps</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125932e46 ">To create and manage Event Monitoring Analytics apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125932e46 ">Access Event Monitoring Analytics Templates and Apps</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125932e46 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125932e46 ">Manage CRM Analytics Templated Apps</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125932e46 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125932e46 ">Edit CRM Analytics Dataflows</td>
          </tr>
        </tbody>
      </table>

If you haven’t enabled permissions and event log file integration, complete the steps in [Enable CRM Analytics and Event Monitoring Integration with CRM Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_app_event_monitor_enable_select_psl.htm&release=264.0.0&type=5 "After Salesforce provisions you with the Event Monitoring Analytics Apps license, enable CRM Analytics and Event Monitoring.").

1. Log in to Salesforce.
2. Select CRM Analytics from the App Picker.
3. Click **App**, select **Event Monitoring Analytics App**, and then click **Continue**.
4. Click **Continue** until the Event Monitoring Analytics App - Personalize wizard appears.
5. Continue through the wizard, and accept the default settings or select new values.
    
    For optimal dataset performance, set the retention window to at least four days.
6. Name your app.
7. Click **Create**. The app creation process can take a while. To check the progress, select **Data Manager** from the gear menu at the top of the page. If any part of your app creation fails, you must recreate the app.
8. After your app is ready to go, you can share it with other users in your org. Remember that only users with the Manage CRM Analytics Templated Apps and Access Event Monitoring Analytics Templates and Apps permissions can see the app. To share your app, hover your mouse over the app tile on the CRM Analytics home screen and click **Share**. You can also share from the app.

Because event log files have a 24-hour generation period, you don’t see your data in the app for the first day after you create it. The app includes some sample data, so you can preview your dashboards in the meantime. The sample data for a particular event remains in the app until it’s fully replaced with the data from an actual event. Event log file data is available for the past 30 days. If you have a Developer Edition org, it’s available for the last 24 hours.