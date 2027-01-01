---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bc9af51a6463a30547826a1ac33e59f705eb047a7bd1f5125f9277798704ab1
title: Create a Recipe with Data Prep
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_recipe_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15d70d7ff21a7d54a16623b14ea11142dd27b95719edf07358d96cc7e6b53cf5
description: Use a Data Prep recipe in Salesforce Data Pipelines to clean, transform, and enrich data before loading it into one or more targets. Preview your results as you build the recipe to confirm that the logic is correct.
products:
  - Cross Cloud
release: "264"
---
# Create a Recipe with Data Prep

Use a Data Prep recipe in Salesforce Data Pipelines to clean, transform, and enrich data before loading it into one or more targets. Preview your results as you build the recipe to confirm that the logic is correct.

Watch a Demo: [![Play button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/_corporate/images/play_btn.png) Create a Data Prep Recipe (English Only)](https://salesforce.vidyard.com/watch/Vyqfduzo4tGuugdtwKWdM8?)

1. From Data Manager, click **Recipes** or **Dataflows & Recipes**.
2. Click **Create Recipe**.
3. Review the Data Prep welcome mat, and then click **X** to close it.
    
    ![The welcome mat provides an overview of Data Prep.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_data_prep_beta_welcome_mat.png)
4. Click **Select Data**.
    
    ![Choose the input data for the recipe.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_select_data.png)
5. Select the datasets, connected objects, or direct data that you want to include as input for the recipe. If needed, you can add more data to the recipe later.
    
    A direct data reference doesn’t store data in CRM Analytics. Instead, each time the recipe uses direct data, a query gets the data. In Data Manager, SFDC\_Local connections represent data stored in CRM analytics. Therefore, direct data references aren’t included in SFDC\_Local connections.
    
    You can’t use a trended dataset as input data for a recipe.
    
    ![Select the check box next to the object that you want to pull input data from.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_select_data_input_objects.png)
6. In the Selected Columns panel, select either **Custom Columns** to choose the columns to include or **All Columns** to update all columns when the recipe syncs.
    
    By default, up to 50 columns are selected. If you add multiple data source objects, select each row individually to choose its columns. Selected Columns shows only columns for the highlighted row.
    
    ![Select the columns that you want to include in the recipe.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_select_input_columns.png)
7. Click **Next**.
    
    Data Prep adds an Input node to the graph for each input data selection.
8. To add a node to the recipe, click the Add Node button (![Add Node button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_add_node.png)) between two nodes or at the end of the recipe, and then select the node type. To show the Add Node button between two nodes, hover the cursor on the connecting line.
    
    ![The Add Node dialog appears when you click the Add Node button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_addNode.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)
    
    Note If you want to flatten your hierarchy (flatten transformation), do so before you join datasets. If you flatten after the join, the transformation doesn’t create the flatten hierarchy data you expect.
9. Preview the results of each node and transformation that you add to the recipe. Select the node or transformation in the graph. To assist in reviewing the data, from the column’s dropdown menu, you can choose a sort option or freeze the columns displayed on the left of the preview. Clicking a row highlights it. You can then pan to review the column values for that row. To find preview data enter a string in the search box. You can also copy API names and cell values, and hover to see the full value in a cell.
    
    For example, selecting an Aggregate node shows these preview results.
    
    ![The Preview tab shows the results after applying the Aggregate node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_node_preview.png)
10. To edit or delete a node, select the node, click ![Open Node Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_openNodeActions.png), and then select an action.
11. To edit or delete a transformation in a Transform node, select the Transform node, select the transformation step, and then click ![Edit Transformation button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_editTransformation.png) or ![Edit Transformation button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_deleteTransformation.png).
12. To split the recipe into two branches, hover the cursor over the node where the branch begins, click ![Branch Recipe icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_branchRecipe.png), and then select the node type to start the new branch.
    
    You can branch a recipe to write results to multiple output nodes or to transform some of the rows before appending or joining them together again later.
13. To connect, join, or append nodes in the graph, drag the Add Node button (**+**) next to a node or Branch button (![Branch Recipe icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_branchRecipe.png)) on top of another node in the recipe graph. Then select one of the Connect Nodes options.
14. To tell the recipe where to write the results, end the recipe with one or more Output nodes.
15. To save the recipe, click **Save** and enter a recipe name and description.

- **[Nodes for Data Prep Recipes](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_nodes_overview.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, Data Prep provides nodes that let you bring in data, transform it, and write the results to a target. For example, you can use a Join node to add columns from a related object to a recipe. You add nodes in the Graph area of Data Prep. You can string together multiple nodes to sequentially change the flow of the data.
- **[Transformations for Data Prep Recipes](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_transformations_overview.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, Data Prep provides transformations that allow you to prepare, clean, and transform your data. For example, you can use a transformation to create a calculated column based on a formula. You add transformations inside a Transform node. You can string together multiple transformations to manipulate data sequentially.

#### See Also

- [Nodes for Data Prep Recipes](https://help.salesforce.com/articleView?id=analytics.bi_integrate_recipe_nodes_overview.htm&type=5&language=en_US)
- [Transformations for Data Prep Recipes](https://help.salesforce.com/articleView?id=analytics.bi_integrate_recipe_transformations_overview.htm&type=5&language=en_US)
- [Preview Results in a Data Prep Recipe](https://help.salesforce.com/articleView?id=analytics.bi_integrate_recipe_preview_results.htm&type=5&language=en_US)
- [Profile Columns to Understand Data in a Data Prep Recipe](https://help.salesforce.com/articleView?id=analytics.bi_integrate_recipe_profile.htm&type=5&language=en_US)