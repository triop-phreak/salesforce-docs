---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 523e5cd3a1df7c0bf56075cf11b0122647eafa9406cfc59a6e1666449f639f90
title: Add Revenue Measures to a Forecast Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aaf_customize_dpe_revenue_metrics_forecast_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aaf_customize_dpe_revenue_metrics_forecast_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee9877e3d84a7d3d99add0a8ab725ff852d4ac05b569a1f37f5134595c2b6e9c
description: Define the new cost and profit-based revenue measures in the forecast set that determines the forecast display for accounts. When specifying forecast measures, you can select the measure type, aggregation type, and calculation method.
products:
  - Manufacturing
release: "264"
---
# Add Revenue Measures to a Forecast Set

Define the new cost and profit-based revenue measures in the forecast set that determines the forecast display for accounts. When specifying forecast measures, you can select the measure type, aggregation type, and calculation method.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note In this topic, we only list the measures that the admin adds to an existing forecast set. We don’t provide steps on how to create a forecast set for our example. To learn how to create a forecast set, see [Create and Configure Forecast Sets](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_forecast_set_task.htm&release=264.0.0&type=5 "A forecast set represents a set of configurations for forecasts for a particular business objective. These configurations include forecast dimensions, measures, adjustment periods, calculation methods, and calculation frequencies. Forecast sets can vary based on business units, locations, product lines, or other factors. For example, a company can have two forecast sets: one on the sales demand forecasts for the Hammer product in Japan ship-to location and another for service revenue forecasts for the Forklift product family in the France location.").

Add the following measures to the forecast set.

| Name | Forecast Fact Measure Field | Measure Type | Aggregation Type | Calculation Method | Track Adjustments |
| --- | --- | --- | --- | --- | --- |
| Cost Per Unit | Cost Per Unit | Revenue | Average | Batch Process | No |
| Fixed Cost | Fixed Cost | Revenue | Maximum | Batch Process | No |
| Total Cost | Total Cost | Revenue | Sum | Batch Process | No |
| Actual Profit | Actual Profit | Revenue | Sum | Batch Process | No |
| Forecasted Profit | Forecasted Profit | Revenue | Sum | Batch Process | No |
| Actual Gross Margin % | Actual Gross Margin Percent | Quantity | Minimum | Batch Process | No |
| Forecasted Gross Margin % | Forecasted Gross Margin Percent | Quantity | Minimum | Batch Process | No |

\*For the measures that specify a formula in the Forecast Fact Measure Field, the formula is applied to the value calculated when the DPE job runs. This value becomes the final value written back to a field on the Advanced Account Forecast Fact object.

The calculation method is selected as the Batch Process for all the measures because the Data Processing Engine (DPE) transforms data in the org to calculate the values for these measures.