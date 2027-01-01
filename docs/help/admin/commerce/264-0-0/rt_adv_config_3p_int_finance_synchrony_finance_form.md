---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f44fc5cde9ad41de31ebd8a5cc185b6a53775727eabd4ed8ccae0b6ae53f008
title: Create a Finance Form Layout for Synchrony
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_finance_synchrony_finance_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony_finance_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf947316816a41ce65e3392818fd66de6d629ea24af5f17043848cf61dd961e3
description: To maintain Payment Card Industry (PCI) compliance with Synchrony, add a finance tender form to your Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Create a Finance Form Layout for Synchrony

To maintain Payment Card Industry (PCI) compliance with Synchrony, add a finance tender form to your Point of Sale CMS.

1. In Point of Sale, go to **Layouts** | **Layout Pages** and select **Add Blank Layout.**
2. On the layout, add the PS Tag `:ps_remaining_balance.`
3. Add rows to the layout, and create these fields for the financing details, customer information, and customer identity verification. Each field requires a new row.
    
    1. In the layout editor sidebar, select **Cell Content** | **Form Element** | **Text Input**.
    2. For each form field, enter the type of field, its JSON object, input type, and a placeholder text. Click  **Set**  before moving to the next field. Optionally, you can add a rule to validate the user’s input. For example, the expression `^\d+(.\d{2})$` checks whether the finance amount has two decimal places. If you enter 100.123 instead of 100.12, you can’t submit the form on the POS app.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16248e113">Form Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16248e116">Field Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16248e119">Field </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16248e122">Placeholder Text</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16248e125">Input Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16248e129">(Optional) Input Validation Rule</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Form Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e113 ">Amount</td>

                <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e116 ">Text Input</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e119 ">amount</td>

                <td data-label="Placeholder Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e122 ">Finance Amount</td>

                <td data-label="Input Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e125 ">Decimal</td>

                <td data-label="(Optional) Input Validation Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e129 ">
                  <p>^\d+(\.\d{2})$ </p>
                  <p style="margin-bottom:0;"><em>Requires two decimal places, for example 100.12</em></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Form Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e113 ">Payment Type Code</td>

                <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e116 ">Text Input</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e119 ">paymentTypeCode</td>

                <td data-label="Placeholder Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e122 ">Payment Type Code</td>

                <td data-label="Input Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e125 ">Default</td>

                <td data-label="(Optional) Input Validation Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e129 ">– </td>

              </tr>
              <tr class="">
                <td data-label="Form Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e113 ">First Name</td>

                <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e116 ">Text Input</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e119 ">firstName</td>

                <td data-label="Placeholder Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e122 ">First Name</td>

                <td data-label="Input Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e125 ">Default</td>

                <td data-label="(Optional) Input Validation Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e129 ">– </td>

              </tr>
              <tr class="">
                <td data-label="Form Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e113 ">Last Name</td>

                <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e116 ">Text Input</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e119 ">lastName</td>

                <td data-label="Placeholder Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e122 ">Last Name</td>

                <td data-label="Input Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e125 ">Default</td>

                <td data-label="(Optional) Input Validation Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e129 ">– </td>

              </tr>
              <tr class="">
                <td data-label="Form Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e113 ">Postal ZIP Code</td>

                <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e116 ">Text Input</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e119 ">postalCode</td>

                <td data-label="Placeholder Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e122 ">Postal Code</td>

                <td data-label="Input Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e125 ">Default</td>

                <td data-label="(Optional) Input Validation Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e129 ">
                  <p>^\d{5}$ </p>
                  <p style="margin-bottom:0;"><em>Requires exactly five digits</em></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Form Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e113 ">SSN</td>

                <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e116 ">Text Input</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e119 ">ssn</td>

                <td data-label="Placeholder Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e122 ">SSN Last 4 Digits</td>

                <td data-label="Input Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e125 ">Default</td>

                <td data-label="(Optional) Input Validation Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e129 ">
                  <p>^\d{4}$ </p>
                  <p style="margin-bottom:0;"><em>Requires exactly four digits</em></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Form Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e113 ">ID Validation Checkbox</td>

                <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e116 ">Checkbox</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e119 ">customerIDVerified</td>

                <td data-label="Placeholder Text" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e122 ">Cardholder’s Identity Verified</td>

                <td data-label="Input Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e125 ">– </td>

                <td data-label="(Optional) Input Validation Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d16248e129 ">– </td>

              </tr>
            </tbody>
          </table>
4. Add a button to submit the form.
    1. Add a new row
    2. In the layout editor sidebar, select **Cell Content > Form Element > Button**.
    3. For Button Action, select **Apply Finance Tender**. ![A screenshot shows the button action settings for a finance form.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_3p_int_finance_synchrony_finance_form_element.png)
5. Save your changes and publish the layout.![A screenshot shows the layout for a finance form with the option to apply.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_3p_int_finance_synchrony_finance_form_layout.png)

#### See Also

- [_Salesforce Help:_ Maintain PCI Compliance with Synchrony](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony_pci_compliance.htm&release=264.0.0&type=5 "Add a form to your Point of Sale app for customers that opt to use Synchrony as a payment method. After a store associate submits the form, the app retrieves a secure, PCI-compliant token that substitutes for a credit card number. The token enables the checkout to remain compliant without collecting the customer's full card information.")
- [_Salesforce Help:_ Set Up Processing of Synchrony Credit Card Purchases using Adyen](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony.htm&release=264.0.0&type=5 "The POS app, in combination with an Adyen terminal, supports the recognition of Synchrony cards and enables financing transactions. During checkout, when a customer chooses to pay with their Synchrony PLCC and the card is presented, the store associate can process the payment. If the order total meets a set threshold, the store associate can offer financing, which requires the customer to sign an electronic disclosure and financing contract. The threshold, electronic disclosure, and financing contract terms are customizable in the CMS.")
- [_Salesforce Help:_ Add a Finance Tender Layout to a Point of Sale App](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_tender_layout.htm&release=264.0.0&type=5 "Assign a finance tender layout to an app configuration in Point of Sale CMS.")