---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b4f2e5693c818d492157a1b73f6bb108344654d8f24924ae32486938da7a2bc
title: Consumption Forecasting Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts_consumption_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts_consumption_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10dd2b25c9a5aecb15ed3f9a388406f26c1498e054ab6e18eba3688fa16f8922
description: Review key guidelines to get the most out of your consumption-based forecasts.
products:
  - Sales Cloud
release: "264"
---
# Consumption Forecasting Best Practices

Review key guidelines to get the most out of your consumption-based forecasts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong> with Sales, and in <strong>Agentforce 1 Sales Edition</strong></td></tr></tbody></table>

## Performance Considerations

- If you have more than 14 million records for standard and custom objects, you incur higher data credit costs and pages load more slowly.
- More frequent parallel page visits can lead to higher costs and latency.
- In deep user hierarchies, higher-level users access a lot more data, which can result in varied runtime and performance.
- Map your sales stages to forecast categories. To increase your forecast accuracy, adjust close probability based on historical data.
- Cold cache can also affect performance.
- To minimize the amount of data that’s accessed, select minimal forecasting periods, such as 3 or 6 months, rather than longer durations like 12, 18, or 24 months.

## Data Volume and Object Management

- To improve forecasting performance, partition measure objects by engagement category and include an event date field.
- To avoid unnecessary data loading, create multiple Data Lake Objects (DLOs) or Data Model Objects (DMOs) for large forecasts. We recommend that you base DLOs on specific products and use one DMO per forecast type.
- Source each DMO from either a CRM data stream or a non-CRM data stream.
- To prevent data errors and ambiguity, avoid combining CRM and non-CRM data streams within the same DMO.
- To consolidate daily or weekly data into one entry per month, group raw data with Data 360 transforms, which reduces data volumes.
- To further optimize data volume, combine multiple measures into one entry where possible.
- To maintain a lean data footprint, keep only the data you need on main DMOs and regularly store older data in different DMOs.
- To optimize data handling in Data Cloud One setup, use separate data spaces for different functions.