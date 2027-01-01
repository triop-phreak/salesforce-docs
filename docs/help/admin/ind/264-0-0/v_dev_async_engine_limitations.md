---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 702e6f5222bf2baabad43cf2a7992c5c2cecdbe630e9863dd5f02b4b42f25f2d
title: Limitations with the Async Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_engine_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f8aa94a056256c178fb36059a7255a831e2df59d85fd28da05a54ee54e819fa
description: The Asynch Engine has some restrictions, such as API payload, processing, and maximum thread limits.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Limitations with the Async Engine

The Asynch Engine has some restrictions, such as API payload, processing, and maximum thread limits.

## API Payload Limits

The limitation is in the size of the field that stores the information in Salesforce (in Objects and Platform Events). The largest field can store 131,072 characters and the Async Engine stores the information as serialized/stringified JSON. So, to maximize usability, the payload is split into 3 fields.

- Any complex JSON array that fits inside 131,072 char length.
    
    - e.g. \[{"key1":"value","key2":"value","key3":\["value","value","value"\]},{"key1":"value","key3":\["value","value","value"\]},...\]
- The maximum number of items to process is 65,535 (single digit array).
    
    - e.g \[1,2,3,8,...\]
- The maximum number of Salesforce IDs is 7,281 15-digit IDs or 6,241 18-digit IDs.
    
    - e.g \["aBc12300000AbcD","aBc12300000AccD","aBc12300000AdcD",...\]
    - Remember you can remove the last 3 digits of an 18-digit ID to use in Salesforce.
    - If you need to process more than 6,241 18-digit IDs then you call the same Async Process multiple times in the same transaction passing batches of 6,241 items to each instance you create. For example, if we need to process 50,000 records then we can create 9 Async Processes and each one gets 6,241 IDs to process except the last one that will get only 72 IDs (50,000 = 8 x 6,241 + 72).

- Any complex JSON object that fits inside 131,072 char length.
    
    - e.g. {"key1":"value","key2":"value","key3":\["value","value","value"\],"key4":"value","key5":\["value","value","value"\],...}

- The maximum number of steps is 135 (worst-case scenario configured with all optional attributes and 80 char names).

## Custom Process Governor Limits

Since the Async Engine uses Async Apex Queueable then all Salesforce [Async Apex Governor Limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm) apply to your custom process as per normal. Furthermore, the Async Engine consumes a few limits to execute and reduces the limits available for your custom process. The major limits that are impacted by the Async Engine are highlighted in the table below.

