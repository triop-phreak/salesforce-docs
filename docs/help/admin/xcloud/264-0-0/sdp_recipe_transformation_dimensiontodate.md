---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbcea29289c58918f0384edc9c4bc1d33dffef0974f9b1936879dfba7ba3c9e7
title: "Text to Date Transformation: Convert the Column Type"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_recipe_transformation_dimensiontodate.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformation_dimensiontodate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2697cd68ac75b216c198ee28b8eb85f215c92e5ff44e6de2b3aa8c345ef40e3d
description: When you load data into a dataset, Salesforce Data Pipelines tags a date column as a text if it contains unexpected string values or dates in different formats. To use date functionality, such as grouping by month, use the Text To Date transformation to change the Text column type to Date.
products:
  - Cross Cloud
release: "264"
---
# Text to Date Transformation: Convert the Column Type

When you load data into a dataset, Salesforce Data Pipelines tags a date column as a text if it contains unexpected string values or dates in different formats. To use date functionality, such as grouping by month, use the Text To Date transformation to change the Text column type to Date.

### Required Editions

## Text to Date Transformation: Convert the Column Type

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26186e44">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26186e44 ">To create a recipe:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26186e44 ">Edit Analytics Dataflows OR Edit Dataset Recipes</td>

          </tr>
        </tbody>
      </table>

1. In the Transform node of a Data Prep recipe, select the text (dimension) column you want to convert to the Date column type.
    
    For example, you standardized the dates in a text column and now want to convert the column type to Date.
2. In the Transform toolbar, select **Text to** | **Date**.
    
    ![The To Date modal showing options to specify the date format.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_dim2date_settings.png)
3. In the Date Format field, select the date format to display the dates.
4. Under Show Results In, select whether the new values appear in a new column and whether to keep the original column.
5. If you elect to create a column, set the label under Column Label.
6. To change more column attributes, click the Column Attributes box, change them, and click **Apply**. ![The Column Attributes box showing the API Name, Output Type, and Date Format for a text column converted to a date column.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_dim2date_moreSettings.png)
7. Click **Apply** to add the transformation to the Transform node. The Preview tab shows the new date component column.
8. To view the Graph area, click the Collapse button (![Collapse button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_collapse.png)).
9. Save the recipe.

Run the recipe to convert the column type to Date and the date values to the specified format. If the transformation can’t parse a date value, it replaces the value with null.