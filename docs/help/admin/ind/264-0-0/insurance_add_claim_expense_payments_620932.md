---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 961cc33e8ca09cc5cbd26b91dc3ba2203d7a4c70c03ee35f4757457c2598c876
title: Add Claim Expense Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_claim_expense_payments_620932.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_claim_expense_payments_620932.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed2fc29954f615e95d5c306e0ad0d2dfe59a7504a1f9d3fe8e3dec5d1cbefbb7
description: A claims adjuster can add new expense payment details to an open claim coverage.
products:
  - Insurance
release: "264"
---
# Add Claim Expense Payments

A claims adjuster can add new expense payment details to an open claim coverage.

1. On a claim, click the **Financials** tab, and then click **New Expense Item**.
2. Enter expense item details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Coverage</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">The related open coverage.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Description</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;" id="insurance_add_claim_expense_payments_620932__uuid-f76f81c7-79dc-6e9b-681c-0887aa06baf7_para-idm3303287889357910"><a name="insurance_add_claim_expense_payments_620932__uuid-f76f81c7-79dc-6e9b-681c-0887aa06baf7_para-idm3303287889357910"><!-- --></a>A brief description of the expense item. </p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Payee</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">Select a <strong class="uicontrol">Payee</strong> or add a new payee and then select that payee.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Currency</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;" id="insurance_add_claim_expense_payments_620932__uuid-f76f81c7-79dc-6e9b-681c-0887aa06baf7_para-idm3304931834036864"><a name="insurance_add_claim_expense_payments_620932__uuid-f76f81c7-79dc-6e9b-681c-0887aa06baf7_para-idm3304931834036864"><!-- --></a>In orgs with multiple currencies enabled, the currency of the expense amount. </p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Expense Amount</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">The amount of the expense.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![New $500 expense for an open collision coverage](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_newexpenseitem_800.png)
    
    This **New Expense Item** form can be configured to show different fields.
    
    ![The Expense Category field in the New Expense Item UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/insurance_rn_expenselineitemform.png)
    
    To learn how this form is configured, see insurance\_customize\_the\_claim\_expense\_payment\_detail\_form.
3. Click **Add**.
    
    The expense item appears as a line item under the appropriate coverage.