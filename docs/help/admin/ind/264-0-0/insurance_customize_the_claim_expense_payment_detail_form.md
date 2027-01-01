---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3c146de8a702bd3135dbe8c46168394d2f62311bdffe50f99a216811f157d71
title: Customize the Claim Expense Payment Detail Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_customize_the_claim_expense_payment_detail_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_customize_the_claim_expense_payment_detail_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efd570e26accd996a45140f6c51df4dc4ab1894c8c4b9c98778b06c1d9b55a1f
description: Each line of business can involve different processes and data entry requirements. Account for these differences by configuring payment detail processes at the coverage spec level. Corresponding payment detail forms can then guide claims adjusters through expected interactions logically and consistently.
products:
  - Insurance
release: "264"
---
# Customize the Claim Expense Payment Detail Form

Each line of business can involve different processes and data entry requirements. Account for these differences by configuring payment detail processes at the coverage spec level. Corresponding payment detail forms can then guide claims adjusters through expected interactions logically and consistently.

The **Claim Expense Item** form sends users through a logical flow of information, showing:

- **Description** and **Payee**, along with **Benefit Type** if it's part of the coverage spec. Don't include these fields in custom field sets.
- Custom fields configured in custom field sets.
- **Expense Amount**.

If a coverage spec has attributes that use the **Benefit Type** field, the form displays a **Benefit Type** picklist.

Customizing the form involves:

- Configuring a custom field set on the **Claim Coverage Payment Detail** object.
- Using the **Insurance Configuration Setup** custom setting to associate the custom field set with a coverage spec.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important

Don't edit the default Claim Coverage Payment Detail field set.

1. Review your coverage specs and decide which ones require custom fields on the expense payment detail form.
    
    Note the coverage codes. You enter these codes when you link custom field sets to the coverage specs.
2. From Setup, in Object Manager, find and select **Claim Coverage Payment Detail**.
3. Click **Field Sets**, then click **New**.
4. Enter a label and description.
5. Drag fields to the field set list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note **Description**, **Payee**, **Benefit Type** and **Expense Amount** fields are added by default to the form at runtime.
6. Click **Save**.
7. In the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
8. Select **Insurance Configuration Setup**. Click **Manage**, then click **New**.
9. Enter setting details and save changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Name</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">Enter <kbd>ClaimCoverageExpense:</kbd> followed by a coverage spec code. For example, for a Rental Car coverage, enter <kbd>ClaimCoverageExpense:autoRental</kbd> .</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Setup Value</strong>
                  </p>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p style="margin-bottom:0;">Enter the name of the custom field set to associate with the coverage spec.</p>
                </td>

              </tr>
            </tbody>
          </table>

After you've completed configuration tasks, the expense payment detail form shows the custom fields associated with the selected coverage. ![Expense Payment Detail Form](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/insurance_rn_expenselineitemform.png)