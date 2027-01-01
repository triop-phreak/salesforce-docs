---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f575518e407a9af1f7dd51ffcf2c89b0a080f88a546e0880f54edd01747bddb4
title: Manage Installed Apps from the Apps Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_manage_installed_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_manage_installed_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f11bb88237e28dd775c4de5090e4aaf65be8de3a29e210b0e3ce035e12d691f7
description: In the App Hub, the Apps tab lists every app and component installed from a template, along with its status. From this tab, drill into an app's details, run app actions, or delete an app.
products:
  - Tableau Next
release: "264"
---
# Manage Installed Apps from the Apps Tab

In the App Hub, the Apps tab lists every app and component installed from a template, along with its status. From this tab, drill into an app's details, run app actions, or delete an app.

## View and Filter Installed Apps

![The Apps tab of the App Hub, listing the installed apps with creation and status details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_app_hub_main.png)

For each app, the list shows the app name, status, template version, template name, the user who created it, and who last modified it and when.

To narrow the list, use any of these controls:

- **Status**—filter to apps in a particular state, such as Success or Failed.
- **Template Name**—filter to apps installed from a specific template.
- **Search this list**—search by name, status, version, or user.

To act on an app from this list, use the dropdown on the right end of the app row.

Available actions depend on the app type. For apps created from a template, the app actions include:

![The row-level actions for a templated app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_app_hub_app_action_menu_retry.png)

- **Data Refresh**—refresh the data sources for a templated app. Available only for templated apps with a refresh chain.
- **Schedule Refresh**—set or update a recurring data refresh schedule. Available only for templated apps with a refresh chain.
- **Edit**—update the app's name and description.
- **Reconfigure**—re-run the install or update flow to change the app's configuration. Available only for templated apps with an update chain.
- **Update**—upgrade the app to a newer template version when one is available. Available only for templated apps with an update chain.
- **Retry**—re-run the most recent event for an app whose last action ended in a Failed or Canceled state. This action isn’t visible if the app completes successfully.
- **Delete**—remove the installed app and its associated assets. A confirmation prompt lists what's included. Deleting an app is permanent. Make sure that no active dashboards, flows, or downstream consumers depend on the assets before you delete.

To enable the **Data Refresh**, **Schedule Refresh**, **Reconfigure**, and **Update** actions, add refresh and update chains to your app template.

For source apps used to generate a template, the only available action is **Decouple App**.

![The row-level action for a source app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_app_hub_app_action_menu_decouple.png)

## View App Details

Select an app name to open its detail page. The details include the template name and version, who created the app and when, and the status. The available actions depend on the app type, the same as the app actions on the Apps tab.

Each app has a Resources, Monitor, and Updates tab.

![The app detail page showing the header, app actions, and the list of installed app resources.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_app_hub_app_details_with_all.png)

The **Resources** tab shows the app resources, including the resource type, the API name, the creation date, and modification information. If a resource is viewable, the resource name is a link to view the details.

The **Monitor** tab shows the events specific to this app. Use this tab to confirm that an installation finished successfully, find out why an event failed, or inspect the runtime state used during installation. For more information about events, see [Track Installations and Refreshes from the Monitor Tab](https://help.salesforce.com/s/articleView?id=analytics.tua_monitor_installed_apps.htm&release=264.0.0&type=5 "The Monitor tab lists every create, update, and refresh event for the templated apps in your org. Use it to confirm that an installation finished successfully, find out why an event failed, or inspect the runtime state used during installation.").

![The app detail page showing the Monitor tab with a list of app events.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_app_hub_app_details_monitor.png)

The **Updates** tab shows any available updates for the app. There's always a default update, but templates with extra update chains have more update types. Updates can include reconfiguring the app from the existing template, creating another app from the template, or updating the app when a new version of the template is available.

![The app detail page showing the Updates tab with a new version of the template and the Update Now action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_app_hub_app_details_update_updateNow.png)

## Cancel App Installation

When an app is in progress for creation, update, or reconfiguration, you can cancel the installation flow. Open the app details and click **Cancel**.

![The app detail page for an In Progress app showing the cancel action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_app_hub_app_action_cancel.png)

After canceling the app installation flow, you can delete the app, retry the installation, or edit the app template.