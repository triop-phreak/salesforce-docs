---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 201c4e12024b69dbc23e03461f8e772346fc600e438e76a1e80dc7d714613c6d
title: Deploy the Forecasting Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts_consumption_connect_standard_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts_consumption_connect_standard_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2594dd26c536d0311429996e21ce077811c41a5d25e8adc8bf36dcbcd34d690d
description: To configure a consumption forecast type, import the standard objects required for forecasting from your Salesforce org to Data 360. Deploying the Forecasting data kit creates the data lake and data model objects for those standard objects.
products:
  - Sales Cloud
release: "264"
---
# Deploy the Forecasting Data Kit

To configure a consumption forecast type, import the standard objects required for forecasting from your Salesforce org to Data 360. Deploying the Forecasting data kit creates the data lake and data model objects for those standard objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong> with Sales, and in <strong>Agentforce 1 Sales Edition</strong></td></tr></tbody></table>

In Data Cloud One setup, select the companion org you want to use for consumption forecasting while deploying the Forecasting data kit.

1. From the App Launcher, find and open **Data Cloud**.
2. In Data 360 go to the Data Streams tab and click **New**.
3. Select the Salesforce CRM connected data source and click **Next**.
4. Select your connected org.
    
    If only one Salesforce org is connected to Data 360, it’s selected by default.
5. Select Data Bundles, and then select the Forecasting data bundle, and click **Next**.
6. Select the data space you want to use for forecasting and click **Next**.
    
    The installed objects and fields are shown. Don’t remove the data objects, fields, or mappings. Consumption forecasting relies on the standard installation to show the forecasts correctly.
7. Click **Deploy**.
    
    The data kit deploys six data streams. The Data Streams tab shows the progress. When the data streams show an Active status, you’re ready to continue.