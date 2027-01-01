---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7efbdb382d7e74c46509d7be82bc95e766e0f367da227a3aa173ea93f9943d7b
title: Semantic Models in Sales Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_insights_semantic_models.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_insights_semantic_models.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 166a1d7363eb25643dc3b2d6787e8c93e97360fa3f53b15e5d8d81ddc0ce1123
description: Sales Insights uses three semantic models that work together to provide analytics capabilities while enabling customization. Understanding the three-layer semantic model structure helps you customize your analytics while preserving the core Sales Insights functionality.
products:
  - Sales Cloud
release: "264"
---
# Semantic Models in Sales Insights

Sales Insights uses three semantic models that work together to provide analytics capabilities while enabling customization. Understanding the three-layer semantic model structure helps you customize your analytics while preserving the core Sales Insights functionality.

The semantic models used by Sales Insights are viewable in Tableau Next.

## C360 Semantic Model

The C360 Semantic Model is the foundation layer that provides core Salesforce objects and fields. Installing the C360 Semantic Model is a prerequisite to creating your Sales Insights app. This model is maintained by Salesforce and can’t be edited. For more information, see [C360 Semantic Model Metrics, DMOs, and Calculated Fields](https://help.salesforce.com/s/articleView?id=data.c360_a_sl_c360sdm_metrics.htm&language=en_US&type=5).

## Sales Insights

The Sales Insights semantic model provides Sales Insights-specific objects, metrics, and calculated fields, including forecasting assets used by the Forecast version of Sales Insights. The model is part of the Sales Insights workspace. This model is also locked and can’t be edited.

## Extended Sales Insights

Extended Sales Insights is an editable copy of the Sales Insights semantic model that is unlocked, allowing you to make customizations. In the Extended Sales Insights semantic model, all of the Sales Insights objects, metrics, and calculated fields are included by reference. At the same time, all of the Sales Insights dashboards are built upon this extended model.

The Extended Sales Insights semantic model is the layer that allows you to customize your Sales Insights app. In the Extended Sales Insights model, you can add custom fields, metrics, and objects specific to your business needs. You can also make changes to Sales Insights dashboards and the metrics and visualizations within them. When Salesforce updates the C360 Semantic Model or Sales Insights, your customizations remain intact in this separate layer.