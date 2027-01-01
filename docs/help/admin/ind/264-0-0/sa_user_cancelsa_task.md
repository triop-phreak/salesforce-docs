---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b625394db48f610e45dd6af087f46a1b144b062c52b61f19ee16b5d210d6ae68
title: Cancel a Sales Agreement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_user_cancelsa_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_user_cancelsa_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c4e373934ed44d1424921256baaa0efaf616b417c05b6d173108fe8d86d25b6
description: You can cancel an approved or activated sales agreement. After a sales agreement is cancelled, it can’t be edited. Actuals for a sales agreement are recalculated after it’s cancelled.
products:
  - Manufacturing
release: "264"
---
# Cancel a Sales Agreement

You can cancel an approved or activated sales agreement. After a sales agreement is cancelled, it can’t be edited. Actuals for a sales agreement are recalculated after it’s cancelled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61813e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61813e69 ">To modify sales agreement</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61813e69 ">Read, Edit permissions on Sales Agreement</td>

          </tr>
        </tbody>
      </table>

You can’t cancel a sales agreement if it’s in the Draft, Under Revision, or Expired status.

1. From the quick actions menu on a sales agreement record, click **Cancel**.
2. To confirm your action, click **Yes**.
    
    For active sales agreements with the Actuals Calculation Mode as Automatically from direct orders or Automatically from orders through contracts, all actual quantities are recalculated when you cancel the sales agreement. You receive an in-app notification when the recalculation is complete.

If the process fails, you can click **Recalculate Actuals** on the Agreement Terms tab to initiate the process.