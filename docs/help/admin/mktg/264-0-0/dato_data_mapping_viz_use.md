---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc96ec6e1463db0e9e7a391ac037e91df725ffa6cda71997c9d5fda5308a8513
title: Use the Data Mapping Visualizer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_mapping_viz_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_mapping_viz_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b5154fde5f034207ca0cfce046ad60a97437094994ff12c56beab1a3326be6f
description: Use the Data Mapping Visualizer tool to view an animated display of mapped data in your Marketing Cloud Intelligence workspace.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Use the Data Mapping Visualizer

Use the Data Mapping Visualizer tool to view an animated display of mapped data in your Marketing Cloud Intelligence workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46503e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46503e38 ">To use the data mapping visualizer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46503e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From the Connect & Mix tab, select Data Streams, and then Data Mapping Visualizer.
    
    ![data\_mapping](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_mapping_viz_main.png)
2. The Data Mapping Visualizer has two columns
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">External Data</strong></td><td class="slds-cell-wrap">where the Source data is grouped.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">My Data Model</strong></td><td class="slds-cell-wrap">where the Marketing Cloud Intelligence entities are grouped.</td></tr></tbody></table>
3. Hover over the entity to see a visual display of how the entities are connected in the other column based on the mapping configurations. For example, hover over an External Data entity to see the connected fields highlighted in the My Data model column. ![data\_model\_select](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_mapping_viz_select.png)
4. To keep a connection with a specific entity, click the selected entity. The selected entity stays highlighted when you continue scrolling. For example, when you’re scrolling through a long list on the Data Model column or if you want to compare your mapped data to another file.
5. When an entity is selected you can view the contents of a mapping formula at the lowest level of the drill-down on both columns. For example, if you drill down to the source field level on the **External Data** column and the **Data Model** column you can see the mapping formulas. A formula icon appears when a source field is mapped using a mapping formula. To view the mapping formula contents, click the icon. ![data\_drill\_down](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_mapping_viz_drill.png)