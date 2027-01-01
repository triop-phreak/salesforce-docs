---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33359fb4c10554e0a7b9d0a84d200e0a192d11420ca54b2b8b36c84a41913208
title: Set Up the Loan Calculator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_loan_calculator_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_loan_calculator_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5a43f8526dee714ce90ae9bc69a18107e5db6350a0ef2d0aa92585a3fbd1856
description: Add the DigitalLendingLoanCalculator Flexcard to any phase of the loan application journey so that agents and applicants can calculate the loan details.
products:
  - Financial Services
release: "264"
---
# Set Up the Loan Calculator

Add the DigitalLendingLoanCalculator Flexcard to any phase of the loan application journey so that agents and applicants can calculate the loan details.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88527e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88527e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88527e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88527e69 ">To configure Loan Calculator for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88527e69 ">
              <p>Omnistudio Admin</p>
              <p>AND </p>
              <p style="margin-bottom:0;">Product Catalog Management Designer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88527e69 ">To use Loan Calculator for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88527e69 ">
              <p>Omnistudio User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Product Catalog Management Viewer</p>
            </td>

          </tr>
        </tbody>
      </table>

1. To show the loan calculator to underwriters, add the Digital Lending Loan Calculator to a record page.
    1. In Set Up, select **Object Manager**, and then select an object.
    2. Select **Lightning Record Pages**.
    3. Select a page.
    4. Click **Edit**.
    5. Add the Flexcard component to the page.
    6. Select the DigitalLendingLoanCalculator Flexcard.
    7. Save and activate the page.
2. To show the loan calculator to applicants, add the Digital Lending Loan Calculator to the Experience Cloud site.
    1. In Set Up, in the Quick Find box, enter All Sites, and then select **All Sites**.
    2. Click **Builder** for the site that you created.
    3. Click the Components icon.
    4. In the Search box, enter Flexcard.
    5. Add the Flexcard component to the page.
    6. Select the **DigitalLendingLoanCalculator** Flexcard.
    7. Save and activate the page.