---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f6a43605e8d06c955f12217714241737801a1f0bc0f214dc9f1a7c9f0304d5e
title: Turn On Price Impacting for Loan Amount Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_product_configurator_price_loan_amount_price_impacting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_product_configurator_price_loan_amount_price_impacting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff427771dd2d557a9c9ab3a5740aa04c3fd62eb7716574cdd235e143fe89041d
description: Set loan amount attribute definition to dictate the price of a product.
products:
  - Financial Services
release: "264"
---
# Turn On Price Impacting for Loan Amount Attribute

Set loan amount attribute definition to dictate the price of a product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85417e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85417e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85417e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85417e69 ">To configure Product Configurator for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85417e69 ">
              <p>Omnistudio Admin</p>
              <p>AND</p>
              <p>Product Catalog Management
                Designer</p>
              <p>AND</p>
              <p>Rule Engine Designer permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce
                Pricing Design Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85417e69 ">To use Product Configurator for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85417e69 ">
              <p>Omnistudio User</p>
              <p>AND</p>
              <p>Product Catalog Management
                Viewer</p>
              <p>AND</p>
              <p>Rule Engine Runtime</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Run
                Time</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, select **Product Catalog Management**, then click **Product Classification**.
2. Click the product you created in Create Personal Loans Product Classification for Digital Lending.
    
    For example, Personal Loan.
3. Click the **Attributes** tab.
4. Edit Loan Amount.
5. Select **Is Price Impacting**.
6. Save your changes.