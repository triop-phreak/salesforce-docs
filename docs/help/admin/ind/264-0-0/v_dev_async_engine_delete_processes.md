---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 616c30b559139057d52cf419f1e455f7fe7c1dd5528980ec08baaf0f2726dd2a
title: Delete Async Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_engine_delete_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_delete_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc7feb6c6671dcf2a20085295ecb9825845f416792ef106247879c05ace29d0e
description: Delete old Async processes in your org to free up storage. You can specify either a date range or a list of record IDs when running this API.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Delete Async Processes

Delete old Async processes in your org to free up storage. You can specify either a date range or a list of record IDs when running this API.

## VIP or Apex

Class: AsyncProcessAdmin

Method Names:

- deleteAsyncProcessRecords(datetime startDateTime, datetime endDateTime, integer maxNumberOfRecordsToDelete): Deletes all jobs, steps, and Async processsed based on the date range that you specify. You can reduce the number of records to delete to avoid hitting governor limits.
- deleteAsyncProcessRecords(List<ID> asyncProcessIds): Delete all the jobs, steps and Async processes based on the IDs provided. You can reduce the number of records to delete to avoid hitting governor limits.

## Codes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d187085e55">
              <p style="margin-bottom:0;">Code</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d187085e61">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d187085e55 ">
              <p style="margin-bottom:0;">202</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d187085e61 ">
              <p style="margin-bottom:0;">OK</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d187085e55 ">
              <p style="margin-bottom:0;">400</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d187085e61 ">
              <p style="margin-bottom:0;">Input Error</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d187085e55 ">
              <p style="margin-bottom:0;">500</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d187085e61 ">
              <p style="margin-bottom:0;">Internal Error</p>
            </td>

          </tr>
        </tbody>
      </table>