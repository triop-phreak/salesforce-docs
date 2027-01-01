---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dc5371ae491b2a3352962ed8f15804c6f6389c0063fd5051db7fc1b027f1612
title: View Your Mapped Dimensions and Measurements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_mapping_viz_viewdims.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_mapping_viz_viewdims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12ab3bff2f8a109388787cc8d46bb9fb0765a53adb18a738754d37e5fe23e833
description: View your mapped dimensions and measurements in the My Data Model column by expanding the entities and drilling down to view the mapped dimensions and measurements.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# View Your Mapped Dimensions and Measurements

View your mapped dimensions and measurements in the **My Data Model** column by expanding the entities and drilling down to view the mapped dimensions and measurements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7053e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7053e41 ">To use the data mapping visualizer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7053e41 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. To expand an entity in the My Data Model column (1), click the expand icon (2) on the entity you want to view.
2. You can view the dimensions and measurements the entity contains. For example, the Campaign entity contains two dimensions, Campaign Name and Campaign Key (3).
    
    ![My Data Model Categories for campaign entity](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_mapping_viz.png)
3. To identify the source fields from all sources and data stream types mapped to a certain Marketing Cloud Intelligence dimension, hover over the entity and click the square icon. This can be useful when exploring the data model within a given workspace. While focusing on an entity, the display freezes and the **External Data** column displays sources that are mapped to the selected dimension.