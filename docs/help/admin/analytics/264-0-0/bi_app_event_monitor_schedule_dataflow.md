---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8fdaafe24eb46458b6f3ab0b0c2c0dd9d3b0024a936c8110e621e67dacddc42
title: Schedule the Event Monitoring Analytics Daily Dataflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_event_monitor_schedule_dataflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_event_monitor_schedule_dataflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e065fbbbe7910d7eb1cde255536a302b70b6d0cb251fa5648e607751883dde7
description: Schedule a daily app refresh to update the dataflow before you start exploring event data with Event Monitoring Analytics.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Schedule the Event Monitoring Analytics Daily Dataflow

Schedule a daily app refresh to update the dataflow before you start exploring event data with Event Monitoring Analytics.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105829e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105829e69 ">To create and manage Event Monitoring Analytics Apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105829e69 ">Access Event Monitoring Analytics Templates and Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105829e69 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105829e69 ">Manage CRM Analytics Templated Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105829e69 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105829e69 ">Edit CRM Analytics Dataflows</td>

          </tr>
        </tbody>
      </table>

When you create Event Monitoring Analytics, a dataflow runs one time to import the latest Event Monitoring data to CRM Analytics. To ensure that your app uses up-to-date Salesforce data, you can schedule the app to refresh your data every day.

Salesforce uploads event log files after they’re generated. Most dataset uploads finish at about the same time each day. Exact finish times vary depending on dataset size and content.

To get the most out of your scheduled data refresh, follow these best practices.

- To ensure that the app has the latest data, schedule the app refresh to run a few hours after event log files are generated. Large datasets take longer to upload, so schedule more time for them.
- To prevent the app from overwriting full datasets every day, add the new **Add only new event log file data to existing datasets?** app configuration. The app looks for the new event log file data, adds it, and deletes all data that’s outside of the date retention period. Appending only new data reduces network loads. And you’re less likely to reach row count limits and the 50-GB data upload limit.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note The append dataflow deletes all data in the dataset that supplies your app with new data, regardless of the specified retention period. For example, if the Login dataset is the source dataset, running the append dataflow populates the LoginWithUsers dataset and resets the row count of the Login dataset to zero. The retention period doesn’t apply to the source dataset data.
    
    To add the **Add only new event log file data to existing datasets?** setting to your app, see [Create an Event Monitoring Analytics App That Incrementally Refreshes Data](https://help.salesforce.com/articleView?id=bi_app_admin_wave_create_append.htm&language=en_US).

Multiple background Salesforce processes trigger event log file uploads. For example, if a log is generated later than expected, its corresponding event log file is regenerated and then added to a dataset. Customers then can see multiple uploads within a single day, or they can get uploads outside of the scheduled window.

To schedule your app, select a time outside normal work hours so the data refresh doesn’t interrupt business activities.