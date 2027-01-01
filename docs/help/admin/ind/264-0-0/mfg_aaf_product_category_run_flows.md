---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92fa713c727c5ed35aa8d2f4a2f94051ae6558eb57a6b5c5871cf9f67c49642d
title: Run DPE Definitions Using Flows to Generate Forecasts for Product Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_aaf_product_category_run_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_product_category_run_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20268275b13bbdc3199cc3b3ada373f01658f61bb858d39be0aefc955c811ec8
description: The Advanced Account Forecast Product Category package includes schedule-triggered flows and screen flows to run the provided Data Processing Engine (DPE) definitions. After configuring the package assets, use the flows to run the DPE definitions to generate forecasts at the product category level.
products:
  - Manufacturing
release: "264"
---
# Run DPE Definitions Using Flows to Generate Forecasts for Product Categories

The Advanced Account Forecast Product Category package includes schedule-triggered flows and screen flows to run the provided Data Processing Engine (DPE) definitions. After configuring the package assets, use the flows to run the DPE definitions to generate forecasts at the product category level.

Look for these flows:

- GenerateForecastDPESampleScheduleFlow
- RecalculateForecastDPESampleScheduleFlow
- RegenerateForecastDPESampleScheduleFlow
- RolloverForecastDPESampleScheduleFlow
- GenerateForecastDPESampleScreenFlow
- RecalculateForecastDPESampleScreenFlow
- RegenerateForecastDPESampleScreenFlow
- RolloverForecastDPESampleScreenFlow

Run the flows based on your business needs.

- **[Run a Schedule-Triggered Flow for Advanced Account Forecast Product Category](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_product_category_run_schedule_triggered_flow.htm&release=264.0.0&type=5)**  
    Schedule flows to generate forecasts at the product category level.
- **[Run a Screen Flow for Advanced Account Forecast Product Category](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_product_category_run_screen_flow.htm&release=264.0.0&type=5)**  
    Run the screen flows with the DPE definitions to generate forecasts at the product category level.

#### See Also

- [Run a Data Processing Engine Definition in Flows](https://help.salesforce.com/s/articleView?id=ind.dpe_run.htm&type=5&language=en_US)