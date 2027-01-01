---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67fece4ddf239648de962a4686f8816cc0b2f9eb7291d814d21b898af154be7a
title: Create the Sentiment Analysis Data Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_sentiment_analysis_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_sentiment_analysis_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f11782a92b96aa328a7ce890428365b69ae9f8aff545a033735404c99f8a056
description: Follow these steps to create sentiment analysis data assets to quickly detect sentiments from your customers.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create the Sentiment Analysis Data Assets

Follow these steps to create sentiment analysis data assets to quickly detect sentiments from your customers.

1. In Data Manager, select the Data Templates tab to open the template gallery for data templates.
2. Locate the **Sentiment Analysis** tile, select it, and click **Next**.
3. Answer the questions in configuration wizard.
    1. Choose the source object for sentiment analysis. The default source object is the Case object.
    2. Choose a text field from the source object to run the sentiment analysis on.
    3. Select up to 20 additional fields from the source object to add to the dataset. These fields provide additional information for each dataset entry.
4. Name your data app, add an optional description for more information, and click **Create**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The use of “data app” is a reference to the collection of data assets created by the template.

The data asset creation process takes some time to complete. You can view your app in progress on the Auto-Installed Apps page. To view this page, from Setup, in the Quick Find box, enter Auto-Installed Apps, and then select **Auto-Installed Apps**. For more information on the Auto-Installed Apps page, see [Monitor, Update, and Delete Auto-Installed Apps](https://help.salesforce.com/s/articleView?id=sf.bi_auto_install_overview.htm&language=en_US).

You can view detailed app creation information on the App Install History page. To view this page, from Setup, in the Quick Find box, enter App Install History, and then select **App Install History**. Use the filter ![The filter control to select the template type to display.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/sdp_app_history_filter_icon.png) to select Data Templates. For more information on the App Install History page, see [Monitor and Troubleshoot Templated App Installations](https://help.salesforce.com/s/articleView?id=sf.bi_monitor_app_install.htm&language=en_US).