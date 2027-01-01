---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1da13c08e76d25f50fbe84c1a9ee4398f0f959002acd0bf58a34e6b221ad6c5
title: Add Columns to a Forecast Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts_consumption_add_columns_forecast_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts_consumption_add_columns_forecast_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47270475079ac57585faa3c04ab0bfc55d1a0e87ac4356d036752f501bd964d1
description: To show forecast measures on the forecasts page, add columns to the grid. You can add up to nine columns, including the quota column.
products:
  - Sales Cloud
release: "264"
---
# Add Columns to a Forecast Type

To show forecast measures on the forecasts page, add columns to the grid. You can add up to nine columns, including the quota column.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong> with Sales, and in <strong>Agentforce 1 Sales Edition</strong></td></tr></tbody></table>

You can add two types of columns: measure and quota. Use measure columns to show forecast values of data type Number or Currency. Use quota to show your team’s quotas along with other measures.

The quota column is optional, and to show it, enable Show Quotas on the Forecast Settings page and define quotas to your team. See [Setting Up Quotas in Salesforce Forecasting](https://help.salesforce.com/s/articleView?id=sales.forecasts3_quotes_intro.htm&type=5&language=en_US)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_important.png)

Important

Add the quota column while creating a forecast type. Otherwise, you can’t add it later.

1. From Setup, in the Quick Find box, enter Forecasts Settings, and then select **Forecasts Settings**.
2. In the Available Consumption Forecast Types section, click **Add a Forecast Type** or open the forecast type in which you want to add columns.
3. Open the Define What You Want to Measure section and click **Add Column**.
4. Fill in the details and click **Save** to return to the Define Columns to Display section
5. To position the column in the correct order in the forecast type, click **Manage Column**.
6. Click **Save & Close**.