---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61e414f1282757856b4df2f98cbb2f9c87626ce28ed0f669d697c124ead73062
title: Add Claim Loss Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_claim_loss_payments_620796.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_claim_loss_payments_620796.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d64a43f5979f02b4d45082a866675ac89acb81845262e83f9c172433a1c4197
description: Claims adjusters enter payment details when they intend to issue a payment for an item or injury involved in a claim.
products:
  - Insurance
release: "264"
---
# Add Claim Loss Payments

Claims adjusters enter payment details when they intend to issue a payment for an item or injury involved in a claim.

1. On a claim, click the **Financials** tab, and then click **New Loss Item**.
2. Enter loss item details.
    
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
                  <p style="margin-bottom:0;">A brief description of the loss item.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Payee</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">The person who receives a payment.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Benefit Type</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>If benefit types are available for this claim coverage, the benefit type that applies.</p>
                  <p style="margin-bottom:0;" id="insurance_add_claim_loss_payments_620796__uuid-6916db8e-9130-13ea-44bb-6a1532c260f0_para-idm3304931058107129"><a name="insurance_add_claim_loss_payments_620796__uuid-6916db8e-9130-13ea-44bb-6a1532c260f0_para-idm3304931058107129"><!-- --></a>If there aren't benefit types available for this claim coverage, the <strong class="uicontrol">Benefit Type</strong> field doesn't appear on the UI.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Currency</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">In orgs with multiple currencies enabled, the currency of the payment detail record. This currency applies to both the claim amount and the adjusted amount. </p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Claim Amount</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>The claim amount for this loss.</p>
                  <p id="insurance_add_claim_loss_payments_620796__uuid-6916db8e-9130-13ea-44bb-6a1532c260f0_para-idm3306574744142838"><a name="insurance_add_claim_loss_payments_620796__uuid-6916db8e-9130-13ea-44bb-6a1532c260f0_para-idm3306574744142838"><!-- --></a>When you press Tab to advance from Claim Amount to the next field, Vlocity calculates the <strong class="uicontrol">Adjusted Amount</strong>, taking into account any deductibles or limits that apply to this loss. </p>
                  <p style="margin-bottom:0;" id="insurance_add_claim_loss_payments_620796__uuid-6916db8e-9130-13ea-44bb-6a1532c260f0_para-idm3308218430178547"><a name="insurance_add_claim_loss_payments_620796__uuid-6916db8e-9130-13ea-44bb-6a1532c260f0_para-idm3308218430178547"><!-- --></a>The <strong class="uicontrol">Adjustment Reason</strong> field (read-only) describes why the adjustment occurred to the claim amount.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;" id="insurance_add_claim_loss_payments_620796__uuid-6916db8e-9130-13ea-44bb-6a1532c260f0_para-idm3303290304082638"><a name="insurance_add_claim_loss_payments_620796__uuid-6916db8e-9130-13ea-44bb-6a1532c260f0_para-idm3303290304082638"><!-- --></a>
                    <strong class="uicontrol">Adjusted Amount</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">The amount to pay when a payment is issued for the payment detail. Typically the adjusted amount is the claim amount minus any adjustments.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![New Loss Item with Claim Amount](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_newlossitem_claimamount_800.png)
    
    This **New Loss Item** form can be configured to show different fields. If the administrator configures the form without the **Claim Amount** field, the form shows a **Calculate** button.
    
    ![New Loss Item with Calculate button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_newlossitem_calcbttn_800.png)
    
    To learn how this form is configured, see [Customize the Claim Loss Payment Detail Form](https://help.salesforce.com/s/articleView?id=ind.insurance_customize_the_payment_detail_form_618950.htm&release=264.0.0&type=5 "Each line of business can involve different processes and data entry requirements. Account for these differences by configuring payment detail processes at the coverage spec level. Corresponding payment detail forms can then guide claims adjusters through expected interactions logically and consistently.").
    
    To learn about the logic used to calculate the adjusted amount when the Claim Amount field is removed from the form, see [InsClaimItemService:calculateCoverages](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__calculatecoverages.htm&release=264.0.0&type=5 "Use this service to calculate the coverage amount and adjusted amount for a claim line item. These amounts are used as payment amount when the claims adjuster pays the claim line item.").
3. Click **Add**.
    
    The loss item appears as a line item under the appropriate coverage.