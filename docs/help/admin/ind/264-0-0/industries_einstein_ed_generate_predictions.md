---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 090610dc6cbdccc5d01e61c6e3cbc6c6c8b722c2620a7b0ebcaa35f2bb57743e
title: Generate Predictions with Einstein Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_ed_generate_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_generate_predictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be536171303810d99a3c27a75f01563f6cad130854f7f65683786d9fb0c9e2c5
description: The Use Predictions to Power Sales template consumes the generated external dataset by using the External Sales Data template and the preconfigured and synced data from the Consumer Goods schema. The Use Predictions to Power Sales template runs the preconfigured recipes that perform transformations and aggregations to generate a feature set and training and scoring datasets.
products:
  - Consumer Goods
release: "264"
---
# Generate Predictions with Einstein Discovery

The Use Predictions to Power Sales template consumes the generated external dataset by using the External Sales Data template and the preconfigured and synced data from the Consumer Goods schema. The Use Predictions to Power Sales template runs the preconfigured recipes that perform transformations and aggregations to generate a feature set and training and scoring datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

1. In CRM Analytics, click **Create** and then select **App**.
2. To view the related templates in the gallery, in the Create a New App dialog box, select the **Smart Selling** tag.
3. Select the **Use Predictions to Power Sales** template, and then click **Continue**.
4. Click **Create a brand new app**.
5. Click **Continue**.
6. In the Mapped Sales Dataset field, select the dataset that you created with the External Sales Data template or your preconfigured dataset that is generated from the Consumer Goods schema or CSV file.
7. Click **Looks good, next**, and then enter a name for the app.
8. Click **Create**, and then wait for the template to create the app.
    
    This app then runs the recipes and generates the required training and scoring datasets.
9. To view the list of generated datasets, refresh the page and click the **DATASETS** tab.