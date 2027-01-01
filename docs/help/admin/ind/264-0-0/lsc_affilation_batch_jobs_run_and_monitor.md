---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 494338d5e1756a4a4373f205b02b7366314ce86ba837b79467962f6d5ce64d48
title: Run Affiliation ‌Batch Apex Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affilation_batch_jobs_run_and_monitor.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affilation_batch_jobs_run_and_monitor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97241c7a4b3eceeca10717998ed4f4790c400d12d7e7b410b2853bb8589b21b6
description: Run batch Apex jobs from the Developer console to automate tasks such as setting affiliation types, creating reciprocal affiliations, and establishing primary affiliations between accounts and parent organizations. Track the status and health of your batch Apex jobs and terminate them from Setup when necessary.
products:
  - Life Sciences
release: "264"
---
# Run Affiliation ‌Batch Apex Jobs

Run batch Apex jobs from the Developer console to automate tasks such as setting affiliation types, creating reciprocal affiliations, and establishing primary affiliations between accounts and parent organizations. Track the status and health of your batch Apex jobs and terminate them from Setup when necessary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d239880e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239880e68 ">To create, edit, and delete Life Sciences Cloud data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239880e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you run the AffiliationDataLoadProcessorBatcha batch job, turn off the HardAffiliationHandler and the AffiliationReciprocalHandler trigger handlers. Before you run the AccountPrimaryAffiliationBatch batch job, turn off the HealthcareProviderAffiliationHandler trigger handler.

Run the batch Apex job using this Apex code: `Map<String, Object> paramMap = new Map<String, Object>{ 'batchName' => '{your_batch_name}', 'batchSize' => '{your_batch_size}', 'isCreatedByCurrentUser' => '{your_is_created_by_current_user_boolean}', 'createdAfter' => '{your_datetime}', 'whereClause' => '{your_where_clause_string}' }; // Call Boolean result = (Boolean)(lsc4ce.LifeScienceApi.getInstance(lsc4ce.LifeScienceApi.Command.AffiliationBatchJob).execute(paramMap)); System.debug('Result: ' + result);`

The batchSize, createdAfter, isCreatedByCurrentUser, and whereClause parameters are optional. For instructions on how to run batch Apex jobs, see [Executing Anonymous Apex Code](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_execute_anonymous.htm&type=5&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_example.png)

Example `Map<String, Object> paramMap = new Map<String, Object>{ 'batchName' => 'AffiliationDataLoadProcessorBatch', 'batchSize' => 200, 'isCreatedByCurrentUser' => true, 'createdAfter' => Datetime.newInstance(2025, 8, 1, 0, 0, 0), 'whereClause'=> 'AffiliationStrengthType = \'High\'' }; // Call Boolean result = (Boolean)(lsc4ce.LifeScienceApi.getInstance(lsc4ce.LifeScienceApi.Command.AffiliationBatchJob).execute(paramMap)); System.debug('Result: ' + result);`

This code runs the AffiliationDataLoadProcessorBatch job, setting the batch size to 200. It processes only the records that were created by the logged in user on the 1st of August 2025 at 0 hours. It executes the records with the affiliation-strength type as high.