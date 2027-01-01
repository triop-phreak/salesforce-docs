---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5d250b27cdcfdd3d1efa70e06eaf92dce0dd255db1de19be1ba9e014257bd17
title: Build Batch Data Transforms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_build.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_build.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f09347b25f63ee1b76b2e982d3f44112bafc27df9be08572c947758d324b80b1
description: Ensure that you're getting the most out of your batch data transforms by keeping the following guidelines and recommendations in mind.
products:
  - Data 360
release: "264"
---
# Build Batch Data Transforms

Ensure that you're getting the most out of your batch data transforms by keeping the following guidelines and recommendations in mind.

- **[Best Practices for Batch Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_best_practices.htm&release=264.0.0&type=5)**  
    Keep your Batch Data Transforms fast and reliable by filtering early, keeping data narrow, and avoiding common design pitfalls like exploding joins and data skew. These guidelines cover planning and testing, node selection, join key design, and recommended limits — with the biggest performance gains coming from how you structure your data flow before it reaches joins and aggregations.
- **[Keep DMO Mappings When Deploying Data Transforms via Data Kits](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_deploy_dlo_dmo_mappings.htm&release=264.0.0&type=5)**  
    When you deploy a Data Transform using a Data Kit, the mappings between Output Data Lake Objects (DLOs) and Data Model Objects (DMOs) aren't automatically included. To carry over these mappings, explicitly add the Output DLOs to the Data Kit.
- **[Data Space Filters in Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_data_space_filters.htm&release=264.0.0&type=5)**  
    Data space filter behavior in data transforms differs based on whether the transform uses DLO or DMO inputs. This distinction helps you anticipate which records appear in preview and which records the transform processes when it runs.
- **[Preview Results in a Batch Data Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_preview_results.htm&release=264.0.0&type=5)**  
    Catch mistakes early by reviewing the results of each node and transformation that you add to a batch data transform. Each user can initiate up to 4,000 previews per hour. The preview shows a sample of the latest available data, up to 5,000 rows.
- **[Batch Data Transforms Limitations](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_limitations.htm&release=264.0.0&type=5)**  
    Batch data transforms have the following limitations.
- **[Edit a Batch Data Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_edit.htm&release=264.0.0&type=5)**  
    Make changes to your batch data transforms and save the results.
- **[Delete a Batch Data Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_delete.htm&release=264.0.0&type=5)**  
    Delete any batch data transforms that you no longer need. Deleting a batch data transform doesn’t delete its target data.