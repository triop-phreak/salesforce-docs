---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09bdf071b62bd398286fd26d9a72f9429a811061ef19edef8b917882611955b8
title: Build a Smarter Pipeline with Einstein Forecasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/einstein_sales_forecasting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.einstein_sales_forecasting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0dd3c2af898183c2e6ba04aa48e7fe13daeaed38e5644fbb17222cb6b09583a8
description: Take the guesswork out of forecasting. Einstein Forecasting uses AI technology to bring more certainty and visibility to your forecasts. Improve forecasting accuracy, get forecast predictions, and track how sales teams are doing.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Build a Smarter Pipeline with Einstein Forecasting

Take the guesswork out of forecasting. Einstein Forecasting uses AI technology to bring more certainty and visibility to your forecasts. Improve forecasting accuracy, get forecast predictions, and track how sales teams are doing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and for an extra cost in <strong>Enterprise</strong> Edition</td></tr></tbody></table>

   
| What’s Available | Lightning Experience | Salesforce Classic | CRM Analytics Mobile App |
| --- | --- | --- | --- |
| Prediction column | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/resources-global/_corporate/images/checkmark.png) | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/resources-global/_corporate/images/checkmark.png) |   |
| Prediction details | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/resources-global/_corporate/images/checkmark.png) | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/resources-global/_corporate/images/checkmark.png) |   |
| Prediction trend graph | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/resources-global/_corporate/images/checkmark.png) |   |   |
| Prediction summary graph | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/resources-global/_corporate/images/checkmark.png) |   | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/resources-global/_corporate/images/checkmark.png) |

## Einstein Predictions

When Einstein Forecasting is enabled, the summary on the forecasts page shows the Einstein prediction column. The values in this column are the median predicted amounts for each manager’s team. Predictions are based on opportunities within the Best Case and Commit forecast categories.

- Sometimes a prediction isn’t shown, such as when sufficient historical data isn’t available or the prediction range is too large to be useful.
- Predictions are always in US dollars, unless you use multiple currencies. In that case, the amounts are converted to the currency selected by the user, using the static conversion rate set by the Salesforce admin.

Select a value in the prediction column to show more details about the prediction.

![The Einstein prediction details side panel, with 4 columnns](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/einstein_sales/images/einstein_forecasting_details.png)

The details panel gives you a comprehensive overview of the prediction.

- Range—The full range of the prediction value, which is used to calculate the median value in the prediction column.
- Breakdown—A closer look at how Einstein came up with the prediction. These values include:
    - Wins from Existing Deals: Opportunities that are predicted to close during the current forecasting period.
    - Wins from New Deals: Recently created opportunities that are predicted to close during the current forecasting period.
    - Pulled In: Opportunities that originally had close dates during a later forecasting period but are “pulled in” and predicted to close during the current forecasting period.
- Top Factors—Details about what contributed to the prediction. For example, perhaps your team closed more deals in a particular month compared to the past month. Or your team has more open deals in the pipeline, increasing the likelihood of closing more deals.

## Weekly Changes Chart for the Current Period

From the forecasts page, switch from grid view to chart view to see a visualization of your own predicted closing within the current forecast period. The key performance indicators give you an overall sense of how you’re doing and how your numbers compare with Einstein’s predictions.

![The Forecasting changes chart, with the Einstein prediction line in highlighted in blue](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/einstein_sales/images/einstein_forecasting_changes_chart.png)

The Einstein Prediction This Week metric shows the forecasted value that Einstein predicts will be Closed Won by the end of the current week. The dotted projection line in the chart indicates the forecasted value that Einstein predicts will be Closed Won from this week through to the end of the forecast period. The predicted value at the end of the forecast period is also shown in the Einstein Prediction column for the forecast period in the forecast grid view.

#### See Also

- [Enable Einstein Forecasting](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_forecasting_setup.htm&release=264.0.0&type=5 "Provide your forecast managers with AI-powered intelligence that improves forecasting accuracy, predicts results, and tracks how sales teams are doing.")
- [Considerations for Setting Up Einstein Forecasting](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_forecasting_considerations.htm&release=264.0.0&type=5 "Before setting up Einstein Forecasting, review the requirements and considerations.")
- [Understand How Einstein Creates Your Forecasting Prediction](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_forecasting_adjustments.htm&release=264.0.0&type=5 "Learn about the process Einstein uses to determine your forecast prediction.")