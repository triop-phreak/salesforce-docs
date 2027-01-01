---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d43f599b470eec7ebdd7d397a9ad8f3c4f71ef61df09ef8c00f8bf02b1f99e9
title: Add Claim Expense Item Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_add_expense_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_add_expense_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a345995fcf33187ed203f6fd08a55f5440c5a6dafb517d46c1fab8e5d09428b
description: A claims adjuster can add new expense payment details to an open claim coverage.
products:
  - Insurance
release: "264"
---
# Add Claim Expense Item Payments

A claims adjuster can add new expense payment details to an open claim coverage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d375095e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d375095e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Claims**.
2. Select a claim from the list view.
3. Navigate to the Claim Financials tab.
4. Click the **Expenses** tab.
5. Select a coverage and click **Add Expense Item** .
6. Enter the expense item details:
    
     
    | field | Description |
    | --- | --- |
    | Coverage | The related open coverage. |
    | Description | A brief description of the expense item. |
    | Payee | The person who receives a payment. |
    | Currency ISO Code | In orgs with multiple currencies enabled, the currency of the expense amount. |
    | Expense Amount | The amount of the expense. |
7. Save your changes.
    
    The expense item appears as a line item under the appropriate coverage.