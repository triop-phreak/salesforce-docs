---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e117cc4d0c3a0ed3fc640f1a4a568d4dad578e2b3c387f39e5b84571320e270
title: Create the Retrieve Promotion Measures Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_action_get_promo_meas.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_get_promo_meas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f28e8dc818d624415b72cd10af6888d89744d75f14978b5c0a5a5cf695e3b43c
description: Create a custom action that gets all measures for a promotion across its products. This lets the agent give performance data for a promotion.
products:
  - Consumer Goods
release: "264"
---
# Create the Retrieve Promotion Measures Action

Create a custom action that gets all measures for a promotion across its products. This lets the agent give performance data for a promotion.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106057e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106057e72 ">To create custom agent actions for TPM Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106057e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the **Quick Find** box, enter Agentforce Assets, and then select **Agentforce Assets**.
2. Click **Actions**.
3. Click **New Agent Action**.
4. From the Reference Action Type dropdown, select **Flow**.
5. From the Reference Action dropdown, select **CGCloud: Get Promotion Measures**.
6. Enter `Retrieve Promotion Measures` for the **Agent Action Label** field and `Retrieve_Promotion_Measures` for the **Agent Action API Name** field.
7. Click **Next**.
8. Configure the action's instructions and variables:
    
    - In the **Agent Action Instructions** field, enter Retrieves all measures for a single promotion for all its Products and product levels.
    - In the **Loading Text** field, enter Retrieving measures.
9. Under Input, for PromotionId:
    
    - In the **Instructions** field, enter Id of the Promotion.
    - Select the **Require Input** checkbox.
    - Clear the **Collect data from user** checkbox.
10. Under Output, configure the following:
    
    - For PromotionId:
        - In the **Instructions** field, enter Id of the Promotion.
        - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
        - From the **Output Rendering** dropdown, select **Text**.
    - For ResultMeasures:
        - In the **Instructions** field, enter Retrieved measures for the promotion. This response will contain up to 5000 data points. If this limit is exceeded a message will be set to inform. Measure data is returned on a tree like structure with root level being the Total Product aggregation. Below levels follow the Product hierarchy levels (product groups) while the last level contains the value for each of the measures.
        - Clear the **Filter from Agent Action** checkbox.
        - Select the **Show in conversation** checkbox.
        - From the **Output Rendering** dropdown, select **Rich Text**.
11. Click **Finish**.