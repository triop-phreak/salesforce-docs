---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9576debb176585f790749d2dee282782e8b0007224a42df3626304bf723b96ab
title: Change Your Intelligent App Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/update_intell_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.update_intell_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60bc3e7ccd347f8d7170b43870c75fe09c96a12c2937d08c1b4a71b959daa8eb
description: You can change settings for your Intelligent App, such as instantly refreshing the app or scheduling an app refresh to be performed later.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Change Your Intelligent App Settings

You can change settings for your Intelligent App, such as instantly refreshing the app or scheduling an app refresh to be performed later.

You can change settings for your Intelligent App from the **Settings** tab on the Setup page for your app.

1. From Setup, select your app instance and click **Settings**.
    
    ![The Settings tab on the app setup page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/intell_app_hub_settings.png)
2. To immediately refresh the app, click **Refresh App**.
    
    If your Intelligent App queries objects in Data 360, the refresh runs the data transforms and updates the data model objects. If you query Salesforce objects, the refresh runs recipes and updates the datasets instead.
3. To schedule a regular app refresh, click **Schedule App Refresh**.
    
    When you schedule a regular refresh, select how often and what time to refresh your data. For example, schedule a data refresh at twelve AM daily. Salesforce recommends you run a daily refresh to ensure your data is up to date. For more frequent refreshes, you can schedule hourly refreshes.
4. To manually upgrade the app to the newest version of the app template, click **Update**.
    
    When you update your app, it can modify the existing assets, including removing any customizations made to these assets. If you’re ready to update, click **OK** on the confirmation dialog.

If you schedule an immediate refresh or update your app, you can go to the **Monitoring** tab to see how the process is progressing.

The **Settings** tab displays when the last app refresh ran, when the next app refresh is scheduled, and if a schedule is set. It also shows if the app is set for auto upgrade and the log level used when the app installed.