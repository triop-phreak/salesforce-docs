---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9409e025c91a4b0036cc671be7a658b96b9bd294b8d14d591c650e42188e892c
title: Set Up Pricing Based on Loan Amount
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_product_configurator_price_loan_amount_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_product_configurator_price_loan_amount_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e235f11999b766d701b5a8a06380b3159f9cdf7820d0fe683c66c8b5b9e855b6
description: Create a loan amount attribute definition and assign it to a personal loan product classification.
products:
  - Financial Services
release: "264"
---
# Set Up Pricing Based on Loan Amount

Create a loan amount attribute definition and assign it to a personal loan product classification.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d243218e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243218e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243218e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243218e69 ">To configure Product Configurator for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243218e69 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243218e69 ">To use Product Configurator for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243218e69 ">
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

1. Define and update the loan amount attribute definition.
    1. From the App Launcher, select **Product Catalog Management**, and then click **Attribute Definitions**.
    2. From the Attribute Definitions list view, click **New**.
    3. Create an attribute definition based on the chart.
        
         
        | Field | Field Value |
        | --- | --- |
        | Name | LoanAmount |
        | Label | Loan Amount |
        | API Name | LoanAmount |
        | Data Type | Currency |
        | Picklist | LoanAmount |
        | Description | Loan amount. |
        | Active | Select |
    4. Save your changes.
2. Assign loan amount attribute to the personal loan product classification.
    1. From the App Launcher, select **Product Catalog Management**, and then select **Product Classifications**.
    2. In the Product Classifications list view, click **Personal Loans**.
    3. On the Product Classification page, click the **Attributes** tab.
    4. In the Attributes section, click **Assign**.
    5. Select **Assign individual attributes** and click **Next**.
    6. Select **LoanAmount** and click **Assign**.