---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c61fc061acb3f4958db699eec19a4cf49529b08b53e51c41ec35bc56372ec1a6
title: Generate Visit Frequency Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_visit_frequency_ed_generate_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_frequency_ed_generate_predictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4bae07399b5e1921c2f4e166de44db1cce1c54ca1e7542f0b84f92104cf32db
description: The Visit Frequency Optimizer template consumes the generated external dataset by using the Point of Sale Data template and the preconfigured and synced data from the Consumer Goods schema. The Visit Frequency Optimizer template runs the preconfigured recipes that perform transformations and aggregations to generate a feature set and training and scoring datasets.
products:
  - Consumer Goods
release: "264"
---
# Generate Visit Frequency Predictions

The Visit Frequency Optimizer template consumes the generated external dataset by using the Point of Sale Data template and the preconfigured and synced data from the Consumer Goods schema. The Visit Frequency Optimizer template runs the preconfigured recipes that perform transformations and aggregations to generate a feature set and training and scoring datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

1. In Analytics Studio, click **Create** and then select **App**.
2. To view the related templates in the gallery, in the Create a New App dialog box, select the **Visit Frequency** tag.
3. Select the **Visit Frequency Optimizer** template, and then click **Continue**.
4. Click **Create a brand new app**.
5. Click **Continue**.
6. In the Mapped Sales Dataset field, select the dataset that you created with the Point of Sale Data template or your preconfigured dataset that is generated from the Consumer Goods schema or CSV file.
7. Click **Looks good, next**, and then enter a name for the app.
8. Click **Create**, and then wait for the template to create the app.
9. To view the list of generated datasets, refresh the page and click the **DATASETS** tab.