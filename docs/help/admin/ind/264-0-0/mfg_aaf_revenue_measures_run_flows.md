---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 053054d49db37757ed752702c5900d3de47aff5d1f38bb16a93f6bc2ca4489a6
title: Run DPE Definitions Using Flows to Generate Forecasts for Key Revenue Measures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_aaf_revenue_measures_run_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_revenue_measures_run_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75a92e10a1b698b437cd788dccd90b8e4cdaaac005f45749aab2f518305ff2c6
description: The Advanced Account Forecast Product Category package includes schedule-triggered flows and screen flows to run Data Processing Engine (DPE) definitions. You can customize these flows to run the DPE definitions to generate forecasts for key revenue measures.
products:
  - Manufacturing
release: "264"
---
# Run DPE Definitions Using Flows to Generate Forecasts for Key Revenue Measures

The Advanced Account Forecast Product Category package includes schedule-triggered flows and screen flows to run Data Processing Engine (DPE) definitions. You can customize these flows to run the DPE definitions to generate forecasts for key revenue measures.

Look for these flows:

- GenerateForecastDPESampleScheduleFlow
- RecalculateForecastDPESampleScheduleFlow
- RegenerateForecastDPESampleScheduleFlow
- RolloverForecastDPESampleScheduleFlow
- GenerateForecastDPESampleScreenFlow
- RecalculateForecastDPESampleScreenFlow
- RegenerateForecastDPESampleScreenFlow
- RolloverForecastDPESampleScreenFlow

Clone these DPE templates in the Advanced Account Forecast Revenue Measures package to create DPE definitions for revenue measures.

- GenerateAccountForecastWithRevenueMeasures
- RegenerateAccountForecastWithRevenueMeasures
- RecalculateAccountForecastWithRevenueMeasures
- RolloverAccountForecastWithRevenueMeasures

Then, update the flows to run these DPE definitions to generate forecasts for revenue measures. Schedule or run the flows based on your business needs.

![Advanced Account Forecast grid view for Acme Partner](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/aaf_revenue_measures_forecast_grid_view.png)

#### See Also

- [Run a Data Processing Engine Definition in Flows](https://help.salesforce.com/s/articleView?id=ind.dpe_run.htm&type=5&language=en_US)
- [Generate Forecasts for Product Categories](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_product_category.htm&type=5&language=en_US)
- [Run a Schedule-Triggered Flow for Advanced Account Forecast Product Category](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_product_category_run_schedule_triggered_flow.htm&type=5&language=en_US)
- [Run a Screen Flow for Advanced Account Forecast Product Category](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_product_category_run_screen_flow.htm&type=5&language=en_US)