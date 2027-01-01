---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6882f42dcac9d3b5e262084a7983fd469c7505cb0d85567a446698df1f1b72de
title: Device KPI Tracing Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_devicestatusoverview_device_kpi_tracing_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_devicestatusoverview_device_kpi_tracing_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed017b34baf9a776b18038153d60bd80a27d11131089621ca70e55c23f15a32d
description: The Device KPI Tracing page shows query execution details for a mobile device in Trace Mode.
products:
  - Consumer Goods
release: "264"
---
# Device KPI Tracing Page

The Device KPI Tracing page shows query execution details for a mobile device in Trace Mode.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

The Device KPI Tracing page shows information about query executions and affected records within the APEX endpoints of Consumer Goods Cloud Sync when a mobile device is in Trace Mode. The information helps you identify problem areas and verify execution timings for queries inside the APEX endpoints. You can export the logs as a CSV file.

Here’s the list of filters that you can use to filter device KPI tracing logs.

 
| Field | Description |
| --- | --- |
| Installation ID | Searches based on the device ID of the external device. |
| Endpoint | Searches based on the endpoint provided. |
| Request ID | Searches based on the Request ID. |

The data shown on the Device KPI Tracing page are:

 
| Column | Description |
| --- | --- |
| Measured At | Shows the timestamp for the execution of the query. |
| Device ID | Shows the ID of a mobile device that has the Consumer Goods Cloud mobile app installed. |
| Request ID | Shows the ID generated during a request (that accesses the server) from the mobile device. |
| Endpoint | Shows the endpoint name called during a request. |
| Category | Shows the Class name for the execution of the query. |
| Sub Category | Shows the type of query that’s being executed. Possible Values are: COUNT, UPDATE, SELECT, and INSERT. |
| Input Data Volume | Shows the number of parameters for SOQL. |
| Records Affected | Shows the number of records affected or retrieved. |
| Time Taken (ms) | Shows the total time taken to execute a query. |
| SOQL Statement | Shows the executed SOQL query. |