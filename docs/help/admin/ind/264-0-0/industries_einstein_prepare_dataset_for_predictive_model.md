---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 276b6272e30cc998c70228e4224ac2df859ee82d510c9e2a57eb5f6cea657e30
title: Prepare Dataset for the Visit Recommendations Predictive Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_prepare_dataset_for_predictive_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_prepare_dataset_for_predictive_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43c258527894cb512a946516e503c4aa7bc85c2f44612d6e6df30ce41b3ac5b6
description: Prepare the data required for generating predictions. Create a custom recipe by joining necessary Salesforce objects to create the dataset for predicting order and visit recommendations within CRM Analytics.
products:
  - Consumer Goods
release: "264"
---
# Prepare Dataset for the Visit Recommendations Predictive Model

Prepare the data required for generating predictions. Create a custom recipe by joining necessary Salesforce objects to create the dataset for predicting order and visit recommendations within CRM Analytics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example For instance, the order header entity contains account information, and the order item entity includes product details. In this scenario, we need joins to consolidate the data into a matrix format for predicting order and visit recommendations within CRM Analytics. For more information on transforming the data, see [Create a Recipe with Data Prep](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_create.htm&type=5&language=en_US).

#### See Also

- [Consumer Goods Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_objects_retail_overview.htm)
- [Retail Execution Custom Objects](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_objects_236_custom_objects.htm)