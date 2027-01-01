---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c40bb1c2cd726e2e28fcbcc9ac6febf35bf6d932a5a9fa9da1495903cf194d4f
title: "Transform Node: Transform the Data Before Loading It Into an Output"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_transform_node.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_transform_node.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b61b7addb2634beb9c3ea0528e0e6c271049ac65b59c72d88229d82c93547e5
description: Use a Transform node to manipulate data based on the transformations added to the node. You can add one or more transformations to each Transform node. For example, you can add transformations to concatenate two columns, standardize the formats in a date column, and detect the sentiments of comments in a feedback column. Each transformation modifies the data in a unique way. To manipulate data at multiple stages of a data transform, add a separate Transform node at each stage.
products:
  - Data 360
release: "264"
---
# Transform Node: Transform the Data Before Loading It Into an Output

Use a Transform node to manipulate data based on the transformations added to the node. You can add one or more transformations to each Transform node. For example, you can add transformations to concatenate two columns, standardize the formats in a date column, and detect the sentiments of comments in a feedback column. Each transformation modifies the data in a unique way. To manipulate data at multiple stages of a data transform, add a separate Transform node at each stage.

1. In the batch data transform, select the **Add Node** button (![Add Node button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_add_node.png)) between two nodes or at the end of the batch data transform. To show the Add Node button between two nodes, hover the cursor on the connecting line.
2. In the Add Node dialog box, select **Transform**.
    
    ![The Add Node modal shows all possible nodes that you can add, including the Transform node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_recipe_node_transform.png)
3. In the Preview tab of the details section, select one or more columns for which you want to transform their data.
4. Use the Transform toolbar (1) to add a transformation based on the selected column(s). Each time you add a transformation to the Transform node, it appears in the left panel (2). We refer to each card in the left panel as a step.
    
    ![The Transform toolbar changes based on the type and number of columns selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_transform_choose_transformation.png)
5. To preview the results of a transformation in the Preview tab, select the step in the left panel.
    
    ![The Preview tab previews the results of the selected transformation or node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_integrate_transform_transformation_preview.png)
6. To view the canvas, click the **Collapse** button (![Collapse button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_collapse.png)).
7. If needed, select a node in the canvas to preview the results of the node. It’s always a great idea to preview results to ensure that each node and transformation returns expected results.
8. If needed, add more transformations to the Transform node.
9. Save the batch data transform.