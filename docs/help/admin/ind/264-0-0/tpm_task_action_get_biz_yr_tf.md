---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30109194e875cb5574c8d3af37d8c9d55ff79ebab788e6a3c79c08ca6a75b58b
title: Create the Get Business Year Timeframe Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_action_get_biz_yr_tf.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_get_biz_yr_tf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a398558fe314aa8db397bb5b2b5ecbefda74cfb23da2ed0a9dc2459e44cca2c7
description: Create a custom action that returns the start and end dates for a business year. This action helps the agent filter data within the right timeframe.
products:
  - Consumer Goods
release: "264"
---
# Create the Get Business Year Timeframe Action

Create a custom action that returns the start and end dates for a business year. This action helps the agent filter data within the right timeframe.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47362e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47362e72 ">To create custom agent actions for TPM Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47362e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the **Quick Find** box, enter Agentforce Assets, and then select **Agentforce Assets**.
2. Click **Actions**.
3. Click **New Agent Action**.
4. From the Reference Action Type dropdown, select **Apex**.
5. From the **Reference Action Category** dropdown, select **Invocable Method**.
6. From the Reference Action dropdown, select **Get Business Year Timeframe**.
7. Enter `Get Business Year Timeframe` for the **Agent Action Label** field and `Get_Business_Year_Timeframe` for the **Agent Action API Name** field.
8. Click **Next**.
9. Configure the action's instructions and variables:
    
    - In the **Agent Action Instructions** field, enter Returns the timeframe for a given Business Year.
    - In the **Loading Text** field, enter Reading Business Year.
10. Under Input, for businessYear:
    
    - In the **Instructions** field, enter Business Year.
    - Select the **Require Input** and **Collect data from user** checkboxes.
11. Under Output, configure the following:
    
    - For dateFrom:
        - In the **Instructions** field, enter Start Date of the business year.
        - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
        - From the **Output Rendering** dropdown, select **Date**.
    - For dateThru:
        - In the **Instructions** field, enter End Date of the business year.
        - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
        - From the **Output Rendering** dropdown, select **Date**.
12. Click **Finish**.