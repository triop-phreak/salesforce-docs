---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17d91f60328955c77447082dca75afc8c5905a34ba3ca6de8ecd934d787ca15a
title: Extensible Data Cloud Visualization Cards in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_cloud_vizualization_generic_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_vizualization_generic_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b64c0cd32eb2ab6a6696ac7bcd00b8a97fd918dfc76ded16b5097caef428556d
description: Configure Data Cloud Visualization flexcards to show in the Automotive app any data that’s stored in Data Cloud. Use the flexcards to configure data source and visualization properties based on your implementation of Data Cloud and your unique business needs. Add the flexcards to the desired record pages and specify the display name, help text, line chart, and other properties as required using the Lightning App Builder.
products:
  - Automotive
release: "264"
---
# Extensible Data Cloud Visualization Cards in Automotive Cloud

Configure Data Cloud Visualization flexcards to show in the Automotive app any data that’s stored in Data Cloud. Use the flexcards to configure data source and visualization properties based on your implementation of Data Cloud and your unique business needs. Add the flexcards to the desired record pages and specify the display name, help text, line chart, and other properties as required using the Lightning App Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Add the DataCloudVisualizationParentCard flexcard to any record page in the Automotive app and show data model object values as synced from Data Cloud. The predefined flexcards only show the key performance metrics that are derived from the Asset Telematics Event and Vehicle Telematics Event data model objects, but you can use the DataCloudVisualizationParentCard flexcard to visualize the values from any data model object in Data Cloud.

Add the DataCloudVisualizationCalculatedInsightsParentCard flexcard to any record page in the Automotive app and show calculated insight values as synced from Data Cloud. The predefined flexcards only show the calculated insights that are part of the Automotive and Manufacturing data kits, but you can use the DataCloudVisualizationCalculatedInsightsParentCard flexcard to visualize the calculated insights that your admin creates or deploys from other data kits.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

Scenario 1: Visualize Data From Data Model Objects

Sales managers at Neo Motors want to view the fuel efficiency and engine efficiency of a vehicle over the past year. This information can be easily derived from the Vehicle Performance Summary data model object in Data Cloud that stores telematics data for a specific period range.

The admin adds the DataCloudVisualizationParentCard flexcard on the Vehicle page, and specifies the Vehicle Performance Summary data model object as the visualization source.

Scenario 2: Visualize Data From Calculated Insights

Sales managers at Neo Motors want to understand the engagement level of a customer based on the number of subscriptions they opted for, the number of positive ratings for products and services purchased, and the number of warranty renewals. This information can be easily derived from a custom calculated insight Customer Engagement that the admin creates in Data Cloud.

The admin adds the DataCloudVisualizationCalculatedInsightsParentCard flexcard on the Account page, and specifies the Customer Engagement calculated insight as the visualization source.

- **[Show Key Performance Metrics Of Your Choice on an Account Page](https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_vizualization_generic_dmo.htm&release=264.0.0&type=5)**  
    Sales managers and service managers at Neo Motors can track key metrics from the Driver Performance Summary data model object on an Account page in the Automotive app.
- **[Show Custom Calculated Insights on the Vehicle Page](https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_vizualization_generic_ci.htm&release=264.0.0&type=5)**  
    Sales managers and service managers at Neo Motors can track multiple calculated insights on a Vehicle page in the Automotive app.