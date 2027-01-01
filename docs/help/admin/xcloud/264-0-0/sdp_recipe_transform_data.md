---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5105266f12c1220c3eb659d07ac164f3404400f3771d35c6248ae45b90a2970
title: "Transform Node: Transform the Data Before Loading It Into a Target"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_recipe_transform_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transform_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f140b63779a835f2189a24d540fc31fa07671500a11df1b1330bf247d2b4cd6
description: Use a Transform node in Salesforce Data Pipelines to manipulate data based on the transformations added to the node. You can add one or more transformations to each Transform node. For example, you can add transformations to concatenate two columns, standardize the formats in a date column, and detect the sentiments of comments in a Feedback column. Each transformation modifies the data in a unique way. To manipulate data at multiple stages of a recipe, add a separate Transform node at each stage.
products:
  - Cross Cloud
release: "264"
---
# Transform Node: Transform the Data Before Loading It Into a Target

Use a Transform node in Salesforce Data Pipelines to manipulate data based on the transformations added to the node. You can add one or more transformations to each Transform node. For example, you can add transformations to concatenate two columns, standardize the formats in a date column, and detect the sentiments of comments in a Feedback column. Each transformation modifies the data in a unique way. To manipulate data at multiple stages of a recipe, add a separate Transform node at each stage.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30797e43">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30797e43 ">To manage and create a recipe:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30797e43 ">Edit Dataset Recipes</td>

            </tr>
          </tbody>
        </table>

Watch a Demo: [![Play button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/_corporate/images/play_btn.png) Prep Your Data with the Transform Node (English Only)](https://salesforce.vidyard.com/watch/ypErLYwbdVUx3ZCtNRRAXk)

1. In the recipe, select the Add Node button (![Add Node button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_add_node.png)) between two nodes or at the end of the recipe. To show the Add Node button between two nodes, hover the cursor on the connecting line.
2. In the Add Node dialog box, select **Transform**.
    
    ![The Add Node modal shows all possible nodes that you can add, including the Transform node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_node_transform.png)
3. In the Preview tab of the details section, select one or more columns for which you want to transform their data.
4. Use the Transform toolbar (1) to add a transformation based on the selected columns .
    
    Each time you add a transformation to the Transform node, it appears in the left panel (2). We refer to each card in the left panel as a _step_.
    
    ![The Transform toolbar changes based on the type and number of columns selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_transform_choose_transformation.png)
5. To preview the results of a transformation in the Preview tab, select the step in the left panel.
    
    ![The Preview tab previews the results of the selected transformation or node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_transform_transformation_preview.png)
6. To view the Graph area, click the Collapse button (![Collapse button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_collapse.png)).
7. If needed, select a node in the graph to preview the results of the node.
    
    It’s always a great idea to preview results to ensure that each node and transformation returns expected results.
8. If needed, add more transformations to the Transform node.
9. Save the recipe.