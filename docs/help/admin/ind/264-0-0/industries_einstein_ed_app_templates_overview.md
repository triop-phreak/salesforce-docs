---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aee543e0ec4fb6b515bb4efac5caee212296dc0d04aaeec50c0718a137b0634e
title: Create Apps by Using Prebuilt Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_ed_app_templates_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_app_templates_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f822d312d2e9dd75d0ec9d7d5166212705ce5484f5ad4d504a533571e0929826
description: Templates help you create a custom app with the fields and data based on which you want to develop your prediction model. The app templates for Consumer Goods let you sync external point-of-sales data, and consume the data to generate training or scoring datasets and predict revenue uplift. Or, you can use the template deployment wizard to create an app with custom fields. The app then deploys prebuilt recipes and creates an Einstein Discovery model.
products:
  - Consumer Goods
release: "264"
---
# Create Apps by Using Prebuilt Templates

Templates help you create a custom app with the fields and data based on which you want to develop your prediction model. The app templates for Consumer Goods let you sync external point-of-sales data, and consume the data to generate training or scoring datasets and predict revenue uplift. Or, you can use the template deployment wizard to create an app with custom fields. The app then deploys prebuilt recipes and creates an Einstein Discovery model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

You can either import data from an external source, use the Consumer Goods Cloud schema, or import data in CSV format. For more information on how to prepare your data, see [Prerequisites](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_prerequisites.htm&release=264.0.0&type=5 "Irrespective of whether you use external data or data from the Consumer Goods Cloud schema, configure the required objects before you use the templates to load the data and generate predictions.").

- **[Import External Store Sales Data Into Your Salesforce Org (Optional)](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_external_sales_data.htm&release=264.0.0&type=5)**  
    With the External Sales Data app, you can input a preconfigured external data source and its object, and then map and sync the data to your Salesforce org.
- **[Generate Predictions with Einstein Discovery](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_generate_predictions.htm&release=264.0.0&type=5)**  
    The Use Predictions to Power Sales template consumes the generated external dataset by using the External Sales Data template and the preconfigured and synced data from the Consumer Goods schema. The Use Predictions to Power Sales template runs the preconfigured recipes that perform transformations and aggregations to generate a feature set and training and scoring datasets.
- **[Create a Revenue Uplift Model](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_story.htm&release=264.0.0&type=5)**  
    Use the Store Revenue Story template to deploy the data that you imported. This template contains recipes for visualization and predictions on store visits. To maximize store revenue, the Store Revenue Story template consumes the generated training and scoring dataset and then deploys the model.
- **[Import External Store Sales Data Into Your Salesforce Org (Optional)](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_frequency_ed_external_sales_data.htm&release=264.0.0&type=5)**  
    With the Pint of Sale Data app, you can input a preconfigured external data source and its object, and then map and sync the data to your Salesforce org.
- **[Generate Visit Frequency Predictions](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_frequency_ed_generate_predictions.htm&release=264.0.0&type=5)**  
    The Visit Frequency Optimizer template consumes the generated external dataset by using the Point of Sale Data template and the preconfigured and synced data from the Consumer Goods schema. The Visit Frequency Optimizer template runs the preconfigured recipes that perform transformations and aggregations to generate a feature set and training and scoring datasets.
- **[Create a Smart Visit Story](https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_frequency_ed_story.htm&release=264.0.0&type=5)**  
    Use the Visit Frequency Story template to deploy the data that you imported. This template contains recipes for visualization and predictions on store visits. To optimize visit frequency, the Visit Frequency Story template consumes the generated training and scoring dataset and then deploys the model.