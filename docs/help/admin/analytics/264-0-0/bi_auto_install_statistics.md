---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d03518a08ce2d5161d79138f1115764b96ea0a780a3a317dd3645ff60153807
title: Auto-Install Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_auto_install_statistics.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_auto_install_statistics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d4afbbc9e81646ac06fb48e60aae7de54fe89b75f8094cfaf6d83fe5476149d
description: Track the average API calls per hour and the number of dataset rows used per day for all auto-installed apps and for each individual app.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Auto-Install Usage

Track the average API calls per hour and the number of dataset rows used per day for all auto-installed apps and for each individual app.

![The Auto-Installed Apps page with Usage information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_auto_install_main_usage.png)

The Usage section on the main page has two charts. The first chart shows you the hourly average of API calls made by auto-installed apps each day. The second chart shows you how many dataset rows the auto-installed apps use per day. Both charts show usage numbers up to the past 7 days.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The API statistics are updated hourly, while the dataset row statistics are updated at midnight UTC.

![The Auto-Installed Apps page with Usage information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_auto_install_main_app_usage_details.png)

On the Apps tab, in the tile view, each auto-installed app tile shows the usage numbers for that specific app. These numbers include the number of API requests made per hour averaged over 7 days and the number of dataset rows used per day.

![The Auto-Installed Apps page with Usage information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_auto_install_individual_usage_details.png)

To see the individual app usage numbers in charts, click the app name, and then select the **Usage** tab. These charts show you the usage statistics specific to this auto-installed app.