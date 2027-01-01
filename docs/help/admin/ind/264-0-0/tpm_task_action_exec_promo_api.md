---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55f63aa0a34f135c1838f26744b71a070190b3cb950d7d8b5878627bb0e44c20
title: Create the Execute Promotion BO API Workflow Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_action_exec_promo_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_exec_promo_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45079fdb50966ac5a54eb5e58027dec6106c9a2e0c5a4e28fe3525a4ff1279b7
description: Create a custom action that runs a promotion business object (BO) API workflow. This action lets the agent update a promotion record for the user.
products:
  - Consumer Goods
release: "264"
---
# Create the Execute Promotion BO API Workflow Action

Create a custom action that runs a promotion business object (BO) API workflow. This action lets the agent update a promotion record for the user.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31444e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31444e72 ">To create custom agent actions for TPM Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31444e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the **Quick Find** box, enter Agentforce Assets, and then select **Agentforce Assets**.
2. Click **Actions**.
3. Click **New Agent Action**.
4. From the Reference Action Type dropdown, select **Apex**.
5. From the **Reference Action Category** dropdown, select **Invocable Method**.
6. From the Reference Action dropdown, select **Execute Promotion BO API Workflow**.
7. Enter `Execute Promotion BO API Workflow` for the **Agent Action Label** field and `Execute_Promotion_BO_API_Workflow` for the **Agent Action API Name** field.
8. Click **Next**.
9. Configure the action's instructions and variables:
    
    - In the **Agent Action Instructions** field, enter Executes the given Promotion BO API Workflow for the given Promotion Payload.
    - In the **Loading Text** field, enter Working...
10. Under Input, for workflowActionParameters:
    
    - In the **Instructions** field, enter Promotion JSON payload. This attribute contains a serialized JSON payload that must be a JSON string respecting the workflow schema.
    - Select the **Require Input** checkbox.
    - Clear the **Collect data from user** checkbox.
11. Under Input, for workflowActionName:
    
    - In the **Instructions** field, enter Name of the workflow to execute. This attribute contains the name of the workflow to execute.
    - Select the **Require Input** checkbox.
    - Clear the **Collect data from user** checkbox.
12. Under Output, for promotion:
    
    - In the **Instructions** field, enter Created or updated record.
    - Clear the **Filter from Agent Action** checkbox.
    - Select the **Show in conversation** checkbox.
    - From the **Output Rendering** dropdown, select **Object**.
13. Under Output, for isError:
    
    - In the **Instructions** field, enter If true, the request finished with error.
    - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
    - From the **Output Rendering** dropdown, select **Boolean**.
14. Under Output, for errorMessage:
    
    - In the **Instructions** field, enter In case of error, the error message.
    - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
    - From the **Output Rendering** dropdown, select **Text**.
15. Click **Finish**.