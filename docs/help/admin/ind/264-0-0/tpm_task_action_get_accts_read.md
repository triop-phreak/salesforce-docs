---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9532d9c144b81e582d93ad271bcf689792d8801ddc21c7d10130ec80d6afe20d
title: Create the Retrieve Managed Accounts With Read Access Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_action_get_accts_read.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_get_accts_read.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bcd69481084920796a9f275c820d11c4d861569d68acfdc9a77c9dda4948f6a
description: Create a custom action that returns a list of accounts the user can read. This lets the agent work with accounts the user can see.
products:
  - Consumer Goods
release: "264"
---
# Create the Retrieve Managed Accounts With Read Access Action

Create a custom action that returns a list of accounts the user can read. This lets the agent work with accounts the user can see.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91140e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91140e72 ">To create custom agent actions for TPM Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91140e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the **Quick Find** box, enter Agentforce Assets, and then select **Agentforce Assets**.
2. Click **Actions**.
3. Click **New Agent Action**.
4. From the Reference Action Type dropdown, select **Flow**.
5. From the Reference Action dropdown, select **CGCloud: Get Managed Accounts With Read Access**.
6. Enter `Retrieve Managed Accounts With Read Access` for the **Agent Action Label** field and `Retrieve_Managed_Accounts_With_Read_Access` for the **Agent Action API Name** field.
7. Click **Next**.
8. Configure the action's instructions and variables:
    
    - In the **Agent Action Instructions** field, enter Returns the TPM Managed accounts with Read Access for the given User.
    - In the **Loading Text** field, enter Loading Managed Accounts.
9. Under Input, for Unused:
    
    - In the **Instructions** field, enter Unused Variable.
    - Clear the **Require Input** and **Collect data from user** checkboxes.
10. Under Output, for Accounts:
    
    - In the **Instructions** field, enter Managed Accounts with Read Access.
    - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
    - From the **Output Rendering** dropdown, select **Object**.
11. Click **Finish**.