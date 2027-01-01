---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7174c059e0f2d1413de104d8301abd848185fe15a45928a3a1200f934d57bbe
title: Commercial Quote OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_commercial_quote_omniscript_526722.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_commercial_quote_omniscript_526722.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b836f79ffec50cb30c8520b0c5abab0bc54a5e2de60adb2d5b74f596e7062da0
description: Commercial quoting is powered by the Commercial Quote OmniScript. It uses Rating Procedures, Integration Procedures, Omnistudio Data Mappers, LWCs, and FlexCards to create the guided flow.
products:
  - Insurance
release: "264"
---
# Commercial Quote OmniScript

Commercial quoting is powered by the Commercial Quote OmniScript. It uses Rating Procedures, Integration Procedures, Omnistudio Data Mappers, LWCs, and FlexCards to create the guided flow.

You can find the Commercial Quoting OmniScript in OmniStudio OmniScripts under:

- Type/Subtype: InsCommercial/QuoteCreation
- OmniScript Name: Commercial Quote Creation

Here's a deeper look into its components:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77573e57">
            <p style="margin-bottom:0;">Component Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77573e63">
            <p style="margin-bottom:0;">Component Type</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77573e69">
            <p style="margin-bottom:0;">What It Does</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77573e75">
            <p style="margin-bottom:0;">What It Calls</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e57 ">
            <p style="margin-bottom:0;">getAccOppInformation</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e63 ">
            <p style="margin-bottom:0;">Data Mapper Extract Action</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e69 ">
            <p style="margin-bottom:0;">It extracts details of the opportunity, the associated account, producer, and record ID.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e75 ">
            <p style="margin-bottom:0;">Ins_ReadAccountAndOpportunityDetails_CommercialQuoteOS</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e57 ">
            <p style="margin-bottom:0;">quoteDetailsSection</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e63 ">
            <p style="margin-bottom:0;">Step</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e69 ">
            <p style="margin-bottom:0;">Displays the screen for the user to enter quote information.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e75 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e57 ">
            <p style="margin-bottom:0;">getRatedProductsDetails</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e63 ">
            <p style="margin-bottom:0;">Remote Action</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e69 ">
            <p style="margin-bottom:0;">Calls the getRatedProducts method to get an array of one or more products.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e75 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&amp;release=264.0.0&amp;type=5" title="Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.">InsProductService:getRatedProducts</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e57 ">
            <p style="margin-bottom:0;">setEditBlockWithPrefilledValues</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e63 ">
            <p style="margin-bottom:0;">Set Values</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e69 ">
            <p style="margin-bottom:0;">Prefills values for the products returned in the previous step.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e75 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e57 ">
            <p style="margin-bottom:0;">selectProduct</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e63 ">
            <p style="margin-bottom:0;">Step</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e69 ">
            <p style="margin-bottom:0;">Displays the screen for the user to select a product for the quote.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e75 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e57 ">
            <p style="margin-bottom:0;">actionBlock</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e63 ">
            <p style="margin-bottom:0;">Action Block</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e69 ">
            <p style="margin-bottom:0;">Uses an integration procedure to create the quote. </p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e75 ">
            <p style="margin-bottom:0;">Commercial Quote Creation</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e57 ">
            <p style="margin-bottom:0;">confirmQuote</p>
          </td>

          <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e63 ">
            <p style="margin-bottom:0;">Step</p>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e69 ">
            <p style="margin-bottom:0;">Displays the confirmation screen with the details of the newly created quote.</p>
          </td>

          <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d77573e75 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
      </tbody>
    </table>