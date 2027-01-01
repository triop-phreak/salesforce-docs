---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14579b718d5ac902c3bee0e4be9f55e39e57bae2b4c0930009a8a623fa31ea4a
title: Monitor and Manage Templated Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_manage_monitor_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_manage_monitor_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1d8ba7946f132fc1b55ca94b9e14b905a1c3927f3eff94dff3159cf57865aa9
description: Use the App Hub to manage the apps and components installed from templates in your org, monitor installation and refresh activity, and troubleshoot issues. Templated apps include Tableau Next apps for Salesforce, Salesforce flows, and Data 360 and Tableau Next components such as semantic models, dashboards, metrics, and visualizations.
products:
  - Tableau Next
release: "264"
---
# Monitor and Manage Templated Apps

Use the App Hub to manage the apps and components installed from templates in your org, monitor installation and refresh activity, and troubleshoot issues. Templated apps include Tableau Next apps for Salesforce, Salesforce flows, and Data 360 and Tableau Next components such as semantic models, dashboards, metrics, and visualizations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5884e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5884e54 ">To view and manage installed templated apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5884e54 ">Tableau Included App Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5884e54 ">To install or refresh templated apps</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5884e54 ">Tableau Included App Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5884e54 ">To use a Tableau Next templated app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5884e54 ">Tableau Next Included App Business User permission set</td>

          </tr>
        </tbody>
      </table>

## Open the App Hub

From Setup, in the Quick Find box, enter Templated, then select **App Hub** under Templated Apps.

![A Setup search showing the Templated Apps node expanded to App Hub and Templates.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_app_hub_setup_search.png)

The App Hub has two tabs, Apps and Monitor. The Apps tab lists all apps and templated components installed in your org. Use this tab to refresh data, schedule refreshes, edit, reconfigure, update, or delete an installed app. The Monitor tab lists all create, update, and refresh events for installed apps. Use this tab to track event status, review task details, and inspect runtime state when you troubleshoot installation or refresh issues.

![The App Hub with the Apps and Monitor tabs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_app_hub_main.png)

- **[Manage Installed Apps from the Apps Tab](https://help.salesforce.com/s/articleView?id=analytics.tua_manage_installed_apps.htm&release=264.0.0&type=5)**  
    In the App Hub, the Apps tab lists every app and component installed from a template, along with its status. From this tab, drill into an app's details, run app actions, or delete an app.
- **[Track Installations and Refreshes from the Monitor Tab](https://help.salesforce.com/s/articleView?id=analytics.tua_monitor_installed_apps.htm&release=264.0.0&type=5)**  
    The Monitor tab lists every create, update, and refresh event for the templated apps in your org. Use it to confirm that an installation finished successfully, find out why an event failed, or inspect the runtime state used during installation.