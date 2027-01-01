---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3fa9bee77f9b2ab3cb7d785c31795f73d652ce1746971f4840033d66f57e38b
title: Emissions Forecast and What-If Analysis Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_analytics_whatif_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_analytics_whatif_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e0b6ec484785d2d2554c4aae804f0bbe0c0240d12902c6346be003d9b451ae7
description: Use the Emissions Forecast and What-If Analysis dashboard to gain insights into your organization's emissions forecast, analyze fairness scenarios, and visualize potential outcomes. Use the interactive What-If Analysis feature to experiment with various forecast metrics and see how adjustments to these values impact the total emissions.
products:
  - Net Zero
release: "264"
---
# Emissions Forecast and What-If Analysis Dashboard

Use the Emissions Forecast and What-If Analysis dashboard to gain insights into your organization's emissions forecast, analyze fairness scenarios, and visualize potential outcomes. Use the interactive What-If Analysis feature to experiment with various forecast metrics and see how adjustments to these values impact the total emissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where <span>Net Zero Cloud</span> and CRM Analytics for <span>Net Zero Cloud</span> are enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note To set up the Net Zero Analytics app with the Emissions Forecast and What-If Analysis dashboard, use the [guided setup](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_easy_guided_setup.htm&language=en_US). During setup, you have the option to import data from an external source to view key metrics and insights in the What-If Analysis dashboard. Ensure to import at least the [business metric data](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_emission_forecasts_whatif_import_csv.htm&language=en_US) to install the app and access the What-If Analysis features.

![Emission Forecast and What-If Analysis Dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/analytics_whatif_dashboard.png)

Filter the charts based on region, country, city, asset type, asset name, emission source, stationary asset type, and scope 3 activity.

- Shows how total emissions change over time, based on the forecast metrics (1).
- Shows forecasted emissions metric values by a specified percentage in the What-If Analysis pane (2). Adjust the slider to hypothetically modify the forecast. Increase or decrease these values for specific emission metrics to dynamically update the Emission Trend chart and get a visual representation of the impact of the adjustments on the total emissions forecast.
    - Growth Levers: Move the slider to adjust the growth metrics values by a specific percentage.
    - Emission Reduction Measures: Move the slider to adjust the value of different emission reduction measures by a specific percentage.
- Shows the year-wise emission forecast KPI values and the percentage change compared to the base year (3).
- Shows the country-wise carbon footprint for the organization for the selected year. Use either the Map View or Graph View to analyze the data, to visualize the geographical distribution of emissions, and to identify countries with significant contributions (4).
- Identifies top emission contributors for the selected year to highlight the sources with a significant impact on emissions (5).
- Shows the top Scope 3 emission contributors for the selected year. Scope 3 emissions are indirect emissions from the activities of the organization, that is, emissions from sources not owned or controlled by the organization (6).
- ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note To set up the What-If Analysis dashboard, ensure to configure the emissions target. For more details, see [Set Emissions Targets](https://help.salesforce.com/s/articleView?language=en_US&id=ind.netzero_manager_set_emissions_targets.htm).

Watch this video to understand more about configuring and using the Emissions Forecast and What-If Analysis dashboard.

If you can’t watch the video in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/play_btn.png) Explore the Emissions Forecast and What-If Analysis in the Net Zero Analytics App](https://salesforce.vidyard.com/watch/4xgcmKHfVDLjmaQVpZjVL1).

#### See Also

- [Import Data for Emission Forecasts and What-If Analysis](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_emission_forecasts_whatif_import_csv.htm&type=5&language=en_US)
- [Set Up Net Zero Analytics App](https://help.salesforce.com/s/articleView?id=https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_easy_guided_setup.htm&type=5&language=en_US)
- [Configure CRM Analytics Apps for Net Zero Cloud by Using Guided Setup](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_easy_guided_setup.htm&type=5&language=en_US)