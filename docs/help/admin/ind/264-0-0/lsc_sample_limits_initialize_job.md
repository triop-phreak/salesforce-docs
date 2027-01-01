---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdfafad08ebbbfe2776c8763354b1f4143b7e05cb220ea34138352127daad134
title: Initialize Sample Limits for Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_limits_initialize_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_initialize_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b01af0ac2777f62bb1029b9f66fae4364bd7c72dc6d8f547fa46bf47d04cd25f
description: To initialize the sample limit templates that are assigned to healthcare professional (HCP) and healthcare organization (HCO) accounts for the first time, run the Assign Sample Limit Templates to Accounts job. When you initialize the templates, provider sample limit records are created for each account and product based on the sample limit template and rules.
products:
  - Life Sciences
release: "264"
---
# Initialize Sample Limits for Accounts

To initialize the sample limit templates that are assigned to healthcare professional (HCP) and healthcare organization (HCO) accounts for the first time, run the Assign Sample Limit Templates to Accounts job. When you initialize the templates, provider sample limit records are created for each account and product based on the sample limit template and rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d171644e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171644e66 ">To run sample limit jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171644e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select **Sample Limits**, and then select **Sample Limit Jobs**.
3. Under Assign Sample Limit Templates to Accounts, click **Run Now**.
4. In the Account Scope field, select whether to initialize sample limits for all accounts, a specific account, or a segment of accounts.
5. Select whether to initialize sample limits for only HCP accounts, only HCO accounts, or both HCP and HCO accounts.
6. If you’re initializing sample limits for only a certain account, select an account.
7. If you’re initializing sample limits for only a certain segment of accounts, select a segment.
8. Select a sample limit template to apply to the accounts.
9. To set how many accounts to initialize sample limits for in this job run, adjust the batch size.
10. Run the job.
    
    The job runs asynchronously. To see the job’s status, monitor the log on the Sample Limit Jobs page.
    
    In the job log, this job’s name is SampleLimitJobInit. Running this job for all accounts or for a segment of accounts creates two entries in the log. One entry tracks the sample limit records created and one entry tracks updates to the created records. The number of records processed in each entry can be different if there aren’t records to update.