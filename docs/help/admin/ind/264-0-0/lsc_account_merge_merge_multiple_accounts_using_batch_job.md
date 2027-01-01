---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5436f5476b1e4b7b9b3069843359b3f350d84e83328d1f04e67928cc6a7991a
title: Merge Multiple Accounts by Using a Batch Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_merge_merge_multiple_accounts_using_batch_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_merge_merge_multiple_accounts_using_batch_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac3d3ef5ae08a56ef4e840f7b65ad06c4890fe4348b14b6203622a3ef9553ec6
description: Use the Merge Account batch job to efficiently merge multiple accounts at once. This job retrieves all merge request records in Requested status and merges the corresponding accounts.
products:
  - Life Sciences
release: "264"
---
# Merge Multiple Accounts by Using a Batch Job

Use the Merge Account batch job to efficiently merge multiple accounts at once. This job retrieves all merge request records in Requested status and merges the corresponding accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53704e72">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53704e72 ">To create merge requests and run the Merge Account batch job</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53704e72 ">Life Sciences Commercial Admin permission set</td>

            </tr>
          </tbody>
        </table>

## Create a Merge Request

Each merge request record represents a mapping of consolidated and merged accounts. You can create multiple mappings by creating merge request records. These records are further used in ‌batch job processing.

1. From the App Launcher, find and select **Merge Requests**.
2. Click **New**.
3. Select **Account** as object type.
4. For status, select **Requested**.
5. Enter a value for Winning Record Identifier or Winning External Record Identifier.
6. Enter a value for Losing Record Identifier or Losing External Record Identifier.
7. To include field values from a merged account when the corresponding fields in the consolidated account are blank, select **Override Blank Values**.
8. Save your changes.

## Run the Merge Account Batch Job

Run the Merge Accounts batch job to merge multiple accounts into one so that your users can access the correct accounts. You can run the job manually on an ad hoc basis, or you can schedule the job to run later or at a regular interval. For example, schedule the merge account job to run daily to make sure that new sales reps have access to the unique accounts.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Account Management**, and then select **Merge Account**.
3. Run the batch job or schedule it for later. See [Run Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_run_batch_job.htm&release=264.0.0&type=5 "Automate the processing of large record volumes by running Apex batch jobs from the Admin Console.")