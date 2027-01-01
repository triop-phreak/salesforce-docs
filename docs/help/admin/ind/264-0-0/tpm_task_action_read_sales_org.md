---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 173eef5024a76aced77bcc34264ca5fda506fce77bf1088c70fc15e2a34e4acc
title: Create the Read User Sales Organization Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_action_read_sales_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_read_sales_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8015f5213b1836f36d7780ee1842c1e3c439463d8be3103436321e229208aaef
description: Create a custom action that helps the agent identify the user's sales organization. This information gives the TPM agent context to get the right data.
products:
  - Consumer Goods
release: "264"
---
# Create the Read User Sales Organization Action

Create a custom action that helps the agent identify the user's sales organization. This information gives the TPM agent context to get the right data.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60303e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60303e72 ">To create custom agent actions for TPM Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60303e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the **Quick Find** box, enter Agentforce Assets, and then select **Agentforce Assets**.
2. Click **Actions**.
3. Click **New Agent Action**.
4. From the Reference Action Type dropdown, select **Flow**.
5. From the Reference Action dropdown, select **CGCloud: Get User Sales Organization**.
6. Enter `Read User Sales Organization` for the **Agent Action Label** field and `Read_User_Sales_Organization` for the **Agent Action API Name** field.
7. Click **Next**.
8. Configure the action's instructions and variables:
    
    - In the **Agent Action Instructions** field, enter Returns the user running sales organization.
    - In the **Loading Text** field, enter Reading Sales Organization.
9. Under Input, for Unused, clear the **Require Input** and **Collect data from user** checkboxes.
10. Under Output, for Salesorg:
    
    - In the **Instructions** field, enter Running User Sales organization value.
    - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
    - From the **Output Rendering** dropdown, select **Text**.
11. Click **Finish**.