---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 977d4377f3ecbbdd48934382081b24bb0b7f105c7d68ae1721f1e4d804ccb5c2
title: Create the Retrieve Managed Accounts With Read and Write Access Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_action_get_accts_read_write.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_get_accts_read_write.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b540c23addcf594fc384594d71c8a84b5ac0b0d87cef24646b5ba6a9e7d72d70
description: Create a custom action that returns a list of accounts the user has both read and write access to. This action lets the agent work with accounts the user has the correct permissions to modify.
products:
  - Consumer Goods
release: "264"
---
# Create the Retrieve Managed Accounts With Read and Write Access Action

Create a custom action that returns a list of accounts the user has both read and write access to. This action lets the agent work with accounts the user has the correct permissions to modify.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on licenses</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8466e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8466e72 ">To create custom agent actions for TPM Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8466e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Agentforce Assets, and then select **Agentforce Assets**.
2. Click **Actions**.
3. Click **New Agent Action**.
4. For **Reference Action Type**, select **Flow**.
5. For **Reference Action**, select **CGCloud: Get Managed Accounts With Read Write Access**.
6. Enter `Retrieve Managed Accounts With Read and Write Access` for the **Agent Action Label** field and `Retrieve_Managed_Accounts_With_ReadWrite_Access` for the **Agent Action API Name** field.
7. Click **Next**.
8. For **Agent Action Instructions**, enter Returns the TPM Managed accounts with Read and Write Access for the given User.
9. For **Loading Text**, enter Loading Managed Accounts.
10. Under Input, for the Unused variable:
    1. In the **Instructions** field, enter Unused Variable.
    2. Clear the **Require Input** and **Collect data from user** checkboxes.
11. Under Output, for the Accounts variable:
    1. In the **Instructions** field, enter Managed Accounts with Read and Write Access.
    2. Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
    3. From the **Output Rendering** dropdown, select **Object**.
12. Click **Finish**.