---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5fab3e472b6e9551d766add6ce735b726e4b8466bd1803492b9cc46e28caf23
title: Schedule Data Refresh for a CRM Analytics Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_templates_schedule_dataflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_templates_schedule_dataflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d136b09dd16eb538b76d4f3d31eb4c494e14bcda07c3579823465cbae0f3561
description: The app creation process includes data assets that import the latest data to CRM Analytics. Schedule the app to be refreshed every day to ensure that your app uses up-to-date data. An app refresh runs all the data assets associated with the app in the required order, including recipes, dataflows, connectors, Einstein Discovery models, and prediction definitions.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Schedule Data Refresh for a CRM Analytics Template

The app creation process includes data assets that import the latest data to CRM Analytics. Schedule the app to be refreshed every day to ensure that your app uses up-to-date data. An app refresh runs all the data assets associated with the app in the required order, including recipes, dataflows, connectors, Einstein Discovery models, and prediction definitions.

1. From Setup, in the Quick Find box, enter App Install History, and then select **App Install History**.
2. Find your app in the list of installed apps.
3. Click the dropdown arrow ![The open menu arrow in the Analytics Data Manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_data_manager_arrow.png) to the far right of the app. From the menu that appears, select **Schedule**.![The action dropdown for an installed app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_app_schedule_menu.png)
4. Pick the days you want and set a time for refreshing the app data. It’s best to select a time outside normal working hours so the data refresh doesn’t interrupt business activities. Then click **Save**. ![The window to set the schedule for an app refresh.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_app_schedule_modal.png)

The data refresh for your app now runs every day at the time you set.