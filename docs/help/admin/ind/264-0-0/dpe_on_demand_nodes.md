---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfb750411318a32b431ed1ed92c1641bb63d576523577e4f5e26a50141914ff7
title: Supported Nodes and Data Sources for On-Demand Processing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_on_demand_nodes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_on_demand_nodes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f54d3f226e155016f414ddac7002ce34da063e935bd6ec5b261d3f79aa213ce
description: Review the data sources and transformation nodes compatible with on-demand processing. On-demand mode is optimized for targeted transformations on Salesforce data. Verify that the transformation logic is compatible before you activate a definition.
products:
  - Cross Cloud
release: "264"
---
# Supported Nodes and Data Sources for On-Demand Processing

Review the data sources and transformation nodes compatible with on-demand processing. On-demand mode is optimized for targeted transformations on Salesforce data. Verify that the transformation logic is compatible before you activate a definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

## Supported Data Sources and Writeback Targets

- Input Data Sources: Salesforce objects, CSV files, and context definitions
- Output Targets: Salesforce objects and JSON

## Node Compatibility

On-demand mode supports most standard Data Processing Engine nodes. Exceptions apply to high-compute statistical functions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2304e81">Node or Function</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2304e84">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Node or Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d2304e81 ">Filter Nodes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d2304e84 ">
              <p>Supports 14 filter operators across multiple data types:</p>
              <p>Supported operators: Equals, Not Equals, Greater Than, Greater Than or Equals,
                Less Than, Less Than or Equals, Starts With, Ends With, Contains, Does Not
                Contain, Is Null, Is Not Null, In, and Not In.</p>
              <p>Operator availability by data type:</p>
              <ul>
                <li>Text and Multipicklist: Equals, Not Equals, Contains, Does Not Contain, Starts
                  With, Ends With, In, Not In, Is Null, Is Not Null</li>

                <li>Number: Equals, Not Equals, Greater Than, Greater Than or Equals, Less Than,
                  Less Than or Equals, Is Null, Is Not Null</li>

                <li>Date and DateTime: Equals, Not Equals, Greater Than, Greater Than or Equals,
                  Less Than, Less Than or Equals, Is Null, Is Not Null</li>

                <li>Time: Equals, Not Equals, Contains, Does Not Contain, Starts With, Ends With,
                  In, Not In, Is Null, Is Not Null</li>

                <li>Boolean: Equals, Not Equals, Is Null, Is Not Null</li>

              </ul>
              <p>Filter condition logic: Combine multiple criteria using All (AND), Any (OR), or a
                custom boolean expression with AND, OR, and NOT operators.</p>
              <p style="margin-bottom:0;">Dynamic filters are also supported, where filter criteria and values can be
                passed at runtime via parameters.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Node or Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d2304e81 ">Group and Aggregate</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d2304e84 ">Statistical aggregate functions such as Standard Deviation, Standard Deviation
              Population, Variance, and Variance Population aren't supported in on-demand
              mode.</td>

          </tr>
          <tr class="">
            <td data-label="Node or Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d2304e81 ">Writeback Nodes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d2304e84 ">Uses all-or-none behavior. If a job fails, Data Processing Engine doesn't write
              data to the target object. Instead, it generates a file with the failed records,
              which you can download from <a href="https://help.salesforce.com/s/articleView?id=ind.dpe_monitor_workflow_tabs.htm&amp;language=en_US" target="_blank">Monitor Workflow Services</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Node or Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d2304e81 ">Forecast Nodes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d2304e84 ">Not supported. Use scheduled batch processing for forecasting.</td>

          </tr>
        </tbody>
      </table>