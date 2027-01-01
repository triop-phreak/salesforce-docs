---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbc6bd3c16fb8dc9e5d52cc95bde49b5f812bd4b76c934a6c9970d937f0d6d2e
title: Create a Data Fusion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_harmonize_fusion_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_fusion_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ca929fdc9d1e13d8262be664e8f54750012ff2ccf6f3d49207b5f1e534445e5
description: Create a data fusion to link two datasets with a shared dimension together.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Data Fusion

Create a data fusion to link two datasets with a shared dimension together.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66714e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66714e38 ">To create a data fusion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66714e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note You can’t select overarching entities, calculated dimensions, and Web Analytics Page Path dimensions for a data fusion.

1. On the **Connect & Mix** tab, click **Dimensions** and then **Data Fusion**.
2. Click **Add New**.
    
    ![Panel to create a data fusion](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_fusion_create.png)
    
    1. Give the data fusion a unique name (1) and add a description (2).
    2. On the left side, the **Dimension** dropdown (3) lists all the dimensions that are mapped in your workspace. Select the first dimension that you want to create the data fusion for. For example, select Media Buy Key.
    3. After you select a dimension, the Dimension dropdown on the right (4) lists all the dimensions that can be fused with the first dimension. Select the dimension to fuse. For example, select DF Media Buy Key. The **Case-Sensitive** option is selected by default (5). Marketing Cloud Intelligence doesn’t perform data fusions on dimensional values that don’t follow the same capitalization rules.
3. Save your work.