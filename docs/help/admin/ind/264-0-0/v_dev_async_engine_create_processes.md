---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eccba569a0980808d01da78a523f7274913b68f724a9a54618df3551355840da
title: Create Async Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_engine_create_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_create_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 671141f566d866ec9029881e0745f7fc55d0181d97be4e665381f4b4551a32e6
description: Create an Async Process and add it to the Async Engine's queue.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Async Processes

Create an Async Process and add it to the Async Engine's queue.

## REST API URI Call

`POST v1/asyncprocesses/`

## VIP or Apex Call

Method Name or Action: startAsyncJob

Payload: Map<String, Object>

## Request Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d201455e60">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d201455e66">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e60 ">
              <p style="margin-bottom:0;">referenceId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e66 ">
              <p style="margin-bottom:0;">(Optional) The ID to search for the Async Process Status</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e60 ">
              <p style="margin-bottom:0;">asyncProcessName</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e66 ">
              <p style="margin-bottom:0;">(Required) Specifies the name of the Async process.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e60 ">
              <p style="margin-bottom:0;">itemsToProcessList</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e66 ">
              <p style="margin-bottom:0;">(Optional) Lists the items to process. The items are split into
                separate async jobs based on the itemsToProcessPerAsyncJob
                parameter.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e60 ">
              <p style="margin-bottom:0;">additionalData</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e66 ">
              <p style="margin-bottom:0;">(Optional) Stores the global for the async job in each process step.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e60 ">
              <p style="margin-bottom:0;">asyncProcessSteps</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e66 ">
              <p style="margin-bottom:0;">(Required) Lists the steps that you want to execute. The steps are
                executed in the order listed. You must specify at least one step.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e60 ">
              <p style="margin-bottom:0;">stepName</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e66 ">
              <p style="margin-bottom:0;">(Required) Specifies the name of the step. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e60 ">
              <p style="margin-bottom:0;">startProcess</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e66 ">
              <p style="margin-bottom:0;">(Optional) Lists the type and name of the custom process.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e60 ">
              <p style="margin-bottom:0;">type</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e66 ">
              <p>Specify the type of process that you want to run. You can specify
                one of the following types: </p>
              <ul>
                <li>
                  <p>Integration Procedure</p>
                </li>

                <li>
                  <p>VIP</p>
                </li>

                <li>
                  <p>Vlocity Open Interface</p>
                </li>

                <li>
                  <p>VOI</p>
                </li>

                <li>
                  <p>Apex Callable'</p>
                </li>

                <li>
                  <p>Callable</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e60 ">
              <p style="margin-bottom:0;">name</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e66 ">
              <p style="margin-bottom:0;">Specifies the name of the process. This can either be the VIP name
                or the class name. If the class is in a namespace, specify it using the
                syntax <code>
                                                   namespace
                            .className
                                                </code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e60 ">
              <p style="margin-bottom:0;">asyncJobNumberOfRetriesOnFail</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e66 ">
              <p style="margin-bottom:0;">(Optional) Specifies the number of times to retry the job if the job
                fails. Default: 0. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e60 ">
              <p style="margin-bottom:0;">executeProcess</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e66 ">
              <p style="margin-bottom:0;">(Mandatory) Lists the type and name of the custom process that you
                want each Async Engine job to run.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e60 ">
              <p style="margin-bottom:0;">action</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e66 ">
              <p style="margin-bottom:0;">(Mandatory for VOI or Callables) Specifies the name of the
                action.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e60 ">
              <p style="margin-bottom:0;">executeAsyncJobsInSequence</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e66 ">
              <p style="margin-bottom:0;">(Optional). Specifies whether to execute Async Engine jobs in
                sequence. Set this parameter to true when record locking issues can occur
                when the engine processes jobs. Default: false.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e60 ">
              <p style="margin-bottom:0;">finishProcess</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e66 ">
              <p style="margin-bottom:0;">(Optional) Lists the type and name of the custom process to run once
                all async jobs are complete.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e60 ">
              <p style="margin-bottom:0;">stepName</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e66 ">
              <p style="margin-bottom:0;">(Mandatory) Specifies the name of the step that you can then
                reference if required. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Codes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d201455e364">
              <p style="margin-bottom:0;">Code</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d201455e370">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e364 ">
              <p style="margin-bottom:0;">202</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e370 ">
              <p style="margin-bottom:0;">OK</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e364 ">
              <p style="margin-bottom:0;">400</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e370 ">
              <p style="margin-bottom:0;">Input Error</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e364 ">
              <p style="margin-bottom:0;">500</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201455e370 ">
              <p style="margin-bottom:0;">Internal Error</p>
            </td>

          </tr>
        </tbody>
      </table>

## Example

Creates an Async Process called Bulk CPQ with reference ID 12324.

```
POST /v1/asyncprocesses/
```

Request body:

```
{
   "referenceId": "12324", 
   "asyncProcessName": "Bulk CPQ",
   "itemsToProcessList": [
       
       "Id",
       "Value",
       { "key": "value" },
       "AnyItem"
   ],
   "additionalData": {
       
       "key1": "Value1",
       "key2": ["Value2", "Value3"],
       "AnyData": { "key4": "Value4" }
   },
   "asyncProcessSteps": [
       
       {
           "stepName": "Validate", 
           "asyncJobDetails": {
               "startProcess": {
                   
                   "type": "Integration Procedure",
                   "name": "Get_OrderDetails",
                   "asyncJobNumberOfRetriesOnFail": 1
               },
               "executeProcess": {

                   "type": "Callable",
                   "name": "ApexClassName",
                   "action": "actionName", 
                   "itemsToProcessPerAsyncJob": 2, 
                   "executeAsyncJobsInSequence": false,
                   "asyncJobNumberOfRetriesOnFail": 3 
               },
               "finishProcess": {
                   "type": "VIP",
                   "name": "Update_OrderDetail",
                   "asyncJobNumberOfRetriesOnFail": 0 
               }
           }
       },
       {
           "stepName": "Price",
           "asyncJobDetails": {
               "executeProcess": {
                   "type": "Vlocity Open Interface",
                   "name": "CpqApp",
                   "action": "price",
                   "itemsToProcessPerAsyncJob": 3,
                   "executeAsyncJobsInSequence": true
               },
               "finishProcess": {
                   "type": "Integration Procedure",
                   "name": "Update_OrderDetail"
               }
           }
       }
   ]
}
```

Response body:

```
{
   "code": 202,
   "statusMessage": "Job accepted", 
   "technicalMessage": null, 
   "referenceId": "12324", 
   "asyncProcessName": "Bulk CPQ",
   "asyncProcessId": "9876543" 
}
```

Apex Callable example:

```
VOIAsyncProcess asyncVOI = new VOIAsyncProcess();
output = (Map<String, Object>) asyncVOI.call('startAsyncJob', args);
```