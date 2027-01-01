---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5df2e58e7fcad28e34cfaaa2da93747347370c848f0c0e4dfe0a47f08468c58b
title: Extensible Data 360 Visualization Cards in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_viz_flexcards_general_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_viz_flexcards_general_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d3112ab5889bc4cad0fde267af11b1040a8af146b4e29f6ab05fec9c6c1d5ad
description: Configure Data 360 Visualization flexcards to visualize any data that’s stored in Data 360 in the Manufacturing app. Use the extensible flexcards to configure data source and visualization properties based on your implementation of Data 360 and your unique process needs. Add the flexcards to the desired record pages and specify the display name, help text, line chart, and other properties by using the Lightning App Builder.
products:
  - Manufacturing
release: "264"
---
# Extensible Data 360 Visualization Cards in Manufacturing Cloud

Configure Data 360 Visualization flexcards to visualize any data that’s stored in Data 360 in the Manufacturing app. Use the extensible flexcards to configure data source and visualization properties based on your implementation of Data 360 and your unique process needs. Add the flexcards to the desired record pages and specify the display name, help text, line chart, and other properties by using the Lightning App Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Add the DataCloudVisualizationParentCard flexcard to any record page in the Manufacturing app and show data model object values as synced from Data 360. While the predefined flexcards show key performance metrics that are derived from the Asset Telematics Event data model objects, you can use the DataCloudVisualizationParentCard flexcard to visualize values from any data model object in Data 360.

Add the DataCloudVisualizationCalculatedInsightsParentCard flexcard to any record page in the Manufacturing app and show calculated insight values as synced from Data 360. While the predefined flexcards show calculated insights that are part of the Manufacturing data kit, you can use the DataCloudVisualizationCalculatedInsightsParentCard flexcard to visualize calculated insights that your admin creates or deploys from other data kits.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example

Scenario 1: Visualize Data From Data Model Objects

Sales managers at Smale Constructions want to view the number of fault events and critical events for an asset over the past year. They can easily derive this information from the Asset Performance Summary data model object in Data 360. This object stores telematics data for a specific period range.

The admin adds the DataCloudVisualizationParentCard flexcard on the Asset page, and specifies the Asset Performance Summary data model object as the visualization source. The admin specifies the metric properties and line chart properties of the flexcard.

Scenario 2: Visualize Data From Calculated Insights

Sales managers at Smale Constructions want to understand the engagement level of a customer based on the number of positive ratings for products and services purchased and the number of warranty renewals. They can easily derive this information from the Customer Engagement insight, a custom-calculated insight that the admin has created that the admin has created in Data 360.

The admin adds the DataCloudVisualizationCalculatedInsightsParentCard flexcard on the Account page, and specifies the Customer Engagement calculated insight as the visualization source.

- **[Visualization of Metrics in Data Model Objects in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_viz_dmo_reference.htm&release=264.0.0&type=5)**  
    The DataCloudVisualizationParentCard flexcard shows up to six metrics and a line chart based on data stored in data model objects. Use the flexcard to track and visualize critical metrics related to asset, asset operation, asset operator, account, or any other part of your business. Add the flexcard to the desired record page. Then, specify the visualization source, metric properties, and line chart properties. For example, you can add the flexcard on the Asset page, and specify Asset Operation Operator Performance as the data model object that’s the source of the visualization. Then, you can configure the card properties to monitor metrics such as the mobile phone usage of the operator, whether the asset was idle during an operation, and the operating style of the operator.
- **[View Metrics from Data Model Objects on an Asset Page in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_viz_dmo.htm&release=264.0.0&type=5)**  
    Sales and service managers at Weltschmarz Distributors can track key metrics from the Asset Telematics Event data model object on an Asset record page in the Manufacturing app.
- **[Visualization of Calculated Insights in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_viz_ci_reference.htm&release=264.0.0&type=5)**  
    The DataCloudVisualizationCalculatedInsightsParentCard flexcard shows values from up to eight calculated insights. Use this flexcard to track key multidimensional metrics related to an account, an asset, a contact, or any other part of your business. Add the flexcard to the desired record page. Then, specify the source, display name, unit of measure, and help text for each calculated insight value that you want to show. For example, you can create calculated insights that measure key performance indicators for an account, such as average deal size, deal closure level, engagement level, and opportunity win rate. You can then add the flexcard on the Account page, and specify the calculated insights as the visualization source.
- **[View Calculated Insights on an Account Page in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_viz_ci.htm&release=264.0.0&type=5)**  
    Sales and service managers at Weltschmarz Distributors can track key calculated insights on an Account record page in the Manufacturing app.