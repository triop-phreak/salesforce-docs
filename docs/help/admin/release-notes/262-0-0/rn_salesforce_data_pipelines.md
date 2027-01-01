---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e8efde26c4ee26b73390786de5e5da4ddf2489e5cbb8f0c985666f87baf637f
title: Salesforce Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_salesforce_data_pipelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_data_pipelines.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a7f728fe7438c09b328fb9eecdeceb1bc3efe477f47ae122d85d36f647c7a7e
description: Inspect your Data Prep recipes for performance and troubleshooting. Export recipe schedules for your external calendar. Upload and download your recipes directly from Data Manager.
products:
  - Cross Cloud
release: "262"
---
# Salesforce Data Pipelines

Inspect your Data Prep recipes for performance and troubleshooting. Export recipe schedules for your external calendar. Upload and download your recipes directly from Data Manager.

- **[Increase Performance and Reliability with the Salesforce Data Pipelines Recipe Inspector](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_pipelines_integrate_recipe_inspector.htm&release=262.0.0&type=5)**  
    Use the recipe inspector to troubleshoot issues and improve performance. Deep-dive into your recipe jobs to view the detailed information at each stage of the flow. Monitor individual node performance and status. You can quickly identify a slow join or a transformation node that failed to make fixes immediately.
- **[Export Recipe Schedules to Your External Calendar for Easy Tracking](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_pipelines_integrate_recipe_schedule_export.htm&release=262.0.0&type=5)**  
    Export your Salesforce Data Pipelines recipe schedules as calendar format (ICS) for quick reference and visibility in your calendar. For instance, share a recipe's run schedule with stakeholders in other teams to coordinate data readiness and reporting deadlines.
- **[Simplify Recipe Backup with Direct Upload and Download in Data Manager](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_pipelines_integrate_recipe_upload_download.htm&release=262.0.0&type=5)**  
    Save time and clicks accessing your Salesforce Data Pipelines recipe JSON for backups or editing. Now you can upload and download your recipes directly from Data Manager, without opening the recipe editor.
- **[Improve Snapshot Data Recipe Performance with Optimized Upsert and Delete Actions (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_pipelines_integrate_optimized_upsert_delete_ga.htm&release=262.0.0&type=5)**  
    Decrease processing time with quicker data recipe runs. Instead of processing all rows in the snapshot data, the optimized upsert and delete actions run incrementally on subsets of the data resulting in faster runs. This feature is now generally available.
- **[Output Your Salesforce Data Pipelines Data to Azure Data Lake (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_pipelines_integrate_azure_data_lake_output_connection_ga.htm&release=262.0.0&type=5)**  
    Write your data from Salesforce Data Pipelines into Microsoft’s Azure Data Lake with the Azure Data Lake output connector. Write recipe output datasets as one or more .csv files to your data lake, improving your overall business processes with better data. For example, you can output processed and transformed customer service data to help your team improve customer satisfaction. This feature is now generally available.