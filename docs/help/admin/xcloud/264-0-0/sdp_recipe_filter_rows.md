---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cc0c5fc3313958f1e9617aec1c031cc0de5319381caa458d83952f391b0d3bf
title: "Filter Node: Filter Rows"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_recipe_filter_rows.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_filter_rows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a32c36d571145aecf9572247adc46dbd1f7357b82eeaf2cb3ebb3b1ee99907e
description: In Salesforce Data Pipelines, use a Filter node to remove rows that you don’t need in your target. For example, you can filter case records to focus on escalated cases only. Filter values are case-sensitive. Filter nodes next to a direct data input node speed up recipe runs by reducing the number of records pulled into the recipe.
products:
  - Cross Cloud
release: "264"
---
# Filter Node: Filter Rows

In Salesforce Data Pipelines, use a Filter node to remove rows that you don’t need in your target. For example, you can filter case records to focus on escalated cases only. Filter values are case-sensitive. Filter nodes next to a direct data input node speed up recipe runs by reducing the number of records pulled into the recipe.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23749e43">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23749e43 ">To manage and create a recipe:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23749e43 ">Edit CRM Analytics Dataflows OR Edit Dataset Recipes</td>

            </tr>
          </tbody>
        </table>

1. In the recipe that already has at least one Input node, select the Add Node button (![Add Node button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_add_node.png)) between two nodes or at the end of the recipe. To show the Add Node button between two nodes, hover the cursor on the connecting line.
2. In the Add Node dialog box, select **Filter**.
    
    ![The Add Node modal shows all possible nodes that you can add, including the Filter node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_node_filter.png)
    
    A filter node adjacent to a direct data input node is marked with a lightning bolt. This direct data filter limits the number of records loaded into the recipe.
    
    ![The direct data input node is demarcated wtih a lightning bolt.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_filter_direct_data.png)
3. Click the **+** to add a standard filter. A standard filter uses conventional filter operators—equals, does not equal, less than, and so on. For more granularity in your filter options, such as access to string and math functions, select **Add Custom Filter Expression** from the dropdown next to Filters. Filter values for both options are case-sensitive.
    
    If you define a filter condition on a dimension column, you can select a filter value from a list of values in your dataset. For direct datasets and datasets, you can search for all values. Otherwise, you are limited to preview data. If a value doesn’t appear in the list, adjust your sample size or refine your search. Then, click **Add new value** and enter the value.
    
    ![Highlight Add new value function for filter condition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/boxed_filter_doc_screenshot.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)
    
    Note Column search results display up to 250 values for direct datasets and 2000 for datasets.
4. Click **Apply**.
5. To display the current standard filter logic click ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/actions_button.png) and **Add Standard Filter Logic**.
    
    ![The Add Filter Logic option available after selecting the down arrow on the filter node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_node_filter_add_logic.png)
    
    The default AND logic is shown, and each filter component is assigned a number.
6. To edit the logic, click the pencil icon (![Edit logic button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_editTransformation.png)).
    
    ![The Filter node has a pencil icon selectable next to the displayed filter logic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_node_filter_mod_logic.png)
7. Build the filter logic with parenthesis and the AND, OR, and NOT Boolean operators.
    
    ![Add boolean operators to the filter logic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_node_filter_boolean.png)
8. Click **Apply**.
9. Save the recipe.