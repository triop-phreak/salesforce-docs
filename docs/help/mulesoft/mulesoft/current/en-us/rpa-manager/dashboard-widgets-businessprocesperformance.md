---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: eda04a7496323faed7188d4fcd52f2b525cca50c4788f252d869ade9c39a1453
title: Business Process Performance
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-manager/dashboard-widgets-businessprocesperformance.md
canonical_url: https://docs.mulesoft.com/rpa-manager/dashboard-widgets-businessprocesperformance
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e7129b4bfcb3af5d1a5d16bab0d035dd9d4462618dc19a0e6a8b54e90ab15d12
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
---
product: RPA Manager
---

# Business Process Performance

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The **Business Process Performance** widget shows for each process how often the process has been
executed within the analysis interval and how long the average execution time was.

The number and average runtimes of this widget only take account of processes that have been
completed successfully.

## Data Representation

The processes are displayed in a list.

### Columns of the List of Business Process Performance of All Processes

#### Process

Name of the process.

Click on the name of a Process to see details of the individual process runs.

#### Execution Count

Number of successful executions of the Process in the defined time period.

#### Average Runtime

Average runtime of all successful executions of the Process in the defined time period.

## Configuration

This widget cannot be configured.

Use the sort and filter options of the **Business Process Performance of an individual Process**
list to highlight the information that is relevant for you.

## Drill-down

If you click on the name of a Process, you can view details of the individual runs of this Process.

### Data representation of the list of Business Process Performance of an individual Process

The Process runs are displayed in a list.

### Columns of the List of Business Process Performance of an Individual Process

#### Bot

Name of the Bot that executed the Process run successfully.

#### Configuration

Name of the configuration that was used for the successful run.

#### Type

Type of Process run.

##### Test

The Process was executed as a test run.

##### Productive

The Process was executed as a productive run.

#### Start Time

Time stamp of the start of the Process execution.

#### End Time

Time stamp of the end of the Process execution.

#### Duration

Duration of the Process execution.

#### Result

Result of the process execution.

##### Success

The Process run was executed successfully.
