---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f86af52fcf8503858915eff82289442f0b22fd3dc46581417ce3c5f02fd6ee58
title: "Append Node: Stack Rows from Different Sets of Data"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_recipe_append_rows.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_append_rows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 073c6f856cb917779f6e31dd974c6d67786851dfb680fffdfb1a27db4f53757c
description: Use an Append node in a Data Prep recipe in Salesforce Data Pipelines to stack rows from multiple sets of input data into one dataset. For example, use this node to combine sales records from two different Salesforce orgs, each containing sales transactions from a specific region.
products:
  - Cross Cloud
release: "264"
---
# Append Node: Stack Rows from Different Sets of Data

Use an Append node in a Data Prep recipe in Salesforce Data Pipelines to stack rows from multiple sets of input data into one dataset. For example, use this node to combine sales records from two different Salesforce orgs, each containing sales transactions from a specific region.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19801e43">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19801e43 ">To manage and create a recipe:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19801e43 ">Edit CRM Analytics Dataflows OR Edit Dataset Recipes</td>

            </tr>
          </tbody>
        </table>

Let’s look at an example of how you can use append in a recipe. Imagine you’re a company that uses separate Salesforce orgs for your APAC and Africa sales, but you want to report on worldwide sales. You sync the APAC opportunities to Salesforce Data Pipelines, add the data to a recipe, then use an Append node to combine it with the Africa sales data. After you match the columns from both sets of input data, both sets of sales records are combined into the same worldwide opportunity dataset.

![The recipe appends data from two sources, Opportunities - APAC and Opportunities - Africa, and writes the results to a dataset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_graph_append.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_tip.png)

Tip If a recipe column contains unique IDs that identify each row, you must ensure that the appended data doesn't duplicate the IDs. The Append node doesn't remove duplicate records or validate the uniqueness of columns.

1. In a Data Prep recipe that already has at least one Input node, select the Add Node button (![Add Node button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_add_node.png)) between two nodes or at the end of the recipe. To show the Add Node button between two nodes, hover the cursor on the connecting line.
2. In the Add Node box, select **Append**.
    
    ![The Add Node modal shows all possible nodes that you can add, including the Append node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_node_append.png)
3. Select the data to append (1), and then choose which columns to include (2).
    
    ![Select the input data and then the corresponding columns to append.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_node_append_select_data.png)
4. Click **Next**.
    
    Data Prep automatically maps columns from both sets of input data based on matching column names. These mappings are based on API names. You can change the mappings, manually map unmapped columns, or leave columns unmapped. To continuously map all columns as your recipe updates, turn on **Map all columns** in the node details section. To map all columns that don't have corresponding API names, select **Allow schema merge**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)
    
    Note Map all columns is available for datasets only. It is not available for direct data, staged, or connected datasets.
    
    If a column is mapped for one source and not the other, the Append node inserts null values for all source rows to which the column doesn’t apply. For example, the Product ID and Region columns aren’t mapped to Legacy Sales Data source. As a result, the preview shows nulls for these columns for all rows coming from Legacy Sales Data (1). If the reverse is true, and Legacy Sales Data contains rows that aren’t mapped to the recipe columns Product ID and Region, then preview inserts null values in those columns for all rows coming from Legacy Sales Data.
    
    ![The Legacy Sales Data rows show null values for the Product ID and Region columns.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_append_disjointresults.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)
    
    Note If a measure column isn’t mapped to a source and null measure handling isn’t enabled, the Append node inserts zeroes instead of nulls for those source rows.
5. To map two columns, enter the column name from the appended rows next to its corresponding recipe column.
6. To add a column from the appended rows that doesn’t exist in the recipe, click **+** (below the mapped columns) and select the column. Leave the recipe column blank.
7. Click **Apply** to add the node to the recipe.
8. Save the recipe.

When you run the recipe, the Append node combines rows from both sets of input data into the same dataset.