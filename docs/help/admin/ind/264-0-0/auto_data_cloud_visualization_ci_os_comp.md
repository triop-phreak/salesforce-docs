---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24a4bedadefb800b5550eab3c7b8f4a2198832a5599c7b2c1e17aa00b956c444
title: Omnistudio Components for Calculated Insights Visualization in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_cloud_visualization_ci_os_comp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_visualization_ci_os_comp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 703e459ed68bfd967d00715f4e238e0727b495a4027c05f6a195abd322e5b511
description: Multiple Omnistudio components help users visualize the calculated insights generated in Data Cloud on record pages such as the Account, Asset, and Vehicle pages.
products:
  - Automotive
release: "264"
---
# Omnistudio Components for Calculated Insights Visualization in Automotive Cloud

Multiple Omnistudio components help users visualize the calculated insights generated in Data Cloud on record pages such as the Account, Asset, and Vehicle pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## FlexCards

The table lists the predefined flexcards for visualizing calculated insights.

 
| Name | Description |
| --- | --- |
| DataCloudVisualizationCalculatedInsightsParentCard | Parent card that contains up to eight cards that show calculated insights. DataCloudVisualizationCalculatedInsightsParentCard can be configured to visualize the calculated insights of your choice. Use the Lightning App Builder to add this card to a record page and specify the visualization source and properties. |
| AssetCalculatedInsightsAssetPageParentCard | Parent card that contains up to eight cards that show calculated insights. AssetCalculatedInsightsAssetPageParentCard includes preset configurations to show calculated insights on assets. Use the Lightning App Builder to add this card to the Asset record page. |
| AssetCalculatedInsightsAccountPageParentCard | Parent card that contains up to eight cards that show calculated insights. AssetCalculatedInsightsAccountPageParentCard includes preset configurations to show calculated insights related to assets. Use the Lightning App Builder to add this card to the Account record page. |
| VehicleCalculatedInsightsVehiclePageParentCard | Parent card that contains up to eight cards that show calculated insights. VehicleCalculatedInsightsVehiclePageParentCard includes preset configurations to show calculated insights related to vehicles. Use the Lightning App Builder to add this card to the Vehicle record page. |
| VehicleCalculatedInsightsAccountPageParentCard | Parent card that contains up to eight cards that show calculated insights. VehicleCalculatedInsightsAccountPageParentCard includes preset configurations to show calculated insights related to vehicles. Use the Lightning App Builder to add this card to the Account record page. |
| DataCloudVisualizationCalculatedInsightsSingleCard | Shows the values for a single calculated insight. Multiple child flexcards are added to the parent flexcard based on the number of calculated insights that the admin wants to show on a page. For example, if the admin wants to show four calculated insights on the Vehicle page, four DataCloudVisualizationCalculatedInsightsSingleCard flexcards are added to the VehicleCalculatedInsightsVehiclePageParentCard flexcard. |

## Integration Procedure

Here’s the predefined integration procedure for visualizing calculated insights.

 
| Name | Description |
| --- | --- |
| DataCloudVisualizationCalculatedInsights | Fetches the calculated insight values from Data Cloud to show them on the parent card. |

## Omnistudio Data Mapper

Here’s the predefined data mapper for visualizing calculated insights.

 
| Name | Description |
| --- | --- |
| DataCloudVisualizationCalculatedInsightsTransform | Transforms the calculated insight values to a specific format to show them on the parent card. |