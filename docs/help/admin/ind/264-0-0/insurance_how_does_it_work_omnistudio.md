---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4206130215791eeb3db9e8c76a33f65d65c3428f3c2bffdf5ba5ca51e02e19db
title: How Does Quote Creation from the Broker Experience Site Work?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_how_does_it_work_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_how_does_it_work_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e18c85cbb3b220bfaafcc763f4371fc560a409c882e47b709a2745053f4356a6
description: "Quote creation is powered by our Create Quote OmniScript. You can find the Create Quote OmniScript in the OmniScript Designer listed under:"
products:
  - Insurance
release: "264"
---
# How Does Quote Creation from the Broker Experience Site Work?

Quote creation is powered by our Create Quote OmniScript. You can find the Create Quote OmniScript in the OmniScript Designer listed under:

- Type/SubType - insBroker/CreateQuote
- OmniScript Name - Create Quote

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71980e51">
            <p style="margin-bottom:0;">Component Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71980e57">
            <p style="margin-bottom:0;">Component Type</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71980e63">
            <p style="margin-bottom:0;">What It Does</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71980e69">
            <p style="margin-bottom:0;">What It Calls</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e51 ">
            <p style="margin-bottom:0;">LWCMatchorCreateAccount1</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e57 ">
            <p style="margin-bottom:0;">OmniScript</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e63 ">
            <p style="margin-bottom:0;">Creates a new account or finds an existing account to be used to create the new quote. </p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e69 ">
            <p style="margin-bottom:0;">LWCMatchorCreateAccount</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e51 ">
            <p style="margin-bottom:0;">quoteDetailsSection</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e57 ">
            <p style="margin-bottom:0;">Step</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e63 ">
            <p style="margin-bottom:0;">Gathers information from the user about effective date, term, and address.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e69 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e51 ">
            <p style="margin-bottom:0;">createAccountOppty</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e57 ">
            <p style="margin-bottom:0;">Omnistudio Data Mapper Post Action</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e63 ">
            <p style="margin-bottom:0;">Creates an opportunity for the account.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e69 ">
            <p style="margin-bottom:0;">ins_createAccountOppty_CreateQuote</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e51 ">
            <p style="margin-bottom:0;">getAccOppInformation</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e57 ">
            <p style="margin-bottom:0;">Data Mapper Extract Action</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e63 ">
            <p style="margin-bottom:0;">Extracts the account and opportunity details to create the quote.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e69 ">
            <p style="margin-bottom:0;">Ins_ReadAccountAndOpportunityDetails_QuoteCreationOS</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e51 ">
            <p style="margin-bottom:0;">getRatedProductsDetails</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e57 ">
            <p style="margin-bottom:0;">Remote Action</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e63 ">
            <p style="margin-bottom:0;">Calls the getRatedProducts method to retrieve a list of available products</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e69 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e51 ">
            <p style="margin-bottom:0;">setEditBlockWithPrefilledValues</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e57 ">
            <p style="margin-bottom:0;">Set Values</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e63 ">
            <p style="margin-bottom:0;">Sets the values of the available products that were retrieved by getRatedProducts method</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e69 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e51 ">
            <p style="margin-bottom:0;">selectProduct</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e57 ">
            <p style="margin-bottom:0;">Step</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e63 ">
            <p style="margin-bottom:0;">Displays the available products for the quote</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e69 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e51 ">
            <p style="margin-bottom:0;">createQuote</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e57 ">
            <p style="margin-bottom:0;">Integration Procedure Action</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e63 ">
            <p style="margin-bottom:0;">Creates a quote record and updates the product details in the quote</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e69 ">
            <p style="margin-bottom:0;">QuoteCreation</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e51 ">
            <p style="margin-bottom:0;">confirmQuote</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e57 ">
            <p style="margin-bottom:0;">Step</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e63 ">
            <p style="margin-bottom:0;">Displays a confirmation when the quote is created.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d71980e69 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
      </tbody>
    </table>