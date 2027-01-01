---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ce95c3827f63949a8526fa3cfad5ab7ae286fac078f5c37c652a6e612f6ccd4
title: Configure Product Attributes for Vehicle and Asset Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_setup_create_product_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_product_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac21cd5d8b0f3f84e2e5cec41adb343d30c412aa634e0ff4615dfc00398ccc86
description: Create attributes for your financial products to specify the maximum and minimum amount for a loan or lease, the validity of the offer, and the duration of a loan or lease. When customers and agents apply for a loan or lease, these attributes are displayed as options for selection and are also used to calculate the offers. Additionally, create a product attribute to specify the Omniscript name that’s used by the application to launch a guided flow during the application intake process for agents and customers.
products:
  - Automotive
release: "264"
---
# Configure Product Attributes for Vehicle and Asset Lending

Create attributes for your financial products to specify the maximum and minimum amount for a loan or lease, the validity of the offer, and the duration of a loan or lease. When customers and agents apply for a loan or lease, these attributes are displayed as options for selection and are also used to calculate the offers. Additionally, create a product attribute to specify the Omniscript name that’s used by the application to launch a guided flow during the application intake process for agents and customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39478e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e63 ">To create attribute definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e63 ">Product Catalog Management Designer permission set</td>

          </tr>
        </tbody>
      </table>

Here are the attribute definitions and their corresponding fields and values.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note The Name and API Name fields for each attribute are used in the Omniscript-based guided intake flow for an application. You must specify the Name and API Name field values as mentioned in the table and you can't provide custom values for these fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39478e105">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39478e108">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39478e111">Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d39478e105 ">Loan Term</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Name</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">LoanTerm</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Label</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">Loan Term</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">API Name</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">LoanTerm</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Data Type</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">Picklist</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Picklist</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">LoanTermPicklist</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d39478e105 ">Maximum Loan Amount</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Name</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">MaxLoanAmount</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Label</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">Maximum Loan Amount</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">API Name</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">MaxLoanAmount</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Data Type</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">Currency</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Default Value</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">10,00,000</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d39478e105 ">Minimum Loan Amount</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Name</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">MinLoanAmount</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Label</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">Minimum Loan Amount</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">API Name</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">MinLoanAmount</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Data Type</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">Currency</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Default Value</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">5,000</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d39478e105 ">Loan Offer Validity</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Name</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">OfferValidPeriod</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Label</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">Loan Offer Validity</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">API Name</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">OfferValidPeriod</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Data Type</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">Number</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d39478e105 ">Omniscript Name</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Name</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">OmniScriptName</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Label</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">Omniscript Name</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">API Name</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">OmniScriptName</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e108 ">Data Type</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d39478e111 ">Text</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher select **Product Catalog Management**, and then click **Attribute Definitions**.
2. From the Attribute Definitions list view, click **New**.
3. Enter the field values as specified in the table.
4. Mark the attribute as active.
5. Save your changes.
6. Repeat the steps for all the definitions specified in the table.

If you create attributes other than LoanTerm, MinLoanAmount, MaxLoanAmount, OmniScriptName, and OfferValidPeriod, then update the AutomotiveLending\_SelfIntakeApplication\_MultiLanguage Omniscript with the customized attributes.