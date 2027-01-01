---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2f40c9afaf4fa7fa4b664c44eb2524a4c4e88ef247908a7b9e13da9b7035512
title: Create a Consumption-Based Forecast Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts_consumption_create_forecast_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts_consumption_create_forecast_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27be3211bf1bcba988324234c077fcbed1393c7c7b1ae679fa92603de48f3a34
description: You configure a consumption-based forecast type by selecting the data source for your forecast, setting up forecast rollups, choosing columns to display, and selecting the date type for forecast calculations. After you complete the setup, the forecast type appears as a tab on the forecasts page, where your teams can view and forecast revenues.
products:
  - Sales Cloud
release: "264"
---
# Create a Consumption-Based Forecast Type

You configure a consumption-based forecast type by selecting the data source for your forecast, setting up forecast rollups, choosing columns to display, and selecting the date type for forecast calculations. After you complete the setup, the forecast type appears as a tab on the forecasts page, where your teams can view and forecast revenues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong> with Sales, and in <strong>Agentforce 1 Sales Edition</strong></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note

Before you configure a consumption forecast type, make sure you configure the required permissions and set up Data 360.

1. From Setup, in the Quick Find box, enter Forecasts Settings, and then select **Forecasts Settings**.
2. In the Available Consumption Forecast Types section, click **Add a Forecast Type**.
3. Fill in the details in each section and save your changes.
4. To complete the setup flow, click **Save & Close**.
    
    The new forecast type appears in the list of Available Consumption Forecast Types on the Forecasts Settings page. Your new type has an inactive status.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_tip.png)
    
    Tip
    
    To activate the forecast type immediately, **click Save & Activate**.
5. To make the new forecast type available on the forecasts page, return to the Forecasts Settings page and select **Activate** from the quick actions for the forecasts type. You can have up to four active forecast types at one time. To edit an active forecast, such as choosing the columns to display, or changing forecasts roll-up, click **Edit** from the quick actions list for the active forecast.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_warning.png)
    
    Warning
    
    Deactivating a forecast type deletes the related forecasting data.