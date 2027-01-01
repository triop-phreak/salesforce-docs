---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 325becc795a25ed304d21f8ccef3f160bcad09c2ae28a794b3f435accffdbb8f
title: Create the Read Account Available Measures Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_action_read_avl_meas.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_read_avl_meas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f2fddfb7fa0dd01de217f90b90d3f645d2bebc98bf30d20eba7d4fa0d8ae397
description: Create a custom action that returns a list of all measures for an account. The TPM agent uses the list to know what measures it can request.
products:
  - Consumer Goods
release: "264"
---
# Create the Read Account Available Measures Action

Create a custom action that returns a list of all measures for an account. The TPM agent uses the list to know what measures it can request.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10957e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10957e72 ">To create custom agent actions for TPM Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10957e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the **Quick Find** box, enter Agentforce Assets, and then select **Agentforce Assets**.
2. Click **Actions**.
3. Click **New Agent Action**.
4. From the Reference Action Type dropdown, select **Flow**.
5. From the Reference Action dropdown, select **CGCloud: Get Account Available Measures**.
6. Enter Read Account Available Measures for **Agent Action Label** and Read\_Account\_Available\_Measures for the **Agent Action API Name** field.
7. Click **Next**.
8. Configure the action's instructions and variables:
    
    - In the **Agent Action Instructions** field, enter Returns all the Available measures on the context of Account.
    - In the **Loading Text** field, enter Reading Available Measures.
9. Under Input, for Unused:
    
    - In the **Instructions** field, enter Unused Variable.
    - Clear the **Require Input** and **Collect data from user** checkboxes.
10. Under Output, for AvailableMeasures:
    
    - In the **Instructions** field, enter Available Measures to Request.
    - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
    - From the **Output Rendering** dropdown, select **Text**.
11. Click **Finish**.