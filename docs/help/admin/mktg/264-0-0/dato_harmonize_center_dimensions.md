---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59568273f845bd4640c413be4b0152dc339370ef7245f21d3e2c295aadfd033c
title: Manage and Monitor Harmonized Dimensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_harmonize_center_dimensions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_center_dimensions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1dac7252b479a88b17fc7cac4d100300255888d2ecaad9c791f3e7798841e10
description: After harmonized dimensions are created, they appear in a list so you can easily manage them. Add classifications and validations, see previews, find and replace in bulk, and more.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Manage and Monitor Harmonized Dimensions

After harmonized dimensions are created, they appear in a list so you can easily manage them. Add classifications and validations, see previews, find and replace in bulk, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13914e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13914e38 ">To manage and monitor harmonized dimensions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13914e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From the **Connect & Mix** tab, select **Harmonization Center** and then **Harmonized Dimensions**.
2. View all of your harmonized dimensions.
3. To review where the harmonized dimension is used and replace it with another dimension, click **Find/Replace**.
4. To view more details about a harmonized dimension, double-click it.
    
    ![Harmonized dimension panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_num_dim.png)
    
    1. To add another layer of validation, such as a list of products, click **Add Validation** (1).
    2. To classify your harmonized dimension by categories, click **Add Classification**. You’re redirected to the Data Classification page, and the classification rule is filtered according to your selected harmonized dimension (2).
    3. Data Preview shows what’s going to be extracted. In this example, Product 1, Product 2, Product 3, and Product 4 are extracted (3).
    4. For a full view of your data, click **Export** when you want to remove a dimension and then validate your file. For example, if you have four products and you don’t want Product 1 to be included in your data. Export the data, remove Product 1, and then import the file as a validation file (4).
    5. In **EXTRACT**, review what’s going to be extracted (5).
    6. Enter the default string to be returned for unrecognized data (6).
    7. If you created a classification rule that is based on this harmonized dimension it appears in **CLASSIFY**. Edit or delete it from here (7).
5. Click **Done** and save changes.