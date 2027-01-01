---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0786c879e19389a2a7515cb98c6a849bda5188ecfcff212343611c29a5d8ec9
title: Run Salesforce Contracts Invocable Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_run_salesforce_contracts_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_run_salesforce_contracts_invocable_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e450fb3fde18c4ce1da0749c69c4fa33a91da77c5eec9bfc1364f8a8f4f82cb
description: Leverage invocable actions to enhance the functionality of your applications. These actions can trigger various functions within Salesforce Contracts to manage the contract lifecycle efficiently.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Run Salesforce Contracts Invocable Actions

Leverage invocable actions to enhance the functionality of your applications. These actions can trigger various functions within Salesforce Contracts to manage the contract lifecycle efficiently.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28934e55">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28934e57">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d28934e55 ">To create a flow:</td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d28934e57 ">Manage Flow</td>
          </tr>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d28934e55 ">To invoke Salesforce Contracts invocable actions:</td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d28934e57 ">
              <p>CLM Admin User</p>
              <p>OR</p>
              <p style="margin-bottom:0;">CLM Runtime User</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter flows and then select **Flows**.
2. Click **New Flow**.
3. Select **Start From Scratch**, and then click **Next**.
4. Select **Screen Flow**, and then click **Create**.
5. Hover over ![Hover icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_invocableaction_1.png), and then click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_invocableaction_2.png).
6. In Add Element, select **Action**.
7. In the Search Actions box, search for and then select **Salesforce Contracts**.
8. Select an invocable action.
    
    ![Example of an invocable action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/invocable_actions/sf_contracts_invocable_actions.jpg)
9. Enter a label for the action that you selected.
    
    The API name is automatically populated from the label that you enter.
10. If needed, enter a description.
11. Enter the required input parameters for the selected action.
12. Save your changes.
13. Enter a flow label.
    
    The API name is automatically populated from the label that you enter.
14. If needed, enter a description.
15. Save your changes.
16. Run the invocable action.