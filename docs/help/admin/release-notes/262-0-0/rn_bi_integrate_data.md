---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a628b21c44e41eb389b3c022c993e1550b510ede7fc805b2e86aa32e52d2d587
title: Analytics Data Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_bi_integrate_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_data.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2afd3faaeaf54fc36e1089e6c1a204b510ed05fa4bd624f1bed9ff93a9628532
description: Inspect your Data Prep recipes for performance and troubleshooting. Export recipe schedules for your external calendar. Upload and download your recipes directly from Data Manager. Write to multiple Data 360 data lake objects in a single recipe.
products:
  - Cross Cloud
release: "262"
---
# Analytics Data Integration

Inspect your Data Prep recipes for performance and troubleshooting. Export recipe schedules for your external calendar. Upload and download your recipes directly from Data Manager. Write to multiple Data 360 data lake objects in a single recipe.

- **[Increase Performance and Reliability with the CRM Analytics Recipe Inspector](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_recipe_inspector.htm&release=262.0.0&type=5)**  
    Use the recipe inspector to troubleshoot issues and improve performance. Deep-dive into your recipe jobs to view the detailed information at each stage of the flow. Monitor individual node performance and status. You can quickly identify a slow join or a transformation node that failed to make fixes immediately.
- **[Export Recipe Schedules to Your External Calendar for Easy Tracking](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_recipe_schedule_export.htm&release=262.0.0&type=5)**  
    Export your CRM Analytics recipe schedules as calendar format (ICS) for quick reference and visibility in your calendar. For instance, share a recipe's run schedule with stakeholders in other teams to coordinate data readiness and reporting deadlines.
- **[Simplify Recipe Backup with Direct Upload and Download in Data Manager](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_recipe_upload_download.htm&release=262.0.0&type=5)**  
    Save time and clicks accessing your CRM Analytics recipe JSON for backups or editing. Now you can upload and download your recipes directly from Data Manager, without opening the recipe editor.
- **[Streamline Your Data Prep by Writing to Multiple Data 360 Outputs in a Single Recipe](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_multiple_wdc_output.htm&release=262.0.0&type=5)**  
    Consolidate your data prep processes by writing to multiple Data 360 data lake objects (DLO) in a single CRM Analytics recipe. Minimize issues with recipe run limits by consolidating your data prep into one recipe. For example, input your data and use filter nodes to write two distinct, filtered subsets, one to the Marketing DLO and one to the Sales DLO, in a single recipe execution. This reduces complexity and keeps your transformations organized.
- **[Upgrade to OAuth Security for Your Salesforce External Connections](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_salesforce_external_oauth.htm&release=262.0.0&type=5)**  
    Increase data security by using OAuth 2.0 authentication with your Salesforce external input and output connectors. The SOAP `login()` API isn't supported after v64. To maintain data sync, you must upgrade all existing Salesforce external connections to use OAuth before the Winter ‘27 release.
- **[Improve Snapshot Data Recipe Performance with Optimized Upsert and Delete Actions (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_optimized_upsert_delete_ga.htm&release=262.0.0&type=5)**  
    Decrease processing time with quicker data recipe runs. Instead of processing all rows in the snapshot data, the optimized upsert and delete actions run incrementally on subsets of the data resulting in faster runs. This feature is now generally available.
- **[Improve Write to Data 360 Output Performance with Optimized Append, Upsert, and Delete Actions (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_optimized_wdc_operations_ga.htm&release=262.0.0&type=5)**  
    Decrease processing time when writing to Data 360 by overwriting existing Data Lake Objects (DLO) using optimized output operations. Instead of processing all rows of the output data, the optimized append, upsert, and delete operations run incrementally on subsets of the output data, resulting in faster runs. This feature is now generally available.
- **[Output Your CRM Analytics Data to Azure Data Lake (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_azure_data_lake_output_connection_ga.htm&release=262.0.0&type=5)**  
    Write your data from CRM Analytics into Microsoft’s Azure Data Lake with the Azure Data Lake output connector. Write recipe output datasets as one or more .csv files to your data lake, improving your overall business processes with better data. For example, you can output processed and transformed customer service data to help your team improve customer satisfaction. This feature is now generally available.