The only [Queueable limit](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_queueing_jobs.htm) that would impact your development is “For Developer Edition and Trial organizations, the maximum stack depth for chained jobs is 5, which means that you can chain jobs four times and the maximum number of jobs in the chain is 5, including the initial parent queueable job.” So, if development/testing is done in a Developer org or Trial org and the Async Engine requires more than 5 queueable jobs in one chain then the Async Engine will return an error (“System.AsyncException::Maximum stack depth has been reached.”).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28311e147">
              <p style="margin-bottom:0;">Limit</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28311e153">
              <p style="margin-bottom:0;">Async Apex Allows</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28311e159">
              <p style="margin-bottom:0;">StartProcess Allows</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28311e165">
              <p style="margin-bottom:0;">ExecuteProcess Allows</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28311e171">
              <p style="margin-bottom:0;">FinishProcess Allows</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e147 ">
              <p style="margin-bottom:0;">SOQL Queries</p>
            </td>

            <td data-label="Async Apex Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e153 ">
              <p style="margin-bottom:0;">200</p>
            </td>

            <td data-label="StartProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e159 ">
              <p style="margin-bottom:0;">199^</p>
            </td>

            <td data-label="ExecuteProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e165 ">
              <p style="margin-bottom:0;">200</p>
            </td>

            <td data-label="FinishProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e171 ">
              <p style="margin-bottom:0;">196^</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e147 ">
              <p style="margin-bottom:0;">SOQL Records</p>
            </td>

            <td data-label="Async Apex Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e153 ">
              <p style="margin-bottom:0;">50,000</p>
            </td>

            <td data-label="StartProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e159 ">
              <p style="margin-bottom:0;">49,999^</p>
            </td>

            <td data-label="ExecuteProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e165 ">
              <p style="margin-bottom:0;">50,000</p>
            </td>

            <td data-label="FinishProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e171 ">
              <p>Varies</p>
              <p style="margin-bottom:0;">(49,997 minus the # of executeProcess jobs created in the Step)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e147 ">
              <p style="margin-bottom:0;">DML Statements</p>
            </td>

            <td data-label="Async Apex Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e153 ">
              <p style="margin-bottom:0;">150</p>
            </td>

            <td data-label="StartProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e159 ">
              <p style="margin-bottom:0;">147^</p>
            </td>

            <td data-label="ExecuteProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e165 ">
              <p style="margin-bottom:0;">148^</p>
            </td>

            <td data-label="FinishProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e171 ">
              <p style="margin-bottom:0;">147^</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e147 ">
              <p style="margin-bottom:0;">DML Records</p>
            </td>

            <td data-label="Async Apex Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e153 ">
              <p style="margin-bottom:0;">10,000</p>
            </td>

            <td data-label="StartProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e159 ">
              <p style="margin-bottom:0;">9,997^</p>
            </td>

            <td data-label="ExecuteProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e165 ">
              <p style="margin-bottom:0;">9,998^</p>
            </td>

            <td data-label="FinishProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e171 ">
              <p style="margin-bottom:0;">9,997^</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e147 ">
              <p style="margin-bottom:0;">CPU Time</p>
            </td>

            <td data-label="Async Apex Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e153 ">
              <p>60,000 milliseconds</p>
              <p style="margin-bottom:0;">(60s or 1min)</p>
            </td>

            <td data-label="StartProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e159 ">
              <p>59,800 milliseconds*</p>
              <p style="margin-bottom:0;">(~60s or ~1min)</p>
            </td>

            <td data-label="ExecuteProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e165 ">
              <p>59,800 milliseconds*</p>
              <p style="margin-bottom:0;">(~60s or ~1min)</p>
            </td>

            <td data-label="FinishProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e171 ">
              <p>59,600 milliseconds*</p>
              <p style="margin-bottom:0;">(~60s or ~1min)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e147 ">
              <p style="margin-bottom:0;">Heap Size</p>
            </td>

            <td data-label="Async Apex Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e153 ">
              <p style="margin-bottom:0;">12 MB</p>
            </td>

            <td data-label="StartProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e159 ">
              <p style="margin-bottom:0;">11.4 MB*</p>
            </td>

            <td data-label="ExecuteProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e165 ">
              <p style="margin-bottom:0;">11.5 MB*</p>
            </td>

            <td data-label="FinishProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e171 ">
              <p>Varies - Typical/Avg. 11.0 MB*</p>
              <p style="margin-bottom:0;">(proportional to the # of executeProcess jobs created in the Step)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e147 ">
              <p style="margin-bottom:0;">Enqueue jobs (System.enqueueJob)</p>
            </td>

            <td data-label="Async Apex Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e153 ">
              <p style="margin-bottom:0;">1</p>
            </td>

            <td data-label="StartProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e159 ">
              <p style="margin-bottom:0;">0</p>
            </td>

            <td data-label="ExecuteProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e165 ">
              <p style="margin-bottom:0;">0</p>
            </td>

            <td data-label="FinishProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e171 ">
              <p style="margin-bottom:0;">0</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e147 ">
              <p style="margin-bottom:0;">Max Async Apex per 24h</p>
            </td>

            <td data-label="Async Apex Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e153 ">
              <p style="margin-bottom:0;">250,000 or the number of user licenses in your org multiplied by 200,
                whichever is greater</p>
            </td>

            <td data-label="StartProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e159 ">
              <p style="margin-bottom:0;">Each Step will consume 1 Async Apex</p>
            </td>

            <td data-label="ExecuteProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e165 ">
              <p>It’s a complex formula but each Step will consume approximately (round
                up):</p>
              <p style="margin-bottom:0;">itemsToProcessList size divided by itemsToProcessPerAsyncJob</p>
            </td>

            <td data-label="FinishProcess Allows" class="slds-cell-wrap" style="vertical-align:top;" headers="d28311e171 ">
              <p style="margin-bottom:0;">Each Step will consume 1 Async Apex</p>
            </td>

          </tr>
        </tbody>
      </table>

^ These only apply if the custom process is a VIP or implements a Vlocity Open Interface. If the custom process implements Callable then it has the full Async Apex Allowance as it’s outside the managed package.

\* These are worst-case scenarios with the maximum JSON payload (131,072 char) in the itemsToProcessList and additionalData.

Your custom code can NOT enqueue a queueable job (call System.enqueueJob). If it does then the Async Engine may fail as only 1 job can be enqueued per queueable Apex (and the Async Engine uses enqueueing).

Your custom code can perform all other actions an Async Apex can do such as make API/HTTP calls, perform SOQLs and DMLs, etc.

The “Max Async Apex per 24h” is the most likely governor limit your org will hit. If that’s the case then contact your Salesforce Account Manager or representative to see how you can increase this limit.

## Execution Speed (Max Number of Threads)

One Async Process will have up to 50 threads executing in parallel at any point in time. So, the maximum number of threads executing an Async Process is 50.

An org may have more than 50 threads available to process queueable async jobs depending on your org type (Enterprise, Unlimited, etc.) and how busy the org instance is (how many other async jobs are executing). In that case, the threads are shared by all Async Processes executing at the same time (and any custom Async Apex that is not part of the Async Process). In other words, each Async Process will have a smaller number of threads available for its execution as the threads are shared by all async apex (future and queueable). And the order of execution is not guaranteed (an Async Process that started later may finish before another Async Process that started earlier).

So, the higher load of Async Apex (future or queueable) in the org then the slower the Async Process will be (will take longer to complete).

## Chain on Step Is Not Supported in VOIAsyncProcess

When an Integration Procedure runs through VOIAsyncProcess, Chain on Step has no effect. The Async Engine doesn't pass chainable=true when invoking the Integration Procedure, so all elements execute in a single transaction, even when Chain on Step is enabled on every element. If your Integration Procedure contains DML operations followed by callouts, the callout no longer works when invoked through VOIAsyncProcess.

To work around this limitation, separate DML and callout operations into two Integration Procedures, or invoke the Integration Procedure directly with chainable=true