---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9bf3f8d8b4dac48c8ea69884b11797f6b8bc9fe19745e265c828371fe9aaef9
title: Omnistudio Components for Metrics Visualization in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_data_cloud_visualization_dmo_os_comp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_visualization_dmo_os_comp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f58b0bd7cda9999f05e8a42c3bea80a85f80a88bf032651d4839dd290cdbfb03
description: Multiple Omnistudio components help users visualize the metrics stored in data model objects in Data Cloud on record pages such as the Account, Asset, and Vehicle pages.
products:
  - Automotive
release: "264"
---
# Omnistudio Components for Metrics Visualization in Automotive Cloud

Multiple Omnistudio components help users visualize the metrics stored in data model objects in Data Cloud on record pages such as the Account, Asset, and Vehicle pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Flexcards

Here are the predefined flexcards for visualizing the data stored in data model objects.

 
| Name | Description |
| --- | --- |
| DataCloudVisualizationParentCard | Parent flexcard that contains child cards. DataCloudVisualizationParentCard can be configured to visualize data from the data model object of your choice. Use the Lightning App Builder to add this card to a record page and specify the visualization source, metric properties, and line chart properties. |
| AssetDataModelObjectsParent | Parent flexcard that contains child cards. AssetDataModelObjectsParent includes preset configurations to show the data stored in the Asset Telematics Event data model object. Use the Lightning App Builder to add this card to the Asset record page. |
| VehicleDataModelObjectsParent | Parent flexcard that contains child cards. VehicleDataModelObjectsParent includes preset configurations to display data stored in the Vehicle Telematics Event data model object. Use the Lightning App Builder to add this card to the Vehicle record page. |
| DataCloudVisualizationSectionCard | Organizes the metrics and the line charts in a section. By default, there’s one section in a parent card. To create more sections, add the DataCloudVisualizationSectionCard flexcard to the required parent card. |
| DataCloudVisualizationMetricsCard | Shows aggregated data from a data model object for up to six metrics. To show more metrics, add the DataCloudVisualizationMetricsCard to the required section card. |
| DataCloudVisualizationLineChartParent | Contains the DataCloudVisualizationLineChart card and shows the details of the line chart. To show more line charts, add the DataCloudVisualizationLineChartParent to the required section card. |
| DataCloudVisualizationLineChart | Shows a line chart that visually represents the data from a data model object. |

Here’s the hierarchy of the child flexcards nested in the parent flexcards.

- DataCloudVisualizationParentCard or AssetDataModelObjectsParent or VehicleDataModelObjectsParent
    - DataCloudVisualizationSectionCard
        - DataCloudVisualizationMetricsCard
        - DataCloudVisualizationLineChartParent
            - DataCloudVisualizationLineChart

## Integration Procedure

Here’s the predefined integration procedure for visualizing data in data model objects.

 
| Name | Description |
| --- | --- |
| DataCloudVisualizationDisplayData | Shows the data stored in a data model object on the Data Cloud visualization cards. |

## Omnistudio Data Mapper

Here’s the predefined data mapper for visualizing data in data model objects.

 
| Name | Description |
| --- | --- |
| DataCloudVisualizationDataTransformation | Transforms the data stored in a data model object to a specific format to show the data on the Data Cloud visualization cards. |