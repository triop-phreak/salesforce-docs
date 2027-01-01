---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 694ab1d0ed53aeea130a45d2bd48fca4f8738c7d75eb2260ef6ef65671116bce
title: Set Up Pipeline Forecasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_setup_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_setup_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a81af651ac5fdc00a914c52b33751dde78dc704cbd10950e2c54cf0e6cfbd75
description: Set up Salesforce so that your teams can work with forecasts based on pipeline opportunities captured in opportunity records.
products:
  - Sales Cloud
release: "264"
---
# Set Up Pipeline Forecasting

Set up Salesforce so that your teams can work with forecasts based on pipeline opportunities captured in opportunity records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_tip.png)

Tip Check out this feature in Salesforce Go! Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

- **[Turn On Salesforce Forecasting and Define Forecast Settings](https://help.salesforce.com/s/articleView?id=sales.forecasts3_defining_forecasts_settings.htm&release=264.0.0&type=5)**  
    Starting in Winter ‘24, forecasting is automatically enabled with default pipeline forecasting settings configured for you. In orgs created before Winter ‘24, you can manually enable forecasting and take advantage of the same default settings for your opportunity-based forecasts. To update the configuration to meet your business processes, visit the Forecasts Settings page in Salesforce Setup.
- **[Define Pipeline Forecast Types](https://help.salesforce.com/s/articleView?id=sales.forecasts3_types_admin_intro.htm&release=264.0.0&type=5)**  
    Use forecast types to specify how Salesforce calculates forecasts. Each forecast type presents projected sales from a different perspective.
- **[Rollup Methods for Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_cumulative_columns_overview.htm&release=264.0.0&type=5)**  
    Learn about methods for rolling up opportunities into forecasts for your sales teams.
- **[Show, Hide, and Reorder Pipeline Forecast Columns](https://help.salesforce.com/s/articleView?id=sales.forecasts3_columns_showhidereorder.htm&release=264.0.0&type=5)**  
    Customize the display of most standard and custom forecast columns on the forecasts page. For example, you can position a custom Most Likely column to appear next to the Open Pipeline column.
- **[Include Other Data in Custom Columns in Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_custom_columns_intro.htm&release=264.0.0&type=5)**  
    Make forecast decisions using all the data that matters to your business by adding custom columns to a forecast. Custom columns can show data that’s imported and referenced, such as Stretch Quota or Internal Booking Target, or a calculated value, such as gap to quota. Having all the information in one place helps you create more precise forecasts without having to turn to other resources.
- **[Manage Opportunity Stage to Forecast Category Mappings for Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.faq_forecasts_category_mapping.htm&release=264.0.0&type=5)**  
    Forecasts rely on how picklist values map between the Stage field and the Forecast Category field on opportunities. For example, if you map the Negotiation/Review stage to the Best Case forecast category, the amounts of your opportunities in Negotiation/Review are included in your Best Case forecast amount. If the stage of an opportunity changes, the probability and forecast category also change.
- **[Customize Pipeline Forecast Categories](https://help.salesforce.com/s/articleView?id=sales.forecasts3_customizing_forecasts_categories.htm&release=264.0.0&type=5)**  
    A forecast category is the category within the sales cycle to which an opportunity is assigned based on its opportunity stage. The standard forecast categories are Pipeline, Best Case, Commit, Omitted (not included in forecasts), and Closed. Salesforce admins can add a Most Likely category in Lightning Experience and rename categories in both single category rollups and cumulative category rollup scenarios.
- **[Set Up Forecasting Agent](https://help.salesforce.com/s/articleView?id=sales.forecasting_agent_setup.htm&release=264.0.0&type=5)**  
    Transform your forecasting process into an intelligent, automated, and agent-guided conversational workflow to help sales teams achieve accurate forecast numbers.
- **[Allow Point-in-Time Pipeline Forecast Submissions](https://help.salesforce.com/s/articleView?id=sales.forecasts3_submissions_setup.htm&release=264.0.0&type=5)**  
    Forecast submissions are sales reps’ or managers’ best estimates of the revenue or quantities they expect to close during the forecast period. As management levels within the sales organization review forecast rollups, they compare the current forecast against the submitted forecast numbers and quota.
- **[Allow Manager Judgments in Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_judgments_setup.htm&release=264.0.0&type=5)**  
    Allow forecast managers to indicate which of their subordinates’ opportunities they have high confidence of closing during the current forecast period. To get the most benefit out of manager judgments, we recommend also enabling managers to make adjustments at the forecast rollup level. Manager judgments are supported for forecast types based on opportunity, opportunity product, and line item schedule objects only.
- **[Set Up Historical Data for Pipeline Forecast Charts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_charts_setup.htm&release=264.0.0&type=5)**  
    To give sales leaders the data they need when viewing forecasting charts, ensure that historical trending is on for Forecasting Item. Also verify that the retention period is set appropriately.
- **[Increase Global Pipeline and Forecast Visibility with Data 360](https://help.salesforce.com/s/articleView?id=sales.sales_data_cloud_forecasts_pipeline.htm&release=264.0.0&type=5)**  
    Use Sales and Data 360 together to see all your revenue predictions and to track different types of income, such as sales, billing, and ad purchases. Compare your forecasts with actual results to make smart adjustments for more accurate forecasts, engage with the right customers to close deals, alter account strategies, and boost your pipeline to meet your sales goals.

#### See Also

- [_Salesforce Forecasting Implementation Guide_](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/forecasts.pdf)