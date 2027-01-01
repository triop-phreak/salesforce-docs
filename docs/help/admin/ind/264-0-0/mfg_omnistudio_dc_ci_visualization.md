---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cfb10f57023237a03cbf9ede8182336aa1a715a597d19178524c94ddc2a4443
title: Preconfigured Omnistudio Components for Calculated Insights Visualization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_omnistudio_dc_ci_visualization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_omnistudio_dc_ci_visualization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea97045d8d25a03ea584c018b9c91c1deeb2a0e7e5de8029c5818dc1f81e82c2
description: The flexcards that visualize calculated insights are built by using Omnistudio. Use a flexcard with preset configurations to visualize predefined calculated insights from the Manufacturing data kit on the Asset and Account record pages. Or, use and extend the extensible flexcard to visualize the calculated insights of your choice.
products:
  - Manufacturing
release: "264"
---
# Preconfigured Omnistudio Components for Calculated Insights Visualization

The flexcards that visualize calculated insights are built by using Omnistudio. Use a flexcard with preset configurations to visualize predefined calculated insights from the Manufacturing data kit on the Asset and Account record pages. Or, use and extend the extensible flexcard to visualize the calculated insights of your choice.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Flexcards

DataCloudVisualizationCalculatedInsightsParentCard, AssetCalculatedInsightsAccountPageParentCard, and AssetCalculatedInsightsAssetPageParentCard are parent cards. The child card is nested within the parent card.

Review the predefined flexcards for visualizing calculated insights.

 
| Name | Descriptions |
| --- | --- |
| DataCloudVisualizationCalculatedInsightsParentCard | Parent card that contains up to eight cards that display calculated insights. You can configure DataCloudVisualizationCalculatedInsightsParentCard to visualize the calculated insights of your choice. Use the Lightning App Builder to add this card to a record page and specify the visualization source and properties. |
| AssetCalculatedInsightsAssetPageParentCard | Parent card that contains up to eight cards that display calculated insights. AssetCalculatedInsightsAssetPageParentCard includes preset configurations to display calculated insights on assets. Use the Lightning App Builder to add this card to the Asset record page. |
| AssetCalculatedInsightsAccountPageParentCard | Parent card that contains up to eight cards that display calculated insights. AssetCalculatedInsightsAssetPageParentCard includes preset configurations to display calculated insights on accounts. Use the Lightning App Builder to add this card to the Account record page. |
| DataCloudVisualizationCalculatedInsightsSingleCard | Displays the values for a calculated insight. Multiple child flexcards are added to the parent flexcard based on the number of calculated insights the admin wants to show on a page. For example, if the admin wants to show four calculated insights on the Account page, four DataCloudVisualizationCalculatedInsightsSingleCard flexcards are added to the AssetCalculatedInsightsAccountPageParentCard flexcard. |

Here’s the hierarchy of the child flexcard nested in the parent flexcards.

- DataCloudVisualizationCalculatedInsightsParentCard, AssetCalculatedInsightsAccountPageParentCard, or AssetCalculatedInsightsAssetPageParentCard
- - DataCloudVisualizationCalculatedInsightsSingleCard

## Integration Procedure

Review the predefined integration procedure for visualizing calculated insights.

 
| Name | Descriptions |
| --- | --- |
| DataCloudVisualizationCalculatedInsights | Fetches the calculated insight values from Data 360 to display on the parent card. |

## Omnistudio Data Mapper

Review the predefined data mapper for visualizing calculated insights.

 
| Name | Descriptions |
| --- | --- |
| DataCloudVisualizationCalculatedInsightsTransform | Transforms the calculated insight values to a specific format to display on the parent card. |