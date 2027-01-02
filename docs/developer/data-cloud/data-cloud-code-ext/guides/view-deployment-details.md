---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86836bcd212a0047b3790cee9d759275f2441fa3d7a21aceb132af73a11f8ce8
title: Monitor Code Extension Deployments and Execution History
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-code-ext/guides/view-deployment-details.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/view-deployment-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 573c8f4d553d36fa0e590bf10db14e8dd764acbcd8b66765f22beb97414cc6d6
products:
  - Data 360
---
# Monitor Code Extension Deployments and Execution History

Review comprehensive information about your deployment, including status, execution metrics, configuration settings, and performance monitoring.

| Edition Table                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: **Developer**, **Enterprise**, **Performance**, and **Unlimited** Editions. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm&type=5). |

| Permission Sets Needed                                     |                                                        |
| ---------------------------------------------------------- | ------------------------------------------------------ |
| To monitor a code extension deployment and execution history: | Permission set: <ul><li>Data Cloud Architect</li></ul> |

## Deployment Details

1. Go to Data Cloud Setup. Under Developer Tools, select **Code Extension**.

2. Click any code extension name to see its deployment details.

3. The Details tab shows comprehensive information about your deployment configuration and metadata.

### Details

The Details tab displays the following information about your deployment:

| Field                   | Description                                                           |
| ----------------------- | --------------------------------------------------------------------- |
| **Deployment Name**     | The name given to the deployment                                      |
| **Deployment API Name** | The unique API name used to reference the deployment programmatically |
| **Deployed On**         | The date and time when the deployment was completed                   |
| **Compute Size**        | The compute resources allocated for running the code extension        |
| **Description**         | A summary of what the deployed code does                              |
| **Deployed By**         | The user or process that performed the deployment                     |
| **Deployment Status**   | The current status of the deployment (for example, Deployed)          |
| **Code Type**           | Whether the code is deployed as a Script or Function                  |

## Run History

The Run History tab displays detailed execution history and performance metrics for your code extension runs. This tab provides comprehensive insights into how your deployed code has performed over time.

### Run History Table

The Run History table shows execution details.

| Field              | Description                                                                                                                                                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Submitted Date** | The date and time when the execution was submitted (clickable link to view execution details)                                                                                                                                   |
| **Called By**      | The process that initiated the execution (for example, Batch Transform)                                                                                                                                                         |
| **Run Status**     | The current status of the execution:<ul><li>**Running**—Execution is currently in progress (indicated by a loading icon).</li><li>**Success**—Execution completed successfully.</li><li>**Failure**—Execution failed.</li></ul> |
| **Rows Read**      | The number of data rows processed during execution                                                                                                                                                                              |
| **Rows Written**   | The number of data rows written during execution                                                                                                                                                                                |

When you click the Submitted Date, a Run Summary dialog displays detailed information about that specific execution.

### Run Summary

The Run Summary dialog shows the following information about an execution:

| Field            | Description                                                                  |
| ---------------- | ---------------------------------------------------------------------------- |
| **Run Status**   | The status of the execution (for example, Success)                           |
| **Runtime**      | The duration of the execution                                                |
| **Rows Read**    | The number of data rows processed during execution                           |
| **Rows Written** | The number of data rows written during execution                             |
| **Completed On** | The date and time when the execution completed                               |
| **Deployed To**  | The feature where the code extension is deployed (for example, Batch Transform) |
| **Called By**    | The process that initiated the execution (for example, Batch Transform)      |
