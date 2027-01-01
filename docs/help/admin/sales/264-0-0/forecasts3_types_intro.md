---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b242edc1f239238ee9613b5db3e9df63be6a29ffed617090d99c7eeb9798c4c6
title: Managing Common Pipeline Forecast Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_types_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_types_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 083d8d21762755514dbc8d17a744c0bf415bf6841a6ef688b3a660c8280a9aa3
description: Forecasts types specify how Salesforce calculates forecasts and projects sales from a different perspective. Learn about managing these common pipeline forecast types.
products:
  - Sales Cloud
release: "264"
---
# Managing Common Pipeline Forecast Types

Forecasts types specify how Salesforce calculates forecasts and projects sales from a different perspective. Learn about managing these common pipeline forecast types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong> (no opportunity splits forecasts), <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

- **[Monthly and Quarterly Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_types_intro.htm&release=264.0.0&type=5)**  
    In the Forecasts page, the summary shows forecasts for individual months or quarters and a range of months or quarters, depending on the settings your Salesforce admin defines. Your admin can also enable custom periods.
- **[Revenue and Quantity Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_types_intro.htm&release=264.0.0&type=5)**  
    Calculate forecasts on revenue or quantity.
- **[Custom Measure Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_types_intro.htm&release=264.0.0&type=5)**  
    Project sales to best reflect how you do business, using a custom currency or custom number field as the measure in a forecast type.
- **[Overlay Splits Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_types_intro.htm&release=264.0.0&type=5)**  
    Track revenue from sales team members who help close opportunities but aren’t directly responsible for them.

#### See Also

