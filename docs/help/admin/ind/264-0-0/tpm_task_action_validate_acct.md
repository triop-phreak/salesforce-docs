---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f77cb44964da288096f7462caa6b05c247152e2db5814d1a862c4020d1ee4a7
title: Create the Validate TPM Account Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_action_validate_acct.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_validate_acct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 290243d53f6e4260f1f856a5e587f7509032b85bd5e700990e984cd648e3b809
description: Create a custom action that validates if the user has access for a specific Trade Promotion Management (TPM) account. This action makes sure the agent only works on authorized records.
products:
  - Consumer Goods
release: "264"
---
# Create the Validate TPM Account Action

Create a custom action that validates if the user has access for a specific Trade Promotion Management (TPM) account. This action makes sure the agent only works on authorized records.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41436e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41436e72 ">To create custom agent actions for TPM Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41436e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the **Quick Find** box, enter Agentforce Assets, and then select **Agentforce Assets**.
2. Click **Actions**.
3. Click **New Agent Action**.
4. From the Reference Action Type dropdown, select **Flow**.
5. From the Reference Action dropdown, select **CGCloud: Validate TPM Account**.
6. Enter `Validate TPM Account` for the **Agent Action Label** field and `Validate_TPM_Account` for the **Agent Action API Name** field.
7. Click **Next**.
8. Configure the action's instructions and variables:
    
    - In the **Agent Action Instructions** field, enter Validates TPM Account access for the running user.
    - In the **Loading Text** field, enter Loading Account.
9. Under Input, for AccountId:
    
    - In the **Instructions** field, enter Account Id to get Access levels.
    - Select the **Require Input** checkbox.
    - Clear the **Collect data from user** checkbox.
10. Under Output, configure the following:
    
    - For AccountId:
        - In the **Instructions** field, enter Account Id.
        - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
        - From the **Output Rendering** dropdown, select **Text**.
    - For HasReadAccess:
        - In the **Instructions** field, enter If the user has read access to the account.
        - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
        - From the **Output Rendering** dropdown, select **Boolean**.
    - For HasReadWriteAccess:
        - In the **Instructions** field, enter If the running user has ReadWrite access to the account.
        - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
        - From the **Output Rendering** dropdown, select **Boolean**.
    - For AdditionalMessage:
        - In the **Instructions** field, enter Additional context information about the account.
        - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
        - From the **Output Rendering** dropdown, select **Text**.
11. Click **Finish**.