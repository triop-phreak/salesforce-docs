---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cd0856c034c2ac1030719e772ac7ebee6dabaa43157c675da4ed8a8e6c40865
title: Create the Get Products Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_action_get_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_get_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f0c5ecca31ed0e1137f0d4cfa200b141270d4f8e68f8e75588e62af09710ba2
description: Create a custom action that gets product records. The agent can filter information by products or product levels.
products:
  - Consumer Goods
release: "264"
---
# Create the Get Products Action

Create a custom action that gets product records. The agent can filter information by products or product levels.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27863e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27863e72 ">To create custom agent actions for TPM Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27863e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the **Quick Find** box, enter Agentforce Assets, and then select **Agentforce Assets**.
2. Click **Actions**.
3. Click **New Agent Action**.
4. From the Reference Action Type dropdown, select **Apex**.
5. From the **Reference Action Category** dropdown, select **Invocable Method**.
6. From the Reference Action dropdown, select **Get Products**.
7. Enter `Get Products` for the **Agent Action Label** field and `Get_Products` for the **Agent Action API Name** field.
8. Click **Next**.
9. Configure the action's instructions and variables:
    
    - In the **Agent Action Instructions** field, enter Finds and retrieves product records based on the given filters and search parameters.
    - In the **Loading Text** field, enter Searching Products.
10. Under Input, configure the following:
    
    - For dateFrom:
        - In the **Instructions** field, enter Timeframe Date From.
        - Clear the **Require Input** checkbox.
        - Select the **Collect data from user** checkbox.
    - For dateThru:
        - In the **Instructions** field, enter Timeframe Date Thru.
        - Clear the **Require Input** checkbox.
        - Select the **Collect data from user** checkbox.
    - For productLevel:
        - In the **Instructions** field, enter Product Level.
        - Clear the **Require Input** checkbox.
        - Select the **Collect data from user** checkbox.
    - For searchString:
        - In the **Instructions** field, enter Product Search String.
        - Clear the **Require Input** checkbox.
        - Select the **Collect data from user** checkbox.
    - For parentProductId:
        - In the **Instructions** field, enter Id of the parent product. Search will return records that have this product as one of its parents.
        - Clear the **Require Input** checkbox.
        - Select the **Collect data from user** checkbox.
11. Under Output, for products:
    
    - In the **Instructions** field, enter List of products matching the filters.
    - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
    - From the **Output Rendering** dropdown, select **Object**.
12. Click **Finish**.