- [Change Your Forecast Date Range on the Forecasts Page](https://help.salesforce.com/s/articleView?id=sales.forecasts3_setting_user_forecasts_date_range.htm&release=264.0.0&type=5 "Your Salesforce admin sets up a default forecast date range display. For example, your default can be three months into the future. Use this range, or change the date range that’s shown for your own forecast.")
- [View Forecasts from Different Perspectives](https://help.salesforce.com/s/articleView?id=sales.forecasts3_changing_data_source.htm&release=264.0.0&type=5 "If your Salesforce admin activates multiple forecast types, select the forecasts that are relevant to you as tabs on the forecast page. Then, you can quickly access each tab to review your forecast from different perspectives.")
- [Considerations for Multiple Currencies in Salesforce Forecasting](https://help.salesforce.com/s/articleView?id=sales.forecasts3_multiple_currencies.htm&release=264.0.0&type=5 "If your company uses forecasts and multiple currencies, your Salesforce admin chooses a forecast currency and enables forecast types. The forecast currency is your corporate currency or each forecast owner’s personal currency.")
- [Adjustments in Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_adjustments_overview.htm&release=264.0.0&type=5 "A forecast adjustment indicates an assessment about the sales value that a forecast manager or sales rep feels confident of closing during of the forecast period. Adjusting Best Case and Commit forecasts values is a way to accurately gauge where a sales team is on their path to hitting its sales numbers. An adjustment doesn’t change the underlying gross rollup and doesn’t appear in reports. It just adds a layer of detail to a forecast.")
- [Define a Default Forecast Date Range](https://help.salesforce.com/s/articleView?id=sales.forecasts3_defining_forecasts_range.htm&release=264.0.0&type=5 "The forecasts grid shows forecasts for individual months or quarters and a range of months or quarters, depending on your settings. A one month forecast period is set for you, but you can change the range as needed.")

## Monthly and Quarterly Pipeline Forecasts

In the Forecasts page, the summary shows forecasts for individual months or quarters and a range of months or quarters, depending on the settings your Salesforce admin defines. Your admin can also enable custom periods.

Depending on your settings your admin defined, you can forecast up to 15 months, 15 fiscal periods, or 8 quarters in the future or past. If your forecast range includes the current month, period, or quarter, the forecasts page shows the current month, period, or quarter. Otherwise, the first month, period, or quarter of the range is selected. Regardless of whether your company uses monthly or quarterly forecasts, forecast managers can use quotas and adjust their subordinates’ forecasts. Quota and adjustment periods are based on the period settings.

The forecast date range becomes the default for all forecast users. Users can keep this default or select a different date range for their own forecasts. After users change their individual forecast date range, admins can’t override them. However, when an admin changes the _period_ display from monthly to quarterly or quarterly to monthly, the change is reflected in all users’ forecasts.

## Revenue and Quantity Pipeline Forecasts

Calculate forecasts on revenue or quantity.

For example:

- A sales manager wants to forecast using revenue because the sales vice president sets quota amounts based on the U.S. dollar.
- A sales rep wants to forecast using quantity because of an incentive to sell 10,000 units of a promotional product.

To forecast revenue and quantity for the same data source, such as the Opportunity object, your Salesforce admin can create a forecast type for each, and you can switch between them on the forecasts page.

For details about what data each forecast type is based on, see [Pipeline Forecast Types](https://help.salesforce.com/s/articleView?id=sales.forecasts3_forecast_types_overview.htm&release=264.0.0&type=5 "Forecast types represent your sales teams’ projected sales from a different perspective. Each type can be set up to use different data, measures, dates, and filters to gather the forecast information that is most relevant to your business.").

## Custom Measure Pipeline Forecasts

Project sales to best reflect how you do business, using a custom currency or custom number field as the measure in a forecast type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong> and <strong>Unlimited</strong> Editions with Sales, and for an additional cost in <strong>Enterprise</strong> Edition</td></tr></tbody></table>

A measure is used to calculate forecasts. Measures are based on number (quantity) or currency (revenue) fields from the object being that information is gathered from for a forecast. By default, and depending on the object you use, you can calculate forecasts based on revenue using the standard Amount, Revenue, or Total Price fields or by quantity using the Quantity field. Depending on the object you select for a forecast type, one or more of these fields are available to select as the measure for that type.

If you have a specific business model that requires the forecast calculations to happen using values from a custom currency or number field that you use to capture revenue or quantity. Depending on the object used for forecasts, this custom field is then available and selected as the measure in a forecast type.

Use these field types to define a custom field that is available as a custom measure in a forecast type.

- Currency: Use a custom currency field to forecast on revenue. For example, create a custom currency field to capture Monthly Recurring Revenue or Annual Contract Value to create forecasts on those values. A custom currency field as a custom measure is available if you base forecasts on Opportunity, Opportunity Product, Opportunity Split, or Line Item Schedule objects.
- Number: Use a custom number field to forecast on quantity. For example, create a custom number field to capture the number of Net New Subscriptions to create forecasts on those values. A custom number field as a custom measure is available if you base forecasts on the Opportunity, Opportunity Product, or Line Item Schedule objects.

When using a custom measure, be sure to select the field that you’re using as a measure as one of the fields available as a column in the opportunity list on the forecast page. If users don’t have access to the custom field used for the measure, they can still see the forecasts based on the measure. They can’t see the values for the custom field in the opportunity list.

### Notes About Salesforce Classic

In Salesforce Classic, you can forecast on custom currency fields via an opportunity split, if the custom field is enabled for opportunity splits. The opportunity owner automatically receives a 100% split for the field. So, if your company doesn’t plan to use splits with the field, the rollup is the same as if no splits existed.

#### See Also

- [Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US)
- [Pipeline Forecast Types](https://help.salesforce.com/s/articleView?id=sales.forecasts3_forecast_types_overview.htm&release=264.0.0&type=5 "Forecast types represent your sales teams’ projected sales from a different perspective. Each type can be set up to use different data, measures, dates, and filters to gather the forecast information that is most relevant to your business.")

## Overlay Splits Forecasts

Track revenue from sales team members who help close opportunities but aren’t directly responsible for them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Sales</td></tr></tbody></table>

As a sales manager, use revenue splits for crediting team members who are directly responsible for opportunities. To provide more flexibility with how you assign credit for opportunities, you can use overlay splits. Overlay splits help you and other team members allocate credit to overlay sales roles for working on opportunities. Overlay splits can add up to any percentage of the opportunity amount, sometimes exceeding 100%. For example, your sales team can include sales engineers, product specialists, or partners who help close deals but aren’t directly responsible for them.

When you forecast on overlay splits, forecast amounts roll up through the role hierarchy based on the opportunity’s Amount field and the overlay team member’s split percentage.

Let’s say a sales rep, Allison, has an opportunity that includes an overlay split of 50% for sales engineer Owen, who’s working with Allison on the deal. For Allison, the opportunity Amount field rolls up into her opportunity revenue forecast.

Allison’s manager Bryce can view the overlay forecast along with all the other opportunities that his sales engineer team is working on. Bryce can see that Allison is receiving a 100% credit for her deal, which contributes to Allison’s open pipeline total and Bryce’s open pipeline total. If Bryce thinks the deal could close for a higher amount, he can adjust the commit or best case forecast amount.

![Overlay split rollup into manager forecast in Lightning Experience](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/forecasts3/forecasts3_sfx_overlay_split_rollup.png)