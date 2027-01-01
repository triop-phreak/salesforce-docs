---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13b49c120f89942ce1896d6a5c8ddf719f4ea0800ed87a26b92d0f0c24fb6c0c
title: Create Batch Jobs to Copy Healthcare Provider Addresses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_bulk_data_sync_create_batch_jobs_to_create_update_hcp_addresses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_bulk_data_sync_create_batch_jobs_to_create_update_hcp_addresses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05910ed9a83d145adacd41e9d73728d3ea03a6819124aabe0a3133e2d0adaf34
description: Create Batch Management jobs that trigger the necessary flows, which in turn call the invocable actions to create a copy of the Contact Point Addresses and Process Provider Affiliation Addresses.
products:
  - Life Sciences
release: "264"
---
# Create Batch Jobs to Copy Healthcare Provider Addresses

Create Batch Management jobs that trigger the necessary flows, which in turn call the invocable actions to create a copy of the Contact Point Addresses and Process Provider Affiliation Addresses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d188905e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d188905e68 ">To create a batch job:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d188905e68 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

## Create a Batch Job to Copy HCP Contact Point Addresses

Create the batch job to invoke the flow that triggers the Process Contact Point Address invocable action.

1. From Setup, in the Quick Find box, enter Batch Management, and select it.
2. Click **New**.
3. Complete the required fields.
    1. For Name, enter Process HCP Contact Point Addresses.
    2. For Process Type, select **Flow**.
    3. For Execution Process, select the Process HCP Contact Point Addresses flow.
    4. For Group, enter Life Sciences.
    5. Enter the batch size, retry count, and retry interval.
    6. Click **Next**.
4. Select the Flow Input Variable as **cpaRecordId** and Object as **Contact Point Address**.
5. Add conditions for the batch job.
    1. For Select Records When, select **Custom Condition Logic Is Met**.
    2. Enter this custom condition logic: (1 AND 2 AND 3) AND ( (4 AND 5) OR 6).
    3. Enter the conditions shown in the table.
        
        | Condition | Field | Operator | Type | Value |
        | --- | --- | --- | --- | --- |
        | 1 | Last Modified Date | Greater Than Or Equal To | Input Variable | startTime |
        | 2 | Last Modified Date | Less Than Or Equal To | Input Variable | endTime |
        | 3 | Last Modified By ID | Equals | Value | Integration User |
        | 4 | Created Date | Greater Than Or Equal To | Input Variable | startTime |
        | 5 | Created Date | Less Than Or Equal To | Input Variable | endTime |
        | 6 | Active | Equals | Value | False |
6. Save and activate the batch job.

## Create Batch Job to Copy Provider Affiliation Addresses

Create the batch job to invoke the flow that triggers the Process Affiliation Address Records invocable action.

1. From Setup, in the Quick Find box, enter Batch Management, and select it.
2. Click **New**.
3. Complete the required fields.
    1. For Name, enter Process Provider Affiliation Addresses.
    2. For Process Type, select **Flow**.
    3. For Execution Process, select the Process Provider Affiliation Addresses flow.
    4. For Group, enter Life Sciences.
    5. Enter the batch size, retry count, and retry interval.
    6. Click **Next**.
4. Select the Flow Input Variable as **affiliationRecordId** and Object as **Provider Affiliation**.
5. Add conditions for the batch job.
    1. For Select Records When, select **Custom Condition Logic Is Met**.
    2. Enter this custom condition logic: (1 AND 2 AND 3 AND 4 AND 5 AND 6) AND ( (7 AND 8) OR 9).
    3. Enter the conditions shown in the table.
        
        | Condition | Field | Operator | Type | Value |
        | --- | --- | --- | --- | --- |
        | 1 | Last Modified Date | Greater Than Or Equal To | Input Variable | startTime |
        | 2 | Last Modified Date | Less Than Or Equal To | Input Variable | endTime |
        | 3 | Last Modified By ID | Equals | Value | Integration User |
        | 4 | Affiliation Type | Equals | Value | Hard |
        | 5 | Account Person Account | Equals | Value | True |
        | 6 | Related Account Person Account | Equals | Value | False |
        | 7 | Created Date | Greater Than Or Equal To | Input Variable | startTime |
        | 8 | Created Date | Less Than Or Equal To | Input Variable | endTime |
        | 9 | Active | Equals | Value | False |
6. Save and activate the batch job.