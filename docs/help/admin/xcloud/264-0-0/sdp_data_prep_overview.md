---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cc698e11c48454092e2d99e3abc4b179221870d4e710e3f2da81becb45ea02d
title: Clean, Transform, and Load Data with Data Prep
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_data_prep_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_data_prep_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b02d117d48f8113760f9a656a9b20fd58335e26a972c629823aea970c7d74efb
description: Data Prep provides an intuitive, visual interface in Salesforce Data Pipelines that allows you to easily point-and-click your way to build recipes that prepare data and load it into a target. Use the graph of a recipe to see at a glance where data comes from and how it flows through the recipe to the target. To validate the recipe as you build, preview how raw data is transformed at every step of the way.
products:
  - Cross Cloud
release: "264"
---
# Clean, Transform, and Load Data with Data Prep

_Data Prep_ provides an intuitive, visual interface in Salesforce Data Pipelines that allows you to easily point-and-click your way to build recipes that prepare data and load it into a target. Use the graph of a recipe to see at a glance where data comes from and how it flows through the recipe to the target. To validate the recipe as you build, preview how raw data is transformed at every step of the way.

Watch a Demo: [![Play button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/_corporate/images/play_btn.png) Introducing Data Prep (English Only)](https://salesforce.vidyard.com/watch/dbZ1ibEJJqvN7EkWTuTpNt?)

In Data Prep, a recipe consists of nodes. You can add different types of nodes to a recipe to bring in, manipulate, and write data to a target. Data Prep displays a graph of the recipe and its nodes in the Graph area.

![The large recipe is a lot easier to read bbecause transformations don't appear in the graph.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_large.png)

A Data Prep graph doesn’t show every transformation. It shows only inputs (source data), appends, aggregates, filters, joins, and the output (where the data is written). It also shows transforms, which are groups of transformations that change the raw data, such as concatenation and column type conversions. By hiding lower-level data changes, the graph provides a higher-level, easier-to-read view of the flow of data. We call each object shown in the graph a _node_. A recipe can have multiple Input, Append, Aggregate, Filter, Join, Transform, and Output nodes.

Although the graph doesn’t show individual data transformations, you can select a Transform node (1) in the Graph area to see its transformations in the Details area (2).

![The Steps panel shows all transformations included in the selected Transform node. Preview shows the results for the selected transformation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_transform_details.png)

You can select a transformation step in the left panel of the Details area to preview the results of that transformation in the Preview tab. Similarly, you can select any node in the graph to preview the results of that node.

![The Details area shows all tranformations added to the selected Transform node and the results of the selected transformation step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_transformation_step_preview.png)

When you run a recipe, Salesforce Data Pipelines applies the function of each node on the input data, and then outputs the results to the specified target. If the target is a dataset, you can then use that dataset as input to other recipes.

- **[Data Prep Access Based on Your User Type](https://help.salesforce.com/s/articleView?id=xcloud.sdp_data_prep_security.htm&release=264.0.0&type=5)**  
    Not all Data Prep users in Salesforce Data Pipelines need access to all data prep features. For example, a business analyst doesn’t need to change dataset security to grant themselves and others access to more data. To support advanced and limited Data Prep user types, Salesforce Data Pipelines comes with two user permissions: Edit Analytics Dataflows and Edit Dataset Recipes.
- **[Create a Recipe with Data Prep](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_create.htm&release=264.0.0&type=5)**  
    Use a Data Prep recipe in Salesforce Data Pipelines to clean, transform, and enrich data before loading it into one or more targets. Preview your results as you build the recipe to confirm that the logic is correct.
- **[Manage Recipes](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_data_prep_recipe_manage_monitor.htm&release=264.0.0&type=5)**  
    After you create a recipe, use the Recipes tab to edit and delete them.
- **[Preview Results in a Data Prep Recipe](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_preview_results.htm&release=264.0.0&type=5)**  
    As a best practice in Salesforce Data Pipelines, catch mistakes early by previewing the results of each node and transformation that you add to your Data Prep recipe.
- **[Profile Columns to Understand Data in a Data Prep Recipe](https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_profile.htm&release=264.0.0&type=5)**  
    In Salesforce Data Pipelines, run column profiling on sample data to estimate key stats about columns, such as the frequency of values and percent of columns with missing values. Column profiling is especially useful when you are combining data from different sources, where inconsistencies are often introduced. Column profiles are available only for columns shown in preview.