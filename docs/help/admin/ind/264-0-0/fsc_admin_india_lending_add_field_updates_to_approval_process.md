---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8907ac0a2c7091d304542d4856f203c53b59c1fb643de4319961ab2aba9b4979
title: Add Field Updates to the Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_add_field_updates_to_approval_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_add_field_updates_to_approval_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d20679848a8116bd032c644eecd096948a1bdcb2d88a073f1e4fb31cffd1f5b
description: Field updates change the selected field after the approval process is complete. You can add field updates for final approval actions and final rejection actions.
products:
  - Financial Services
release: "264"
---
# Add Field Updates to the Approval Process

Field updates change the selected field after the approval process is complete. You can add field updates for final approval actions and final rejection actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d169964e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169964e69 ">To add field updates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169964e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Add a field update for the final approval action.
    1. Under Final Approval Actions, click **Add New**, and then select **Field Update**.
    2. Enter a name for the field update.
        
        For example, Party Profile to Reviewed.
    3. Select **Stage** as the field to be updated.
    4. Under Specify New Field Value, select **A specific value**, and select **Approved**.
    5. Save your changes.
2. Add a field update for the Final Rejection action.
    1. Under Final Rejection Actions, click **Add New**, and then select **Field Update**.
    2. Enter a name for the field update.
        
        For example, enter Party Profile to Rejected.
    3. Select **Stage** as the field to be updated.
    4. Under Specify New Field Value, select **A specific value**, and select**Rejected**.
    5. Save your changes.