---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42eb5297382bd2668b5787e95647605dcae260afa13c3bfd891b68da05a1b8e3
title: Customize the Claim Loss Payment Detail Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_customize_the_payment_detail_form_618950.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_customize_the_payment_detail_form_618950.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 382d225ba45bca1c35d1672f1455d8f1eb4cb5556f661d4aef6a174e9b191d83
description: Each line of business can involve different processes and data entry requirements. Account for these differences by configuring payment detail processes at the coverage spec level. Corresponding payment detail forms can then guide claims adjusters through expected interactions logically and consistently.
products:
  - Insurance
release: "264"
---
# Customize the Claim Loss Payment Detail Form

Each line of business can involve different processes and data entry requirements. Account for these differences by configuring payment detail processes at the coverage spec level. Corresponding payment detail forms can then guide claims adjusters through expected interactions logically and consistently.

The payment detail form shows fields in this order:

- **Description** and **Payee**, along with **Benefit Type** if it’s part of the coverage spec. Don't include these fields in custom field sets.
- Custom fields configured in custom field sets.
- **Claim Amount** or a **Calculate** button, as appropriate, and **Adjusted Amount**. Don't include **Adjusted Amount** in custom field sets.

Here's an example of payment details for Rental Car coverage. The Rental Car coverage spec is associated with a custom field set that has **Limit Unit Count** and **Limit Unit of Measure** fields, but not **Claim Amount**.

![Payment details with standard and custom fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_newlossitem_customfields.png)

This is an example of payment details for Bodily Injury & Property Damage coverage. The Bodily Injury & Property Damage coverage spec isn't associated with a custom field set.

![Payment details with standard fields only](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_newlossitem_standardfields.png)

Tip: You can configure the Add Payee button in the Payee field.

![Claims Add Payee](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_add_payee.jpeg)

In Lightning App Builder, open the Claims Record page. On the Financials tab, select the Vlocity Claim Items component. For Add Payee OmniScript, enter the OmniScript that adds a payee.

![Claims Add Payee Omniscript](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_add_payee_omniscript.jpeg)

If a coverage spec has attributes that use the **Benefit Type** field, the form displays a **Benefit Type** picklist.

Customizing the form involves:

- Configuring a custom field set on the **Claim Coverage Payment Detail** object.
- Using the **Insurance Configuration Setup** custom setting to associate the custom field set with a coverage spec.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important

Don't edit the default Claim Coverage Payment Detail field set.

1. Review your coverage specs and decide which ones require custom fields on the payment detail form.
    
    Note the coverage codes. You enter these codes when you link custom field sets to the coverage specs.
2. From Setup, in Object Manager, find and select **Claim Coverage Payment Detail**.
3. Click **Field Sets**, then click **New**.
4. Enter a label and description.
5. Drag fields to the field set list.
    
    Don't add **Description**, **Payee**, **Benefit Type** or **Adjusted Amount** to the field set.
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
                  <p style="margin-bottom:0;">Enter <kbd>ClaimCoverage:</kbd> followed by a coverage spec code. For example, for a Rental Car coverage, enter <kbd>ClaimCoverage:autoRental</kbd> .</p>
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

After you complete configuration tasks, the payment detail form shows the custom fields associated with the selected coverage.

![New Loss Item for rental car coverage with custom fields Limit Unit Count and Limit Unit of Measure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_newlossitem_fieldsetcalcbttn_800.png)