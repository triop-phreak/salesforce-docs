---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6e3d64d0d5c8e3a71de98be95c7c8f6428e4258d9baa949549639cd9394406a
title: Create the Get Promotion BO API Workflow Input Schema Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_action_get_api_schema.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_get_api_schema.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e7334cca2ae1aa6e2d3af1b3b2e376a0a6524bc8f37d57d3ec5182378c355c9
description: Create a custom action that gets the required structure (schema) for a promotion business object (BO) API workflow.
products:
  - Consumer Goods
release: "264"
---
# Create the Get Promotion BO API Workflow Input Schema Action

Create a custom action that gets the required structure (schema) for a promotion business object (BO) API workflow.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122094e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122094e72 ">To create custom agent actions for TPM Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122094e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the **Quick Find** box, enter Agentforce Assets, and then select **Agentforce Assets**.
2. Click **Actions**.
3. Click **New Agent Action**.
4. From the Reference Action Type dropdown, select **Apex**.
5. From the **Reference Action Category** dropdown, select **Invocable Method**.
6. From the Reference Action dropdown, select **Get BO API Workflow Schema**.
7. Enter `Get Promotion BO API Workflow Input Schema` for the **Agent Action Label** field and `Get_Promotion_BO_API_Workflow_Input_Schema` for the **Agent Action API Name** field.
8. Click **Next**.
9. Configure the action's instructions and variables:
    
    - In the **Agent Action Instructions** field, enter Retrieves the schema of the Promotion JSON object for the given BO API Workflow.
    - In the **Loading Text** field, enter Working...
10. Under Input, for workflowActionName:
    
    - In the **Instructions** field, enter Promotion BO API Workflow name to get the schema for.
    - Select the **Require Input** checkbox.
    - Clear the **Collect data from user** checkbox.
11. Under Output, for schema:
    
    - In the **Instructions** field, enter Schema for BO API Workflow. PromotionJSON payload must adhere to this schema.
    - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
    - From the **Output Rendering** dropdown, select **@apexClassType/cgcloud\_\_c\_\_TPM\_BOAPI\_GetPromotionSchema$SchemaDefinition**.
12. Click **Finish**.