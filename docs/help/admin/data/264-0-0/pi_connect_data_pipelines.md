---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4b9cd5988dc26eb9b700ee9a56354f57487a0a26c51cc4fd75fb165817f5530
title: Data Pipelines in Apromore
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_data_pipelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_data_pipelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1166a13cd5af094a3db6c5a2490ea8b414db999d800bd59e7f0c1683b1cdbf4e
description: When your event log changes over time, connect a data pipeline to keep downstream data up to data. A pipeline extracts data from one or more sources, shapes it into the required format by using a block-based builder, and loads it into an event log on a schedule you set. Apromore keeps your analysis up-to-date with the latest data.
products:
  - Data 360
release: "264"
---
# Data Pipelines in Apromore

When your event log changes over time, connect a data pipeline to keep downstream data up to data. A pipeline extracts data from one or more sources, shapes it into the required format by using a block-based builder, and loads it into an event log on a schedule you set. Apromore keeps your analysis up-to-date with the latest data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

## Data Pipeline Overview

A data pipeline is a workflow that builds and refreshes an event log from one or more source systems. Unlike a one-time file upload, a pipeline runs on a schedule to keep your event log current as your process runs.

You build a pipeline by using a flexible, block-based canvas. A pipeline uses the extract, transform, and load (ETL) process to move data from a source into an event log. You can add component blocks to combine datasets from multiple sources and reshape them before loading the final process log.

## Data Pipeline Use Cases

Connect a data pipeline when your process data lives in a source system and changes over time, and you want your event log to refresh automatically. For example, you can build a pipeline from a history table so that each run adds the latest cases and events. To bring in data that's ready to analyze as a one-time source, upload a file directly. To reuse data you modeled in Data 360, import a data model object.

## Data Pipeline Stages

A data pipeline moves your data through a series of customizable blocks.

Extract

Ingest raw data from a source. You add one or more datasets from a local file, your workspace, or a Data 360 connector pipeline.

Component Blocks (Merge and Transform)

A component block is where you modify, reshape, and combine your raw data. Add at least one component block to your pipeline to bridge your extracted datasets with the final process log. Within a component block, you use a Merge step to combine datasets by using join or append operators, and a Transform step to map columns and apply rules. You can chain multiple component blocks together within a single pipeline to build complex data flows.

Wizard Blocks

A wizard block is a guided flow that automates pipeline creation. Instead of manually mapping fields and building component blocks from scratch, you select a pre-configured data component (such as a Salesforce Clouds object) and the wizard automatically generates the necessary pipeline logic. The wizard chains this new logic onto your existing data. After you configure it, a wizard block appears on your ETL canvas.

Process Log Block (Load)

The final block in your pipeline is where you tag the mandatory semantic columns (`Case ID, Activity,` and `End timestamp`) so Apromore can format your data into an event log. You can then run the pipeline manually or schedule it to run automatically.

To build a pipeline step by step, see [Create a Data Pipeline](https://help.salesforce.com/s/articleView?id=data.pi_connect_data_pipelines_create.htm&release=264.0.0&type=5 "Build a data pipeline by using a block-based builder. You extract data from sources, shape it by using component blocks, and format it into an event log by using a process log block."). To learn how each merge type combines data and how transform rules work, see [Merge and Transform Operations](https://help.salesforce.com/s/articleView?id=data.pi_connect_merge_transform.htm&release=264.0.0&type=5 "When you build an event log from a data pipeline, you merge datasets with a join or append, and you transform columns with rules. Know how each merge type combines data and how a rule applies a condition and a transformation to a column, so that you choose the right operation for your data.").

- **[Merge and Transform Operations](https://help.salesforce.com/s/articleView?id=data.pi_connect_merge_transform.htm&release=264.0.0&type=5)**  
    When you build an event log from a data pipeline, you merge datasets with a join or append, and you transform columns with rules. Know how each merge type combines data and how a rule applies a condition and a transformation to a column, so that you choose the right operation for your data.
- **[Create a Data Pipeline](https://help.salesforce.com/s/articleView?id=data.pi_connect_data_pipelines_create.htm&release=264.0.0&type=5)**  
    Build a data pipeline by using a block-based builder. You extract data from sources, shape it by using component blocks, and format it into an event log by using a process log block.
- **[Schedule a Data Pipeline](https://help.salesforce.com/s/articleView?id=data.pi_connect_data_pipelines_schedule.htm&release=264.0.0&type=5)**  
    Set how often a data pipeline runs. The schedule controls when the pipeline runs and how each run updates your event log.
- **[Import and Export Data Pipelines](https://help.salesforce.com/s/articleView?id=data.pi_connect_data_pipelines_import_export.htm&release=264.0.0&type=5)**  
    Export a data pipeline as a JSON file to save its configuration, datasets, and schedule. Import that file to reuse the pipeline structure.
- **[Manage Data Pipelines](https://help.salesforce.com/s/articleView?id=data.pi_connect_data_pipelines_manage.htm&release=264.0.0&type=5)**  
    Monitor and maintain your pipelines from the Pipelines page. Check each pipeline's schedule, investigate failed runs, and manually run, edit, or delete pipelines.