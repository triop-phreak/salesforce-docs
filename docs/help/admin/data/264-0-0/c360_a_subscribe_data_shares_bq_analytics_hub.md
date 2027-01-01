---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9c4bb6de9b561f32f38cc0f730a8f7d787b64a42513977815e945e9bb03d898
title: Subscribe to Data Shares in Google Analytics Hub
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_subscribe_data_shares_bq_analytics_hub.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_subscribe_data_shares_bq_analytics_hub.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aec13734b4630afbe41127e371664e154bde1576e2bfc8ef498681c0aff86179
description: The Google Cloud users can subscribe to the data using the Analytics Hub.
products:
  - Data 360
release: "264"
---
# Subscribe to Data Shares in Google Analytics Hub

The Google Cloud users can subscribe to the data using the Analytics Hub.

Before you begin complete these prerequisites.

- Get familiar with [Viewing and subscribing to listings in Google Analytics Hub](https://cloud.google.com/bigquery/docs/analytics-hub-view-subscribe-listings#view_listings).

1. In the Google Cloud console, go to the **BigQuery** page.
2. In the Explorer panel, click **\+ Add data** and select **Sharing (Analytics Hub)**.
3. Type Salesforce in the **Search for listings** bar. A page that contains the listing of the Salesforce data appears.
4. Select a listing and click **Subscribe**.
5. Select a project, enter a name for your dataset, and click **Save**.

A new linked dataset is created in your project and appears in the Explorer panel. The linked dataset shows all the Data 360 objects shared from the Salesforce Data 360 listing. Salesforce Data 360 data objects are shared as views. As a subscriber, you can't access the underlying tables that the views reference.