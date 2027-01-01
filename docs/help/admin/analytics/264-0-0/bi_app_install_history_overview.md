---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 309099e146874c2a546e23f0f77d19567628da67514c45d0901cf765df77c6b6
title: Manage Templated Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_install_history_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_install_history_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32df212f586098fcae725993bda9bf0ff5767963cb2d40eaf29a6475d7de3cbf
description: CRM Analytics templated apps have multistep processes for installation and upgrades. Use the App Install History page to monitor installations in progress, track the assets created for the app, and view logs to troubleshoot any installation issues. After an app is installed, run or schedule one-click data refreshes.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Manage Templated Apps

CRM Analytics templated apps have multistep processes for installation and upgrades. Use the App Install History page to monitor installations in progress, track the assets created for the app, and view logs to troubleshoot any installation issues. After an app is installed, run or schedule one-click data refreshes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

From Setup, in the Quick Find box, enter App Install History, and then select **App Install History**.

![The main App Install History setup page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_app_install_summary_page.png)

Only Templated apps shared with manage access are visible to the user.

The home page shows the installed CRM Analytics templated apps that are shared with manage access to your user. Embedded apps that are auto-installed and templated apps installed from Analytics Studio are listed here. The summary information includes the app name, the install overview for each app, the last modified date, the log size, the install duration time, and the next app refresh.

## App Refresh

When an app is installed, the data assets used by the app must be refreshed to provide to most up-to-date insights for you and your users. To refresh all of the data assets for an installed app, in the correct order, you can refresh the app on-demand or create a schedule.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The refresh action menu, used to refresh and schedule apps, is only available for users with CRM Analytics Growth or Plus permissions. If a user only has CRM Analytics Embedded App permissions, they can't access refresh or schedule actions.

![The action dropdown for an installed app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_app_schedule_menu.png)

To run a data refresh for your app immediately, from the app’s actions, select **Refresh Now**. To schedule regular data refreshes, select **Schedule**.

![The window to set the schedule for an app refresh.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_app_schedule_modal.png)

You can schedule daily or weekly refreshes. The refresh runs according to the time zone of the user who set the schedule.

1. **[Monitor and Troubleshoot Templated App Installations](https://help.salesforce.com/s/articleView?id=analytics.bi_monitor_app_install.htm&release=264.0.0&type=5)**  
    Click an app name to see the entire install history for the app, cancel running installations, and view app logs and state. The app logs and state provide details for each installation and each task. Use this information for troubleshooting why an installation or task wasn’t successful or when an installation was canceled.