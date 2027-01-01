---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c693e2937d98193bed934a14d96680b678cc33e99eced3ca46b7146c9e8a8116
title: Troubleshoot Failed Data Processing Engine Runs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_troubleshoot_failed_runs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_troubleshoot_failed_runs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df3d84d3cc389c25c8826cf45853090020b3a109406ca1c7a15525a74c268df0
description: When a run fails, find the error code on the Analysis tab in Monitor Workflow Services. Each error code maps to a specific resolution in this topic. This reference covers errors across data sync, data transformation, writeback, and runtime platform utilization.
products:
  - Cross Cloud
release: "264"
---
# Troubleshoot Failed Data Processing Engine Runs

When a run fails, find the error code on the Analysis tab in Monitor Workflow Services. Each error code maps to a specific resolution in this topic. This reference covers errors across data sync, data transformation, writeback, and runtime platform utilization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

- **[Troubleshoot Data Sync Errors for Data Processing Engine Runs](https://help.salesforce.com/s/articleView?id=ind.dpe_troubleshoot_failed_runs.htm&release=264.0.0&type=5)**  
    A Data Processing Engine definition run can fail when data from the definition's data sources doesn't sync in the definition's runtime platform. Learn how to resolve data sync issues for definition runs.
- **[Troubleshoot Data Transformation Errors for Data Processing Engine Runs](https://help.salesforce.com/s/articleView?id=ind.dpe_troubleshoot_failed_runs.htm&release=264.0.0&type=5)**  
    A Data Processing Engine definition run can fail when the runtime platform fails to transform data based on the definition's node configurations. Learn how to resolve data transformation issues for definition runs.
- **[Troubleshoot Data Writeback Errors for Data Processing Engine Runs](https://help.salesforce.com/s/articleView?id=ind.dpe_troubleshoot_failed_runs.htm&release=264.0.0&type=5)**  
    A Data Processing Engine definition run can fail when the definition tries to write back results to the target objects. To check why a particular writeback task failed, use the Get Job Failed Record Results API. In the API URI, specify the failed task job's reference ID as the job ID.
- **[Troubleshoot Runtime Platform Utilization Errors for Data Processing Engine Runs](https://help.salesforce.com/s/articleView?id=ind.dpe_troubleshoot_failed_runs.htm&release=264.0.0&type=5)**  
    A Data Processing Engine definition run can fail when the org reaches its provisioned Data Pipelines limits. Learn how to resolve runtime platform utilization errors for definition runs.
- **[Troubleshoot Validation Errors for Data Processing Engine Runs](https://help.salesforce.com/s/articleView?id=ind.dpe_troubleshoot_failed_runs.htm&release=264.0.0&type=5)**  
    A Data Processing Engine definition run can fail when the Data Processing Engine tries to validate the input and output of the run's stages. Learn how to resolve validation errors for definition runs.
- **[Troubleshoot Other Errors for Data Processing Engine Runs](https://help.salesforce.com/s/articleView?id=ind.dpe_troubleshoot_failed_runs.htm&release=264.0.0&type=5)**  
    A Data Processing Engine definition run can fail due to errors where the root cause isn't available. Learn how to resolve definition run errors where the reason is unknown.

## Troubleshoot Data Sync Errors for Data Processing Engine Runs

A Data Processing Engine definition run can fail when data from the definition's data sources doesn't sync in the definition's runtime platform. Learn how to resolve data sync issues for definition runs.

### Best Practices

Based on the data volume of the definition's data sources, select a data sync connection mode that suits the data size:

- If the data source has one million records or fewer, use the Incremental connection mode in CRM Analytics.
- If the data source has more than one million records, use the Full Sync connection mode in CRM Analytics.
- During peak business periods and for high-volume data sources, schedule daily or weekly manual data syncs.

### Identifying Data Sync Issues

Identify definition runs where data sync failed by checking one of the following in the run's batch job in Monitor Workflow Services:

- The Details tab shows the execution status as Data Sync.
- The Tasks tab shows the status of a data source batch job part as Failed.

### Fixes for Data Sync Errors for CRM Analytics Runtime

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3939e188">Issue</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3939e191">Error Code</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3939e194">Resolution</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e188 ">A definition run fails because a user deleted a field previously included in a
                  Connected Dataset from the object schema.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e191 ">DATA_SYNC_ERROR_FIELD_REMOVAL</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e194 ">Remove the field reference from the CRM Analytics recipe, then run the definition
                  again. Alternatively, if the field is still required, add it back to the definition.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e188 ">A definition run fails because a data source node has no fields selected.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e191 ">DATA_SYNC_ERROR_ALL_FIELDS_REMOVAL</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e194 ">Add at least one field to the data source node, or remove the node from the
                  definition. Run the definition again.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e188 ">A definition run fails because of a general Data Sync failure.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e191 ">DATA_SYNC_ERROR</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e194 ">Run the definition again or manually sync the data sources in CRM Analytics. If the
                  issue persists, contact Salesforce Support.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e188 ">A definition run fails because DPE can't connect to the CRM Analytics Salesforce
                  Connector.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e191 ">DATA_SYNC_ERROR_CONNECTION_FAILURE</td>

                <td data-label="Resolution" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d3939e194 ">Run the definition again. If the issue persists, contact Salesforce
                  Support.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e188 ">A definition run fails because DPE can't retrieve the Data Sync job status from CRM
                  Analytics.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e191 ">DATA_SYNC_ERROR_POLL_FAILURE</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e188 ">A definition run fails because DPE can't retrieve the Dataflow job IDs needed to track
                  the Data Sync.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e191 ">DATA_SYNC_ERROR_ID_RETRIEVAL_FAILURE</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e188 ">A definition run fails because DPE can't enqueue the CRM Analytics Dataflow jobs for
                  Data Sync.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e191 ">DATA_SYNC_ERROR_ENQUEUE_FAILURE</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e188 ">A definition run fails because validation of the CRM Analytics Dataflow jobs for Data
                  Sync fails.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e191 ">DATA_SYNC_ERROR_VALIDATION_FAILURE</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e188 ">A definition run fails because a concurrent CRM Analytics Dataflow using the same data
                  sources causes a row lock conflict.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e191 ">DATA_SYNC_ERROR_ROW_LOCK_NO_EXCLUSIVE_ACCESS</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e194 ">Schedule the definition and the conflicting CRM Analytics Dataflow so they don't run
                  at the same time.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e188 ">A definition run fails because one or more data source objects are also used by a CRM
                  Analytics Dataflow running in parallel.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e191 ">DATA_SYNC_ERROR_EXCLUSIVE_ACCESS_NOT_OBTAINED</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e194 ">Schedule the definition and the conflicting CRM Analytics Dataflow so they don't run
                  at the same time.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e188 ">A definition run fails because the Data Sync job was terminated due to
                  inactivity.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e191 ">DATA_SYNC_ERROR_JOB_KILLED_DUE_TO_INACTIVITY</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e194 ">Run the definition again. If the issue persists, contact Salesforce Support.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e188 ">A definition run fails because the latest sync of an object contains new and changed
                  records that are cumulatively more than 900 MB.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e191 ">None</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e194 "><a href="https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_run_replication.htm&amp;language=en_US&amp;type=5" target="_blank">Create a full sync in Data Manager</a> for the object,
                  then run the definition again. If the object is regularly updated with large volumes of
                  data, sync your data frequently to prevent future failures. For more information about why
                  data syncs fail at this size, see <a href="https://help.salesforce.com/s/articleView?id=000380582&amp;language=en_US&amp;type=1" target="_blank">Data Sync Jobs Fail with "InternalServerError: Retried more
                    than 30 times"</a>.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e188 ">A definition run fails because one or more fields aren't available in your Salesforce
                  org and can't be replicated.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e191 ">None</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e194 ">
                  <p>Remove the unavailable fields from the Connections tab:</p>
                  <ul>
                    <li>Go to <strong class="uicontrol">Data Manager</strong> &gt; <strong class="uicontrol">Connections</strong>.</li>

                    <li>Click the object that contains the fields.</li>

                    <li>Deselect the fields, and click <strong class="uicontrol">Continue</strong>.</li>

                    <li>Save your changes. Run the definition again. If the issue persists, contact Salesforce
                      Support.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e188 ">A definition run fails because a data flow instance is canceled and DPE can't process
                  the data in the source object.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e191 ">None</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e194 ">
                  <p>Disconnect the data source and run the definition again:</p>
                  <ul>
                    <li>Go to <strong class="uicontrol">Data Manager</strong> &gt; <strong class="uicontrol">Connections</strong>.</li>

                    <li>Click the <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/dropdown.png" alt="dropdown"></span> next to the source object.</li>

                    <li>Select <strong class="uicontrol">Disconnect Object</strong>.</li>

                    <li>Reconnect the object in Data Manager, and run the definition again.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e188 ">A definition run processes no records.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e191 ">None</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e194 ">The source object of the definition may not be added as a connection in Data Manager.
                  When a definition runs, it automatically adds connections for all source objects and syncs
                  them. If source objects aren't added automatically, add them manually in the local
                  Salesforce connection in Data Manager. For more information, see <a href="https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local_add_remove_objects.htm&amp;type=5&amp;language=en_US" target="_blank">Add and Remove Local Salesforce Objects and Fields from Data
                    Sync</a>.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e188 ">A definition run fails because one or more fields selected in a source node don't
                  exist and can't be processed.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e191 ">None</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e194 ">This issue occurs when related object fields are selected in a source node but aliases
                  aren't specified for the selected source object fields. Specify aliases for all selected
                  source object fields, then run the definition again.</td>

              </tr>
            </tbody>
          </table>

## Troubleshoot Data Transformation Errors for Data Processing Engine Runs

A Data Processing Engine definition run can fail when the runtime platform fails to transform data based on the definition's node configurations. Learn how to resolve data transformation issues for definition runs.

### Identifying Data Transformation Issues

Identify definition runs where data transformation failed by verifying one of these in the run's batch job in Monitor Workflow Services:

- The execution status of the run is set to Execution on the Details tab.
- The status of the Execution batch job part is set to Failed on the Tasks tab.

### Fixes for Data Transformation Errors for CRM Analytics Runtime

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3939e519">Issue</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3939e522">Error Code</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3939e525">
                  Resolution

                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e519 ">A definition run fails because the CRM Analytics recipe responsible for data
                  transformation fails during execution.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e522 ">RECIPE_EXECUTION_ERROR</td>

                <td data-label="Resolution" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d3939e525 ">Run the definition again. If the issue persists, contact Salesforce
                  Support.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e519 ">A definition run fails because DPE can't create the CRM Analytics recipe.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e522 ">RECIPE_EXECUTION_ERROR_POST_CALL</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e519 ">A definition run fails because DPE can't retrieve the CRM Analytics Dataflow job
                  details needed for writeback.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e522 ">RECIPE_EXECUTION_ERROR_DATAFLOW_JOB_FAILURE</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e519 ">A definition run fails because DPE can't retrieve the CRM Analytics Dataflow instance
                  ID, which prevents writeback.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e522 ">RECIPE_EXECUTION_ERROR_DATAFLOW_INSTANCE_ID_NULL</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e519 ">A definition run fails because the CRM Analytics recipe fails the validation phase
                  before data transformation.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e522 ">RECIPE_EXECUTION_ERROR_VALIDATION</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e519 ">A definition run fails because DPE can't delete the auto-generated CRM Analytics
                  recipe after transformation completes.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e522 ">RECIPE_EXECUTION_ERROR_DELETED</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e519 ">A definition run fails because DPE can't retrieve the Dataflow job status by recipe
                  label.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e522 ">RECIPE_EXECUTION_ERROR_DATAFLOW_JOB_STATUS_BY_RECIPE_LABEL</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e519 ">A definition run fails because a user manually canceled the CRM Analytics recipe while
                  the definition was running.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e522 ">RECIPE_EXECUTION_ERROR_CANCELED</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e525 ">Run the definition again. Don't cancel the CRM Analytics recipe while the definition
                  is running.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e519 ">A definition run fails because a user manually stopped the Data Sync job.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e522 ">RECIPE_EXECUTION_JOB_KILLED_BY_USER</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e525 ">Run the definition again. Don't stop the Data Sync job while the definition is
                  running.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e519 ">A definition run fails because the recipe execution job was terminated due to
                  inactivity.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e522 ">RECIPE_EXECUTION_ERROR_JOB_KILLED_DUE_TO_INACTIVITY</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e525 ">Run the definition again. If the issue persists, contact Salesforce Support and ask
                  them to increase the memory factor for CRM Analytics recipes.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e519 ">A definition run fails because DPE can't create the CRM Analytics recipe that
                  transforms data for the run.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e522 ">RECIPE_EXECUTION_USER_ERROR</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e525 ">Run the definition again. If the issue persists, contact Salesforce Support.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e519 ">A definition run returns errors for formulas that use picklist fields.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e522 ">None</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e525 ">This issue can occur when a formula uses a picklist field where the combined character
                  count of all picklist values is more than 4,000 characters. To make sure formulas work for
                  large picklist fields, either add a Filter node before the Formula node to remove picklist
                  values that aren't required in the formula, or create a Formula node for each picklist
                  value.</td>

              </tr>
            </tbody>
          </table>

## Troubleshoot Data Writeback Errors for Data Processing Engine Runs

A Data Processing Engine definition run can fail when the definition tries to write back results to the target objects. To check why a particular writeback task failed, use the Get Job Failed Record Results API. In the API URI, specify the failed task job's reference ID as the job ID.

### Fixes for Data Writeback Errors for CRM Analytics Runtime

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3939e709">Issue</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3939e712">Error Code</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3939e715">Resolution</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e709 ">A definition run fails because DPE encounters a generic error during
                  writeback.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e712 ">DPE_ERROR_WRITEBACK_FAILURE</td>

                <td data-label="Resolution" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d3939e715 ">Run the definition again. If the issue persists, contact Salesforce
                  Support.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e709 ">A definition run fails because DPE can't read the transformed data required for
                  writeback.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e712 ">DPE_ERROR_WRITEBACK_DATA_READ_FAILURE</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e709 ">A definition run fails because the data fails writeback validation before DPE writes
                  it to the target objects.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e712 ">DPE_ERROR_WRITEBACK_VALIDATION_FAILURE</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e709 ">A definition run fails because CRM Analytics doesn't return the required batch job
                  parts for writeback.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e712 ">DPE_ERROR_WRITEBACK_NO_EXPORTED_BATCH_JOB_PARTS</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e709 ">A definition run fails because of an error in the Composite Writeback node.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e712 ">DPE_ERROR_COMPOSITE_WRITEBACK_FAILURE</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e709 ">A definition run fails because a Composite Writeback node encounters an unrecognized
                  or unsupported writeback operation.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e712 ">COMPOSITE_WRITEBACK_UNKNOWN_OPERATION_ERROR</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e709 ">A definition run fails because a required CSV column is missing from the data exported
                  by a Composite Writeback node.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e712 ">COMPOSITE_WRITEBACK_ERROR_CSV_COLUMN_NOT_FOUND</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e709 ">A definition run fails because a Composite Writeback node has no data to write
                  back.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e712 ">COMPOSITE_WRITEBACK_NO_EXPORTED_PARTS_ERROR</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e709 ">A definition run fails because DPE can't calculate the count of records to write
                  back.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e712 ">DPE_ERROR_OUTPUT_COUNT_FAILURE</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e709 ">A definition run fails because the Bulk API 2.0 job creation request for writeback
                  fails after retries.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e712 ">None</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e715 ">Contact Salesforce Support.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e709 ">A definition run fails because the Bulk API 2.0 execution for writeback fails.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e712 ">None</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e715 ">Make sure the org hasn't reached its Bulk API 2.0 ingestion limit of 150 million
                  records in a 24-hour rolling period. If the limit has been reached, schedule the
                  definition's run during a low-activity period.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e709 ">A definition run completes, but returns incorrect currency values in the written-back
                  results.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e712 ">None</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e715 ">During data sync, all currency field values are converted to the org's default
                  currency. Assign the currency you want to write back as the personal currency for the
                  integration user, the writeback user, and the Salesforce admin assigned the Data Pipelines
                  Base User permission set.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e709 ">A definition run completes, but the written-back results are incorrect because source
                  records were only partially synced.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e712 ">None</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e715 ">This issue occurs when the latest records from one or more source objects fail to
                  fully sync in CRM Analytics. Data sync jobs can fail or complete with warnings. Sync the
                  objects manually in CRM Analytics and verify that each job completes with the status
                  Successful. After a run completes and the batch job parts for data sync are in the Completed
                  status, incorrect results can still occur if CRM Analytics only partially synced the source
                  records with warnings. See <a href="https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_run_replication.htm&amp;type=5&amp;language=en_US" target="_blank">Run Data Sync Manually</a>.</td>

              </tr>
            </tbody>
          </table>

## Troubleshoot Runtime Platform Utilization Errors for Data Processing Engine Runs

A Data Processing Engine definition run can fail when the org reaches its provisioned Data Pipelines limits. Learn how to resolve runtime platform utilization errors for definition runs.

### Fixes for Runtime Platform Utilization Errors for CRM Analytics Runtime

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3939e908">Issue</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3939e911">Error Code</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3939e914">Resolution</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e908 ">A definition run fails because the org has exhausted its hourly Data Pipelines limit
                  for recipe job runtime.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e911 ">RECIPE_EXECUTION_ERROR_RUNTIME_LIMIT_REACHED</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e914 ">Contact your Salesforce account executive to purchase Data Pipelines add-ons. After
                  the limit resets, run the definition again.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e908 ">A definition run fails because the org has exhausted its monthly Data Pipelines limit
                  for recipe rows out.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e911 ">RECIPE_EXECUTION_ERROR_ROW_OUT_LIMIT_REACHED</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e914 ">Contact your Salesforce account executive to purchase Data Pipelines add-ons. After
                  the limit resets, run the definition again.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e908 ">A definition run fails because the org has exceeded the total dataset row limit across
                  all datasets.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e911 ">RECIPE_EXECUTION_ERROR_DATASET_ROW_LIMIT_REACHED</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e914 ">
                  <p>Go to the <strong class="uicontrol">Usage</strong> tab in Data Manager to review your org's
                    overall dataset row consumption. To stay within your org's row limit: </p>
                  <ul>
                    <li>Configure data retention settings on DPE-related datasets to automatically purge old
                      versions.</li>

                    <li>Manually delete older dataset versions in Data Manager when you no longer need
                      them.</li>

                    <li>Review and clear replicated datasets periodically, especially before scheduled
                      definition runs in high-volume orgs.</li>

                  </ul>
                  <p style="margin-bottom:0;">To increase your org's data limits, contact Salesforce Support.</p>
                </td>

              </tr>
            </tbody>
          </table>

## Troubleshoot Validation Errors for Data Processing Engine Runs

A Data Processing Engine definition run can fail when the Data Processing Engine tries to validate the input and output of the run's stages. Learn how to resolve validation errors for definition runs.

### Fixes for Validation Errors

  
| Issue | Error Code | Resolution |
| --- | --- | --- |
| A definition run fails because the definition doesn't pass platform validation checks before execution. | USER\_ERROR\_DEFINITION\_VALIDATED\_FAILURE | Review the definition configuration in the Builder, fix any validation errors, then run the definition again. |

## Troubleshoot Other Errors for Data Processing Engine Runs

A Data Processing Engine definition run can fail due to errors where the root cause isn't available. Learn how to resolve definition run errors where the reason is unknown.

### Fixes for Other Errors

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3939e1095">Issue</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3939e1098">Error Code</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3939e1101">Resolution</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1095 ">A definition run fails because DPE can't queue the run.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1098 ">ENQUEUE_ERROR</td>

                <td data-label="Resolution" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d3939e1101 ">Run the definition again. If the issue persists, contact Salesforce
                  Support.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1095 ">A definition run fails because the run times out before it can start.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1098 ">TIMEOUT_ERROR</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1095 ">A definition run fails because the runtime platform is set to On Demand but the run
                  was triggered on the CRM Analytics or <span>Data 360</span> platform.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1098 ">ONDEMAND_EXECUTION_ERROR_UNSUPPORTED</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1101 ">Change the runtime platform of the definition to match how you run it, or run the
                  definition on demand.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1095 ">A definition run fails because DPE can't retrieve the definition details before
                  starting transformation.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1098 ">DPE_ERROR_GET_DEFINITION_FAILURE</td>

                <td data-label="Resolution" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d3939e1101 ">Run the definition again. If the issue persists, contact Salesforce
                  Support.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1095 ">A definition run fails because of an unexpected error.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1098 ">DPE_ERROR_UNKNOWN_FAILURE</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1095 ">A definition run fails because data replication in CRM Analytics isn't
                  enabled.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1098 ">None</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1101 ">An issue with Data Pipelines in your org can prevent replication from being enabled.
                  Turn off Data Pipelines, and turn it on again.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1095 ">A package deployment fails because the package contains Data Processing Engine
                  definitions that reference custom objects.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1098 ">None</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1101 ">Add the custom objects to the target org by using a separate package. Then add the
                  definition to the target org by using another package.</td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1095 ">A definition run fails because the system can't enqueue a message for Composite
                  Writeback processing.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1098 ">COMPOSITE_WRITEBACK_ENQUEUE_ERROR</td>

                <td data-label="Resolution" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d3939e1101 ">Run the definition again. If the issue persists, contact Salesforce
                  Support. </td>

              </tr>
              <tr class="">
                <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1095 ">A definition run fails because the system can't enqueue a message for retry writeback
                  processing.</td>

                <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d3939e1098 ">SCALED_WRITEBACK_ENQUEUE_ERROR</td>

              </tr>
            </tbody>
          </table>