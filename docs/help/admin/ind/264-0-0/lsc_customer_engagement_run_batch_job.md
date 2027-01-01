---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56a5f47eed119037cd67985b1e187c785dfe2b7dafd05defb739e490adbc4afc
title: Run Batch Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_run_batch_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_run_batch_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fabe140e3f335445127513937c9215d7d6d44485c57589c99789fa679af1b656
description: Automate the processing of large record volumes by running Apex batch jobs from the Admin Console.
products:
  - Life Sciences
release: "264"
---
# Run Batch Jobs

Automate the processing of large record volumes by running Apex batch jobs from the Admin Console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53213e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53213e68 ">To run batch jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53213e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
2. Select a tile and find the batch job you want to run. For example, Products.
3. To run the batch job now, click **Run Now**.
    1. Select a territory and its subordinates from the appropriate level in the territory hierarchy.
    2. Select the batch size for the job, drag the slider handle. The default value is 200.
    3. Click **Run**.
4. To schedule the job for a later time, click **Schedule**.
    1. Select a frequency.
    2. To select the batch size of the job, drag the slider handle. The default value is 200.
    3. Save your changes.