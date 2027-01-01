---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63c0bcbcb7ee4e65304802b32fe0d8e1203360e66def45289303d0bdaa6c6b15
title: Considerations for Advanced Account Forecasting When Processing Large Volumes of Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aaf_admin_considerations_large_volumes_concept.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aaf_admin_considerations_large_volumes_concept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3704c41a6910e23c900eb36c7afd7bcbed100b17adc487c5bd0be7f13229e009
description: When you use Advanced Account Forecasting to process large volumes of data, Salesforce recommends that you process the data in batches.
products:
  - Manufacturing
release: "264"
---
# Considerations for Advanced Account Forecasting When Processing Large Volumes of Data

When you use Advanced Account Forecasting to process large volumes of data, Salesforce recommends that you process the data in batches.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Key Considerations

- The total number of forecast fact records to process.
- The forecast fact object used to store the forecast data. The out-of-the-box forecast fact object supports higher data volumes and provides higher scalability compared to a custom forecast fact object.
- The number of forecast sets that you use to generate the forecasts.
- The configuration of the forecast sets, dimensions, and period groups.

## Forecast Calculations by Using an Orchestration Flow

- You can process up to 60 million forecast fact records in a single Data Processing Engine flow process. For larger volumes, divide the fact records into smaller volumes based on criteria such as region or account groups before processing.
- Writeback of forecast data calculated using forecast formulas takes time due to the large volume of data to process in the forecast fact records.

## Forecast Formula Baseline Calculation by Using Data Processing Engine

- Leverage the data processing engine by modeling the forecast formula as formula nodes in the data processing engine definitions for baseline formula calculations. This improves the scalability and performance to address the processing of up to 16 million rows of forecast fact records in a single data processing engine job run and reduces the overall processing time by over 60% compared to the orchestration flow.
- You model the forecast formulas in the forecast set but the [Calculate Advanced Account Forecasts](https://developer.salesforce.com/docs/atlas.en-us.mfg_api_devguide.meta/mfg_api_devguide/actions_obj_calculate_forecasts.htm) and [Update Advanced Account Forecast Set Partner](https://developer.salesforce.com/docs/atlas.en-us.mfg_api_devguide.meta/mfg_api_devguide/actions_obj_update_adv_forecast_setpartner.htm) invocable actions aren’t used as part of the orchestration flow to calculate the forecasts.
- The forecasting data processing engine job run creates or updates the forecast set partner records to an Active status.

## Model Forecast Formulas as Fields on the Forecast Fact Object

Use this approach when the forecast formulas don’t vary with time. Leverage the platform capabilities to model the forecast quantity and forecast revenue as formula fields on the fact object that you’re using for your forecast calculations. You aren’t required to model the forecast formulas in the data processing engine definitions or to use an orchestration flow with the Calculate Advanced Account Forecasts and Update Advanced Account Forecast Set Partner invocable actions to generate forecasts.

#### See Also

- [Customize Fields](https://help.salesforce.com/s/articleView?id=platform.customize_fields.htm&type=5&language=en_US)