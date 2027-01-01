---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fbdcc7368ae4fc974a01690d16d6b1371cbd87fef27791824af29f8ce2f0644
title: Emissions Forecasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_generate_emissions_forecasts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_generate_emissions_forecasts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98a12c436fc7bdb502e8ca3182d6e170ca3764316dd6d9f69ec25d040763d781
description: In an ever-changing business, you want to forecast emissions based on your past and present emissions and predict how your business will grow in the future.
products:
  - Net Zero
release: "264"
---
# Emissions Forecasting

In an ever-changing business, you want to forecast emissions based on your past and present emissions and predict how your business will grow in the future.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Carbon footprint information and emissions commitment and targets for a defined period are prerequisites to generate forecasts for your emissions.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_important.png)

Important Only the user who created the records or who has Modify All Records access to the records can view or modify the record. To enable a user to access Advanced Account Forecast Set Partners, your Salesforce administrator must enable the Modify All Records access for the user on the Emissions Forecast Facts object and enable View All Records access on the Advanced Account Forecast Set Partner object. For more information about setting permissions, see [Troubleshoot Object and Record Access Issues](https://help.salesforce.com/articleView?id=admin_insufficient_privileges_map.htm&language=en_US).

Create formulas to calculate your forecasts per the requirements of your company. For more information about generating forecasts using advanced account forecasting, see [Holistic Forecasts with Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_parent_concept.htm&language=en_US).

Watch this video to understand more about how to set up emissions forecasting in Net Zero Cloud and drive your sustainability strategy forward.

If you can’t watch the video in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/play_btn.png) Set Up Emissions Forecasting](https://salesforce.vidyard.com/watch/6uDiBDAyYRao8BpnebpBhr).

- **[Generate Emissions Forecasts](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_howto_generate_emissions_forecasts.htm&release=264.0.0&type=5)**  
    Generate forecasts for your emissions based on the current energy consumption data and emissions for an asset source.
- **[Create Account](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_account.htm&release=264.0.0&type=5)**  
    A default Account record for your organization is required for emissions forecasting. Emissions forecasting is supported only for a single account, which represents the entire company for which you are forecasting.
- **[Generate Emissions Forecasts for the First Time](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_generate_emissions_forecasts_for_the_first_time.htm&release=264.0.0&type=5)**  
    Forecast sets are required to generate emissions forecasts. A forecast set contains information necessary to generate the forecast for an account and considers custom dimensions, frequencies, and measures. The emissions forecast for an account is generated based on its business measures, such as revenue or employee count, and the actual emissions data from previous years.
- **[View Emissions Forecasts](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_view_emissions_forecasts.htm&release=264.0.0&type=5)**  
    View emissions forecasts for your account and make the necessary adjustments.
- **[Make Forecast Adjustments](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_make_forecast_adjustments.htm&release=264.0.0&type=5)**  
    Adjust advanced account forecast values during the adjustment period defined by the admin for your user profile.
- **[Filter Emissions Forecasts](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_filter_emissions_forecasts.htm&release=264.0.0&type=5)**  
    You can filter advanced account forecasts by time period and dimensions.
- **[Example: Calculate Emissions Forecast](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_example_calculate_emissions_forecast.htm&release=264.0.0&type=5)**  
    Consider the calculation for the Scope 3 Business Travel emissions activity.