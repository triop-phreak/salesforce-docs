---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cab64313e1788b75f7e10f26483122c7584250107803e705c9635caf0245efa
title: Schedule the Account Sharing Batch Process (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_schedule_apex_for_account_sharing_batchprocess.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_schedule_apex_for_account_sharing_batchprocess.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 246f746fd74d7a822d5571602f7142fdf0c2631b573e8c583d4b7e018b8623a9
description: Schedule an Apex class to run the account sharing batch process and make the supporting accounts—Wholesaler, Distributor, or Payer—visible to users.
products:
  - Consumer Goods
release: "264"
---
# Schedule the Account Sharing Batch Process (Enhanced Model)

Schedule an Apex class to run the account sharing batch process and make the supporting accounts—Wholesaler, Distributor, or Payer—visible to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14140e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14140e64 ">To schedule an Apex batch process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14140e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Apex Classes, and then select **Apex Classes**.
2. Click **Schedule Apex**.
3. Select the Apex class as **AccountSharingCriterionBatch**.
    
    If the Apex class isn’t listed, find and open the Apex class in Developer Console. Then retry selecting the apex class on the Schedule Apex page.
4. Specify how often you want the apex class to run.
    
    We recommend that you schedule to run the batch process weekly.
5. Save your changes.

To monitor the jobs, from Setup, in the Quick Find box, enter Scheduled Jobs, and then select **Scheduled Jobs**.

#### See Also

- [Schedule an Apex Batch Process](https://help.salesforce.com/s/articleView?id=ind.cg_task_schedule_server_processes.htm&type=5&language=en_US)