---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db19aa2490b5ca83a7ae8e094756b69a0611a3c4242235a4b705a159fa0e2a14
title: Create the Retrieve Account Measures Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_action_get_acct_meas.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_get_acct_meas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 236156290b57b3bf8fb495a1685a4e09b051c52f53aff7c5ca7fb18e1ab7f80a
description: Create a custom agent action so the KAM Agent can retrieve account performance measures, filtered by business year and products.
products:
  - Consumer Goods
release: "264"
---
# Create the Retrieve Account Measures Action

Create a custom agent action so the KAM Agent can retrieve account performance measures, filtered by business year and products.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61805e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61805e72 ">To create custom agent actions for TPM Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61805e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

The agent can then answer questions about account performance.

It can filter data based on business year and products.

1. From Setup, in the **Quick Find** box, enter Agentforce Assets, and then select **Agentforce Assets**.
2. Click **Actions**.
3. Click **New Agent Action**.
4. From the Reference Action Type dropdown, select **Flow**.
5. From the Reference Action dropdown, select **CGCloud: Get Account Measures**.
6. Enter `Retrieve Account Measures` for the **Agent Action Label** field and `Retrieve_Account_Measures` for the **Agent Action API Name** field.
7. Click **Next**.
8. Configure the action's instructions and variables:
    
    - In the **Agent Action Instructions** field, enter Finds and retrieves the request Account related measures for the given filters and products or product levels.
    - In the **Loading Text** field, enter Retrieving measures.
9. Under Input, configure the following:
    
    - For AccountId:
        - In the **Instructions** field, enter Record Id of the Account to retrieve data for. Must be a user selected account from the list of managed accounts.
        - Select the **Require Input** checkbox.
        - Clear the **Collect data from user** checkbox.
    - For BusinessYear:
        - In the **Instructions** field, enter The business year for which the measure details for accounts and products are requested.
        - Select the **Require Input** checkbox.
        - Clear the **Collect data from user** checkbox.
    - For IncludeMonthlyValues:
        - In the **Instructions** field, enter When true, monthly data is returned as part of the response.
        - Clear the **Require Input** and **Collect data from user** checkboxes.
    - For MeasureNames:
        - In the **Instructions** field, enter Requested Measures. The value for each of the measures of this parameter will be returned in the response. Only measures returned from the available measures list are supported.
        - Select the **Require Input** checkbox.
        - Clear the **Collect data from user** checkbox.
    - For ProductIds:
        - In the **Instructions** field, enter The collection of product IDs used to get the associated measures. In the absence of any input, measures for the Total product level are returned.
        - Select the **Require Input** checkbox.
        - Clear the **Collect data from user** checkbox.
10. Under Output, configure the following:
    
    - For AccountId:
        - In the **Instructions** field, enter Id of the account the measures have been retrieved.
        - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
        - From the **Output Rendering** dropdown, select **Text**.
    - For BusinessYear:
        - In the **Instructions** field, enter Business year the measures are for.
        - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
        - From the **Output Rendering** dropdown, select **Decimal**.
    - For IncludeMonthlyValues:
        - In the **Instructions** field, enter If monthly values were requested.
        - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
        - From the **Output Rendering** dropdown, select **Boolean**.
    - For MeasureNames:
        - In the **Instructions** field, enter Measures requested.
        - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
        - From the **Output Rendering** dropdown, select **Text**.
    - For ProductIds:
        - In the **Instructions** field, enter Products requested.
        - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
        - From the **Output Rendering** dropdown, select **Text**.
    - For ResultMeasures:
        - In the **Instructions** field, enter Retrieved measures for the filters. This response will contain up to 5000 data points. If this limit is exceeded a message will be set to inform. Measure data is returned on a tree like structure with root level being the Product for which the measures are for, next level is the measure name, and the third level is the time period for the measure value (total, month or year).
        - Clear the **Filter from Agent Action** checkbox.
        - Select the **Show in conversation** checkbox.
        - From the **Output Rendering** dropdown, select **Rich Text**.
11. Click **Finish**.