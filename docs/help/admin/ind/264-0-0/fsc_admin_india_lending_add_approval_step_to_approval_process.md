---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a93b9f8d5fb9560e253740e796ec53eb3f648cda65e9fb575af09fc339860a5
title: Add an Approval Step to the Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_add_approval_step_to_approval_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_add_approval_step_to_approval_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cb85538db5605eb428273508f88dfa2955b5209185d79f5fd7f93461caff840
description: Add an approval step to determine the records that can advance to that step and the approver, and to determine whether an approver’s delegate can respond to the requests.
products:
  - Financial Services
release: "264"
---
# Add an Approval Step to the Approval Process

Add an approval step to determine the records that can advance to that step and the approver, and to determine whether an approver’s delegate can respond to the requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37685e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37685e69 ">To add an approval step:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37685e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Approval Processes, and then click **Approval Processes**.
2. Select the approval process that you want to add the approval step to.
3. Under Approval Steps, click **New Approval Step**.
4. Enter a name for the approval step, and then click **Next**.
5. Select **All records should enter this step**, and then click **Next**.
6. Select **Automatically assign to queue**, and then select a queue.
7. Save your changes.