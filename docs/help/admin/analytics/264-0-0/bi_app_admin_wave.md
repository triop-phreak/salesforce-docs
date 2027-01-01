---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 843ff65055eff8970ec8c4836c70e808381fbdcac03871f942f36af14d62fb1e
title: Event Monitoring Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_admin_wave.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_admin_wave.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 688eaeae34ed2b395673403a54ca3209a34843059d9b7c176b5d85347ac6e891
description: The Event Monitoring Analytics App integrates with event monitoring and setup audit trail data to give you insights into your user and org behavior. The app is a built-in way to explore your monitoring data in Salesforce. App creation is easy, and with its prebuilt dashboards and datasets, you can start exploring right away. This app helps you drill into your data and swiftly identify suspicious behavior, slow page performance, and poor user adoption.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Event Monitoring Analytics App

The Event Monitoring Analytics App integrates with event monitoring and setup audit trail data to give you insights into your user and org behavior. The app is a built-in way to explore your monitoring data in Salesforce. App creation is easy, and with its prebuilt dashboards and datasets, you can start exploring right away. This app helps you drill into your data and swiftly identify suspicious behavior, slow page performance, and poor user adoption.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d166673e56">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166673e56 ">To use the Event Monitoring Analytics App:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166673e56 ">Use CRM Analytics Templated Apps</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166673e56 ">To create and manage Event Monitoring Analytics Apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166673e56 ">Access Event Monitoring Analytics Templates and Apps</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166673e56 ">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166673e56 ">Use CRM Analytics Templated Apps</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166673e56 ">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166673e56 ">Edit CRM Analytics Dataflows</td>

        </tr>
      </tbody>
    </table>

As part of Event Monitoring, you also get the Event Monitoring Analytics App. Use this app to upload and access only the data provided to you as part of your subscription. Prevent your users from using the app to upload or access any other data. Salesforce sometimes monitors such usage. The Event Monitoring Analytics App is available in English only. If you have a CRM Analytics Platform license, you can access dashboards in the Event Monitoring Analytics app. Hourly event log file integration with the Event Monitoring Analytics app is unavailable.

Data is refreshed once a day. However, daily log files are generated during non-peak hours the day after an event takes place. Therefore, daily log file data is unavailable for at least one day after an event.

Even with 30-day data retention, Event Monitoring doesn’t guarantee that 30 days worth of data per dataset upload into CRM Analytics. The Event Monitoring Analytics App is subject to [CRM Analytics Limits](https://help.salesforce.com/s/articleView?id=analytics.bi_limits.htm&release=264.0.0&type=5 "When using CRM Analytics, keep these limits in mind.").

Event Monitoring log files aren’t a system of record for user activity. They’re a source of truth, but aren’t durable. During Salesforce site switches, instance refreshes, or unplanned system outages, data loss can occur.

For example, if Salesforce moves your production instance, your event log files can have a gap in data. Salesforce makes commercially reasonable efforts to preserve event log file data integrity and avoid data loss. When Salesforce performs a site switch or instance refresh, it uses an automated process to replicate event logs.

For considerations regarding how to use Event Log Files refer to [Using Event Monitoring](https://developer.salesforce.com/docs/platform/api-rest/guide/using-resources-event-log-files.html)

.

1. **[Set Up Salesforce Permissions for the Event Monitoring Analytics App](https://help.salesforce.com/s/articleView?id=analytics.bi_help_setup_admin_wave_permissions.htm&release=264.0.0&type=5)**  
    Set up your org to use the Event Monitoring Analytics App by enabling CRM Analytics, assigning permission set licenses, and then creating and assigning permission sets.
2. **[Create and Share the Event Monitoring Analytics App](https://help.salesforce.com/s/articleView?id=analytics.bi_app_admin_wave_create.htm&release=264.0.0&type=5)**  
    After you enable the correct permissions, set up the Event Monitoring Analytics app. You can create an Event Monitoring Analytics App in one of two configurations. The first configuration incrementally refreshes only new event log file data since the last dataset update. In the second configuration, the app fully refreshes all data with new event log file data.
3. **[Upgrade the Event Monitoring Analytics App](https://help.salesforce.com/s/articleView?id=analytics.bi_app_event_monitor_wave_upgrade.htm&release=264.0.0&type=5)**  
    Take advantage of the latest Event Monitoring Analytics App features by upgrading your app every time we release a new version.
4. **[Schedule the Event Monitoring Analytics Daily Dataflow](https://help.salesforce.com/s/articleView?id=analytics.bi_app_event_monitor_schedule_dataflow.htm&release=264.0.0&type=5)**  
    Schedule a daily app refresh to update the dataflow before you start exploring event data with Event Monitoring Analytics.
5. **[Event Monitoring Analytics App Prebuilt Dashboards](https://help.salesforce.com/s/articleView?id=analytics.bi_app_admin_wave_dashboards.htm&release=264.0.0&type=5)**  
    The Event Monitoring Analytics App comes with a set of prebuilt dashboards so that you can start exploring your data right away. Data from your org is automatically loaded into your Event Monitoring Analytics App datasets when it’s generated.
6. **[Get to Know Event Monitoring Analytics App Terminology](https://help.salesforce.com/s/articleView?id=analytics.bi_app_admin_wave_terminology.htm&release=264.0.0&type=5)**  
    To make the best use of the Event Monitoring Analytics App, it’s helpful to understand the metrics and terms used in the app.