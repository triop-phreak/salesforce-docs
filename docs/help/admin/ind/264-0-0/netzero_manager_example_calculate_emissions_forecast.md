---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66c06225e0cd6ce71bd3e77ff1fc01852875928a3d5505e04969c5eb3cdbc3d2
title: "Example: Calculate Emissions Forecast"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_example_calculate_emissions_forecast.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_example_calculate_emissions_forecast.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2805814becdb37fb35386a858679ccd55c74f265c2a78be4ecf2946c46387f9
description: Consider the calculation for the Scope 3 Business Travel emissions activity.
products:
  - Net Zero
release: "264"
---
# Example: Calculate Emissions Forecast

Consider the calculation for the Scope 3 Business Travel emissions activity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The emissions forecasts are calculated in two stages for each emissions activity and then summarized by scope:

1. Emissions intensity is calculated for the previous year for which emissions data is available:
    
    Actual Emissions Intensity = Actual Emissions (tCO2e) / Business metric
2. The intensity value is multiplied by the associated business metric values for the forecast years to generate their emissions.

For the scope 3 business travel, emissions forecast is based on the revenue business metric, which is uploaded manually for the years 2020–2030.

Let’s assume that for the year 2021, revenue = 120.

If no targets were set for business travel, the target measure isn’t shown.

Let’s also assume that the actual emissions related to business travel in 2021 retrieved from the Annual Emissions Inventory record for 2021 = 75.

The actual emissions intensity for 2021 is calculated based on the actual emissions value and the revenue:

- Actual emissions intensity = Actual emissions / Revenue
    
    Actual emissions intensity = 75/120 = 0.625 (rounded off to 0.63)

Now consider revenue for 2026 = 200

Then Forecasted Emissions (tCO2e) for 2026 = 200 \* 0.63 = 126

![Advanced Forecast showing calculated forecasts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/final_emissions_forecast.png)

You can update the calculated forecasts for 2026 for the Scope 3 Business Travel emissions activity, which is based on the forecasted emissions intensity reduction percentage and planned operational emissions reduction values.

For example, consider these values:

- Forecasted Emissions Intensity Reduction Percentage: 20
- Planned Operational Emissions Reduction (tCO2e): 20

To update the calculations run the Calculate Emissions Forecasts data processing engine job.

The Final Emissions Forecast is calculated after reducing these operational emissions:

Final Forecasted Emissions (tCO2e) = Forecasted Emissions (tCo2e) \* (1- Forecasted Emissions Intensity Reduction Percentage/100) ) - Planned Operational Emissions Reduction (tCO2e)

\= 126 \* (1 - (20/100)) - 20 = 80.8

![Advanced Forecast showing recalculated forecasts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/adjusted_final_emissions_forecast.png)