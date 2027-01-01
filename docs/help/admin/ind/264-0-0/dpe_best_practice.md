---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25f164a8f46aa6b7fb38e94b0dea8c4b921c1658288a626d33b20361b5cf45d2
title: Data Processing Engine Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_best_practice.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_best_practice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57c5a0c705d91f48d10db3ae63843257c63a8faa2bb9d56627ef86d892790274
description: Get to know the best practices for creating and running Data Processing Engine definitions.
products:
  - Cross Cloud
release: "264"
---
# Data Processing Engine Best Practices

Get to know the best practices for creating and running Data Processing Engine definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

## Know Your Target Objects

Based on your business process, decide which objects and fields you want to write your results back to. If you want to write your results back to a custom object, create the custom object and the required fields first.

## Plan Your Data Processing Engine Definition

Write or draw out all the nodes and input variables that you want to create in your Data Processing Engine definition. Understand the node creation sequence. Decide which input variables you want to define and specify values for while running the definition in Flows.

## Know Your Write Back User Permissions

When you define a Writeback Object node, specify a user with the writeback permissions. Results are written back to the target object if the user has permissions to the target object, fields, and related fields. The user needs Create and Edit permissions for object and fields.

## Create Your Data Sources First

The data source nodes are the only nodes that determine what data your definition is working with. All your subsequent nodes are based on the data that's extracted from the objects selected in the source nodes.

## Use Formula Fields as Data Source

Values stored in Formula data type fields sometimes may not have the latest calculated value in CRM Analytics. To make sure definition runs use the latest calculated field values, avoid using formula fields as data source. Instead, use the Formula node to calculate formula field values.

Alternatively, if formula fields are used as data sources, make sure that the objects that consist of the formula fields have their CRM Analytics' connection mode set to Full Sync.

## Create Input Variables Before Creating the Node That Uses It

You can use input variables in Filter and Formula node types. Before you create a node that uses an input variable, create the required input variable.

## Create Your Nodes in a Sequence

Each node can use the results of a previously created node as its source. Create nodes in a sequence to ensure that all the nodes other than the Writeback Object nodes are referenced by another node.

## Save Your Definition Frequently

Sometimes the Data Processing Engine Builder can have unexpected problems such as losing Internet access. Salesforce doesn’t save your changes automatically, so make sure to save your work often.

## Avoid Simultaneous Runs of Your Definition

A Data Processing Engine definition can have two or more runs in progress simultaneously. Such runs process the same data multiple times and write back duplicate results to the target objects. Depending on how you started the Data Processing Engine definition run, you can ensure that there are no simultaneous runs of the same definition.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8810e145">Run type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8810e148">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Run type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8810e145 ">Runs started from the Data Processing Engine builder</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8810e148 ">Check Monitor Workflow Services to ensure that another run of the definition
              isn't in progress. To cancel a run that's in progress and start a new run, click
              <strong class="uicontrol">Cancel Job</strong>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Run type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8810e145 ">Runs started using Flows</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d8810e148 ">
              <p>Before you run a definition in a flow, check whether the definition has any
                in-progress runs. </p>
              <p style="margin-bottom:0;">Use the Batch Job object to check whether a definition has any
                runs in either Submitted or In Progress status.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_warning.png)

Warning

If you run two or more definitions with the same target object simultaneously, then the results of one definition can affect the results of the other definitions. To avoid this issue, run the definitions one after another.

## Make Sure New Data Sources Are Synced to Companion Orgs Before Running Data 360 Runtime Definitions

It takes time for data model object (DMO) and calculated insight object (CIO) metadata to sync from the home org to companion orgs. If you run a definition before the new DMO or CIO metadata syncs in the companion org, the run can fail.

You must add a pause before running definitions in companion orgs for these scenarios:

- Using a new DMO or CIO: If you create a DMO or CIO in the home org, wait for the metadata to sync to the companion org before running any definition that uses the new DMO or CIO as a data source.
- Running dependent definitions: If one definition writes to a new DMO or CIO and a subsequent definition immediately uses the newly created DMO or CIO as data source, you must configure a sufficient pause between the runs. The pause makes sure that the dependent definition's run can access data from the new DMO or CIO in the companion org.

Base the duration of the pause on the amount of time Data 360 takes to sync metadata from your home org to the companion org.

- **[Data Processing Engine Best Practices for Data Sync in CRM Analytics](https://help.salesforce.com/s/articleView?id=ind.dpe_best_practice_sync.htm&release=264.0.0&type=5)**  
    After a batch job is created to run a Data Processing Engine definition with CRM Analytics runtime, new and updated records from since the last run are synced in CRM Analytics. To optimize the data sync process during definition runs, adopt a data sync strategy that works best of your company.