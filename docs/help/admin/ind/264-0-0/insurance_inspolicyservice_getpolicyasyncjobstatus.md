---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63dc3f668eccb98a8ff869015bfa471c563e914906b5e39fc34982cb1810dd90
title: InsPolicyService:getPolicyAsyncJobStatus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice_getpolicyasyncjobstatus.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_getpolicyasyncjobstatus.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e3d79622b8ba531dc299986848bc459a1356685d8c2c6a5ab4c4b46b5dfb1d4
description: Use this service to fetch the status of the asynchronous batch job.
products:
  - Insurance
release: "264"
---
# InsPolicyService:getPolicyAsyncJobStatus

Use this service to fetch the status of the asynchronous batch job.

Class: `InsPolicyService`

Method: `getPolicyAsyncJobStatus`

## How It Works

1. The service takes `jobId`, `policyId`, or `referencePolicyNumber` as an input parameter. When you pass more than one input parameter in the request, the `jobId` takes precedence, followed by `policyId`, and then `referencePolicyNumber`.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important If you pass more than one of the accepted parameters and any one of them is invalid, the service returns an error.
2. The service first validates field-level permissions and then retrieves the status of the asynchronous process. The possible values are:
    
    - `WaitingToProcess`—The job is in the queue.
    - `InProgress`—The job is in progress.
    - `Success`—The job is successful.
    - `Failed`—The job failed.
    - `Aborted`—The admin aborted the operation.
3. The service returns the status of the latest `jobId` for a given policy based on the `createdDate`.

## Inputs

You must pass one of these inputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301228e152">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301228e155">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d301228e152 ">
              <code>jobId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d301228e155 ">
              <p style="margin-bottom:0;">The asynchronous job ID that’s returned by the asynchronous batch job.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d301228e152 ">
              <code>policyId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d301228e155 ">
              <p style="margin-bottom:0;">The policy ID being monitored by the asynchronous job.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d301228e152 ">
              <code>referencePolicyNumber</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d301228e155 ">
              <p style="margin-bottom:0;">The reference number of the policy. This option isn’t supported for
                multi-root services.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON.

`{      "jobId": "7075j00004uK6GjAAK"               or      "policyId": "0YT5w000000Y8MNGA0"               or      "referencePolicyNumber": "0YT5w000000Y8MNGA0" }`
  

## Output

 
| Option | Description |
| --- | --- |
| `jobId` | The asynchronous job ID for the process. If you didn't provide the `jobId` as input and must know it, you can retrieve it from the output. |
| `status` | The status of the asynchronous process. Possible values include: WaitingToProcess, InProgress, Success, Failed, and Aborted. |
| `error` | The error message that’s returned when a job succeeds, fails, or is aborted. |

## Output JSON

Here's the sample output JSON.

`{       "status": "Success",       "jobId": "7075j00004uK6GjAAK",       "errorCode": "INVOKE-200",       "error": "OK" }`