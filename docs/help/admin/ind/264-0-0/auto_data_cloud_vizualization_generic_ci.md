---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e6f7879654a8b2c92efc099b0de74894a7b54d9b881687e5b72e983a1d8ac66
title: Show Custom Calculated Insights on the Vehicle Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_cloud_vizualization_generic_ci.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_vizualization_generic_ci.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e005d4d269f1fa320aee95ac07ef7f7a7d4f25cf1f03a3dcfd786308848bd25
description: Sales managers and service managers at Neo Motors can track multiple calculated insights on a Vehicle page in the Automotive app.
products:
  - Automotive
release: "264"
---
# Show Custom Calculated Insights on the Vehicle Page

Sales managers and service managers at Neo Motors can track multiple calculated insights on a Vehicle page in the Automotive app.

## Scenario

The admin at Neo Motors creates a few custom calculated insights in Data Cloud that provide insights into revenue and profit. The sales and service managers want to see the calculated values for these calculated insights on the Vehicle page.

Here’s how these insights help sales managers take data-driven decisions.

- Quarterly Revenue from Repair and Maintenance: Sales managers can track the aggregated revenue generated per vehicle for each quarter based on periodic checkups, maintenance and repair work, and service plans.
- Dealer Based Sales Profit Margin: Sales managers can track the profit percentage based on sales of all accessories, subscriptions, parts, and services from dealerships.
- Direct Sales Profit Margin: Sales managers can track the profit percentage based on the sales of all accessories, subscriptions, parts, and services from direct orders.

## Understand the Properties of the Card

You can specify these properties in the Lightning App Builder for each calculated insight value shown on the card.

 
| Property | Description |
| --- | --- |
| Calculated Insight Name | The API name of the calculated insight that’s the source of the metric value. |
| Calculated Insight Display Name | The name for the metric that’s shown on the card. |
| Calculated Insight Unit of Measure | The unit of measure for the metric value. |
| Calculated Insight Help Text | The help text that’s shown as a tooltip when a user hovers over the Info icon next to the metric. |

## Review the Card Configuration

To help sales managers view the required calculated insights, the admin must add the DataCloudVisualizationCalculatedInsightsParentCard flexcard to the Vehicle record page, and specify the card properties.

The admin edits the Vehicle record page to open the Lightning App Builder. They drag the Flexcard component to the page and select the DataCloudVisualizationParentCard flexcard. They specify these properties before they save and activate the changes.

 
| Field | Value |
| --- | --- |
| Calculated Insight 1 Name | Quarterly\_Revenue\_Repair\_Maintenance\_cio |
| Calculated Insight 1 Display Name | Quarterly Revenue from Services |
| Calculated Insight 1 Help Text | Revenue generated per quarter from all service jobs |
| Calculated Insight 2 Name | Dealer\_Based\_Sales\_Profit\_Margin |
| Calculated Insight 2 Display Name | Dealer Based Sales Profit Margin |
| Calculated Insight 2 Help Text | Profit margin from dealership sales |
| Calculated Insight 2 Unit of Measure | Percent |
| Calculated Insight 3 Name | Direct\_Sales\_Profit\_Margin |
| Calculated Insight 3 Display Name | Direct Sales Profit Margin |
| Calculated Insight 3 Help Text | Profit margin from direct sales |
| Calculated Insight 3 Unit of Measure | Percent |