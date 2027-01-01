---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81957d1046d81889d3dd4d179dc80601b1c6110ad912225365e53ec3cfc9c793
title: Monitor and Run Batch Jobs for Sample Limit Triggers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_limits_monitor_batch_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_monitor_batch_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61743df2ffae846872c159b79c1bc63f9c9b6a3d5e572b70c401d1d605b506d3
description: Sample limit trigger handlers use batch jobs to automate the processing of large volumes of records. Track the status and health of sample limit batch jobs, and reprocess records if the batch jobs fail.
products:
  - Life Sciences
release: "264"
---
# Monitor and Run Batch Jobs for Sample Limit Triggers

Sample limit trigger handlers use batch jobs to automate the processing of large volumes of records. Track the status and health of sample limit batch jobs, and reprocess records if the batch jobs fail.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72542e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72542e66 ">To create, edit, and delete Life Sciences Cloud data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72542e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72542e66 ">To use the Developer Console:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72542e66 ">API Enabled AND View All Data</td>

          </tr>
        </tbody>
      </table>

If a batch job fails for one of these trigger handlers, review the batch job and batch job part records to get details about the failures.

- CalculateShippedQuantityHandler
- NewAccountSampleLimitInitHandler
- NewAccountSampleLimitInitHandlerforHCO

Then, you can reprocess the failed records so the sample limits are created or updated.

1. From the Setup menu, open the Developer Console.
2. Select **Debug**, and then select **Open Execute Anonymous Window**.
3. To reprocess records created or updated via the CalculateShippedQuantityHandler trigger handler, enter this Apex code. In `sampleIds`, replace the example set of Provider Visit Requested Sample record IDs with your own.
    
    ```
    Set<Id> sampleIds = new Set<Id> { '001XXXXXXXXXXXXAA4', '001XXXXXXXXXXXXAA4' };
          
          Map<String, Object> paramMap = new Map<String, Object>();
          
          paramMap.put('action', 'updateSampleLimitsWithShippedQuantity');
          
          paramMap.put('providerVisitRqstSampleIds', sampleIds);
          
          LifeScienceApi.getInstance(LifeScienceApi.Command.SampleLimitsJobService).execute(paramMap);
    ```
4. To reprocess records created or updated via the NewAccountSampleLimitInitHandler or NewAccountSampleLimitInitHandlerforHCO trigger handlers, enter this Apex code. In `accountIds`, enter the IDs of the accounts to process and initialize sample limits for.
    
    ```
    Set<Id> accountIds = new Set<Id> { '001XXXXXXXXXXXXAA4', '001XXXXXXXXXXXXAA4' };
          
          Map<String, Object> paramMap = new Map<String, Object>();
          
          paramMap.put('action', 'initializeSampleLimitsForNewAccounts');
          
          paramMap.put('accountIds', accountIds);
          
          LifeScienceApi.getInstance(LifeScienceApi.Command.SampleLimitsJobService).execute(paramMap);
    ```
5. Click **Execute**.
    
    Executing the Apex code invokes the trigger handlers to reprocess the records. If the batch job fails again, failures are logged in new batch job and batch job part records.

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")
- [Developer Console](https://help.salesforce.com/s/articleView?id=platform.code_dev_console.htm&language=en_US)
- [_Apex Developer Guide_: Batch Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_batch.htm)