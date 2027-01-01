---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ffa1675c6e83ffe21c0a2c08284dcc7e81e7d9f88b9c0381231199cd97fa373
title: Import External Store Sales Data Into Your Salesforce Org (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_visit_frequency_ed_external_sales_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_frequency_ed_external_sales_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62ff0383f7a8bf415eaa77338d96a0c3201ff7430f73430a40935862b6e49d54
description: With the Pint of Sale Data app, you can input a preconfigured external data source and its object, and then map and sync the data to your Salesforce org.
products:
  - Consumer Goods
release: "264"
---
# Import External Store Sales Data Into Your Salesforce Org (Optional)

With the Pint of Sale Data app, you can input a preconfigured external data source and its object, and then map and sync the data to your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note If you want to import data from an external source, use the procedure in this section. For any other data source, start from the [Generate Predictions](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_generate_predictions.htm&release=264.0.0&type=5 "The Use Predictions to Power Sales template consumes the generated external dataset by using the External Sales Data template and the preconfigured and synced data from the Consumer Goods schema. The Use Predictions to Power Sales template runs the preconfigured recipes that perform transformations and aggregations to generate a feature set and training and scoring datasets.") section. For example, if you’ve already created a dataset from a CSV file, you can upload it to your Salesforce org and start to generate predictions.

1. In Analytics Studio, click **Create** and then select **App**.
2. To view the related templates in the gallery, in the Create a New App dialog box, select the **Smart Selling** tag.
3. Select the **Point of Sale Data** template, and then click **Continue**.
4. Click **Continue**.
5. In the Point of Sale Data - Personalize dialog box, select these options.
    1. An external connection that contains your external point of sales data.
    2. A connected object to which you want to map your external data.
6. Click **Next**.
7. Create a mapping of the fields from your external connection to the fields in your Salesforce org object.
8. Click **Next**, and then provide a name for your app.
9. Click **Create**, and then wait for the template to create the app.
10. To view the assets created in the app, refresh the page.

#### See Also

- [Connect and Sync Your Data to CRM Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors.htm&type=5&language=en_US)