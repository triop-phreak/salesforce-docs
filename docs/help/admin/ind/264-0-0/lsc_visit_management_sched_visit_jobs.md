---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c37918b8b1bd23a55e6c706bfaa819c5fe2a0d65651ea88a0d691ce799448516
title: Schedule Visit Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_sched_visit_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_sched_visit_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49a3115a46313faf851b553bfd51f787f3d9d070badc5483e23047ba7cf57f82
description: Schedule a job to make sure the territory information in the Next Visit and Last Visit fields of account profiles is always current.
products:
  - Life Sciences
release: "264"
---
# Schedule Visit Jobs

Schedule a job to make sure the territory information in the Next Visit and Last Visit fields of account profiles is always current.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118614e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118614e68 ">To manage visit settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118614e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

This job uses visit data to calculate Year to Date Visits, Next Visits, and Last Visits on Provider Account Territory Information records.

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
2. Select **Visit Information** | **Visit Jobs**.
3. Locate the Update Provider Account Territory Information job.
4. Click **Schedule** to run the job repeatedly or **Run Now** to run the job immediately.