---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6cc0769a344a3b0e9ebcc9b7b97b4d8d236a525c311a68e2f438639e45e3ac3
title: Preconfigured Omnistudio Components for Data Model Object Visualization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_omnistudio_dc_dmo_visualization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_omnistudio_dc_dmo_visualization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5ea6aadfc8dee94b558b3b4e7870c82656a51fa01ea3cdb867ce919d2b0a0cb
description: The flexcards that visualize the data stored in data model objects are built by using Omnistudio. Use a flexcard with preset configurations to visualize data in the Asset Telematics Event data model object on the Asset record page. Or, use and extend the extensible flexcard to visualize data from the data model objects of your choice.
products:
  - Manufacturing
release: "264"
---
# Preconfigured Omnistudio Components for Data Model Object Visualization

The flexcards that visualize the data stored in data model objects are built by using Omnistudio. Use a flexcard with preset configurations to visualize data in the Asset Telematics Event data model object on the Asset record page. Or, use and extend the extensible flexcard to visualize data from the data model objects of your choice.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## FlexCards

DataCloudVisualizationParentCard and AssetDataModelObjectsParent are parent cards. The child cards nested within the parent cards display metrics and line charts.

Review the predefined flexcards for visualizing data stored in data model objects.

 
| Name | Descriptions |
| --- | --- |
| DataCloudVisualizationParentCard | Parent flexcard that contains child cards. You can configure DataCloudVisualizationParentCard to visualize data from the data model object of your choice. Use the Lightning App Builder to add this card to a record page and specify the visualization source, metric properties, and line chart properties. |
| AssetDataModelObjectsParent | Parent flexcard that contains child cards. AssetDataModelObjectsParent includes preset configurations to display data stored in the Asset Telematics Event data model object. Use the Lightning App Builder to add this card to the Asset record page. |
| DataCloudVisualizationSectionCard | Organizes the metrics and the line charts in a section. By default, there’s one section in a parent card. To create more sections, add the DataCloudVisualizationSectionCard flexcard to the required parent card. |
| DataCloudVisualizationMetricsCard | Displays aggregated data from a data model object for up to six metrics. To display more metrics, add the DataCloudVisualizationMetricsCard to the required section card. |
| DataCloudVisualizationLineChartParent | Contains the Data 360 Visualization Line Chart card and displays the details of the line chart. To display more line charts, add the DataCloudVisualizationLineChartParent to the required section card. |
| DataCloudVisualizationLineChart | Displays a line chart that visually represents data from a data model object. |

Here’s the hierarchy of the child flexcards nested in the parent flexcards.

- DataCloudVisualizationParentCard or AssetDataModelObjectsParent
    - DataCloudVisualizationSectionCard
        - DataCloudVisualizationMetricsCard
        - DataCloudVisualizationLineChartParent
            - DataCloudVisualizationLineChart

## Integration Procedure

Review the predefined integration procedure for visualizing data in data model objects.

 
| Name | Descriptions |
| --- | --- |
| DataCloudVisualizationDisplayData | Displays the data stored in a data model object on the Data 360 visualization cards. |

## Omnistudio Data Mapper

Review the predefined data mapper for visualizing data in data model objects.

 
| Name | Descriptions |
| --- | --- |
| DataCloudVisualizationDataTransformation | Transforms the data stored in a data model object to a specific format to display on the Data 360 visualization cards. |