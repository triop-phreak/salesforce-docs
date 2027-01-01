---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e79d98049af934e9166928da8b8e1b95caed0b9779d7a5b06140cbd28914f1bd
title: Considerations for Multiple Currencies in Salesforce Forecasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_multiple_currencies.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_multiple_currencies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89cdfb240fa99a98a7ec70c6839c5a475e92952957f82d008aeb50cbaf7f495a
description: If your company uses forecasts and multiple currencies, your Salesforce admin chooses a forecast currency and enables forecast types. The forecast currency is your corporate currency or each forecast owner’s personal currency.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Multiple Currencies in Salesforce Forecasting

If your company uses forecasts and multiple currencies, your Salesforce admin chooses a forecast currency and enables forecast types. The forecast currency is your corporate currency or each forecast owner’s personal currency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

- Dated exchange rates aren’t used in forecasting.
- When you use forecasts, you select a display currency, which can be any currency that’s enabled in Salesforce. To change the currency, select a different currency from the gear (Lightning Experience) or the dropdown list (Salesforce Classic) in the upper right of the forecasts page.
- If you use revenue-based pipeline forecasts, when currency rates change, opportunities and adjustments roll up with the changed value along with values in the forecast table.
- Rate changes impact all forecast periods (historical, current, and future).
- Deactivating a currency that’s set as a user’s personal currency resets the user’s currency to the corporate currency.
- To edit your personal currency settings, edit your personal information.
- If you add a custom filter on a currency field as part of your forecast type definition, the corporate currency at the time the filter was created is used.
- The processing indicator (![clock icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/forecasts3/processing.png)) appears as changed values roll up (Salesforce Classic only).

#### See Also

- [Considerations for Enabling Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_enable_multicurrency_implications.htm&type=5&language=en_US)
- [Adjustments in Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_adjustments_overview.htm&release=264.0.0&type=5 "A forecast adjustment indicates an assessment about the sales value that a forecast manager or sales rep feels confident of closing during of the forecast period. Adjusting Best Case and Commit forecasts values is a way to accurately gauge where a sales team is on their path to hitting its sales numbers. An adjustment doesn’t change the underlying gross rollup and doesn’t appear in reports. It just adds a layer of detail to a forecast.")
- [Salesforce Forecasting Elements](https://help.salesforce.com/s/articleView?id=sales.forecasts3_definitions.htm&release=264.0.0&type=5 "If you’re using forecasting features in Salesforce, learn about the elements that comprise a forecast.")
- [View Forecasts from Different Perspectives](https://help.salesforce.com/s/articleView?id=sales.forecasts3_changing_data_source.htm&release=264.0.0&type=5 "If your Salesforce admin activates multiple forecast types, select the forecasts that are relevant to you as tabs on the forecast page. Then, you can quickly access each tab to review your forecast from different perspectives.")