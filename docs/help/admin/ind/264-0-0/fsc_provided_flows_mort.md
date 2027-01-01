---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43d89839eb98fa05b03a5ff94e8c90d749afcf229c854c1c1a6b498607010a3f
title: Provided Mortgage Standard Flow Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_provided_flows_mort.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_provided_flows_mort.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c64c08f0eb1ef975b3d4ff20b3ab7958ebfc8a223eafe56cd286c4c264f8b897
description: The mortgage standard flow templates are based on the U.S. Uniform Residential Loan Application released in February 2019. The flows walk loan officers and borrowers through the application process for a residential loan application record in three flows. Other flows provide a loan summary view and allow borrowers to launch a mortgage flow for generic help (create a case).
products:
  - Financial Services
release: "264"
---
# Provided Mortgage Standard Flow Templates

The mortgage standard flow templates are based on the U.S. Uniform Residential Loan Application released in February 2019. The flows walk loan officers and borrowers through the application process for a residential loan application record in three flows. Other flows provide a loan summary view and allow borrowers to launch a mortgage flow for generic help (create a case).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

To run a mortgage flow, you must already have a residential loan application record.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:24.509803921568626%">
        <col style="width:75.49019607843137%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79999e70">Flow</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79999e73">Purpose</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d79999e70 ">
            <p>Assets and Liabilities</p>
            <p style="margin-bottom:0;">Assets and Liabilities Subflow</p>
          </td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d79999e73 ">Collects borrower financial details like account assets, real estate assets, other
            assets, liabilities, and monthly expenses.</td>

        </tr>
        <tr class="">
          <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d79999e70 ">
            <p>Borrower Information</p>
            <p style="margin-bottom:0;">Borrower Information Subflow</p>
          </td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d79999e73 ">Collects personal borrower details like name, address, military service, employment
            history, other income, application property details, declarations, and demographics.</td>

        </tr>
        <tr class="">
          <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d79999e70 ">Lender Loan Information</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d79999e73 ">Collects general application details like property, title, loan, borrower qualification
            details, and homeowner education or housing counseling attendance.</td>

        </tr>
        <tr class="">
          <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d79999e70 ">Mortgage Flow Launcher</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d79999e73 ">Collects borrower details of a request for help with loans or loan applications.
            Supports borrower document uploads.</td>

        </tr>
        <tr class="">
          <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d79999e70 ">Summary View</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d79999e73 ">Displays summary sections for selected mortgage objects based on the Unified
            Residential Loan Application (URLA).</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note To run the Assets and Liabilities flow, the residential loan application must have at least one associated loan applicant record.