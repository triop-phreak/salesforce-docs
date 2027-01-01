---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b446e4e88769616d6ed39b54704b08e56068044020d939b309c9d70c5a901809
title: Considerations for Showing Opportunity Fields in Pipeline Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_selecting_opp_columns_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_selecting_opp_columns_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 821547d703979dc16a3348a0484d49a82f4b135d4ae55f183b8fcec5ec70a20f
description: When a rep selects a forecast in the forecasts grid, a list of opportunities that roll up to that forecast appears below the forecast summary. Refer to our guidelines when you’re choosing the fields to show as columns in the opportunity list.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Showing Opportunity Fields in Pipeline Forecasts

When a rep selects a forecast in the forecasts grid, a list of opportunities that roll up to that forecast appears below the forecast summary. Refer to our guidelines when you’re choosing the fields to show as columns in the opportunity list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

- Select up to 15 standard and custom fields to appear as columns in the opportunity list for each enabled forecast type. Include the Opportunity Name field, which is required. We also recommend adding Forecast Category to the list.
- Although you can add a Text Area (Rich) field to the view in forecast settings, the field type isn’t supported in the opportunity list in Lightning Experience.
- Your sales team sees the selected fields based on their field-level security settings. If you add an opportunity field to the opportunity list, and the field isn’t visible to forecasts users, check the field-level security setting for the specific user profile and field. If the forecast is based on that field, the Forecasted Amount column shows the value of the field or the value of the field’s split that contributes to the forecast, regardless of field-level security.
- When selecting fields, [consider the fields that are used in the forecast rollup](https://help.salesforce.com/s/articleView?id=sales.forecasts3_forecast_types_overview.htm&release=264.0.0&type=5 "Forecast types represent your sales teams’ projected sales from a different perspective. Each type can be set up to use different data, measures, dates, and filters to gather the forecast information that is most relevant to your business."). Depending on whether your forecast type uses revenue, quantity, or a custom measure, consider adding the Amount, Quantity, or custom field to the list.
- If you’re forecasting on the Opportunity or Opportunity Product object, the Amount field appears by default. If you’re forecasting on the Opportunity Product or Line Item Schedule object, we recommend adding the Forecasted Amount field. If you’re forecasting on the Opportunity Split object, the Forecasted Amount and Split % fields appear by default. You can change the selected fields for each forecast type even after the forecast type has been activated. Depending on whether your forecast type uses the revenue or quantity measurement, consider adding Forecasted Amount, Amount, or Quantity to the opportunity list.