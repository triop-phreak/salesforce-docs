---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d27ad5386c2df1e86f9f737638e5d6385235534cacdce22140a2b237d52c5cc
title: Configure the Quote Page and a Quote Workflow for Census Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_the_quote_page_and_a_quote_workflow_for_census_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_quote_page_and_a_quote_workflow_for_census_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a7e2ba2ab8c2cbfae5530b4020fedeaa78abd4f430f73df22f18c0828f189da
description: Give users a straightforward way to incorporate census data directly into a quote or configure a quote workflow by incorporating the Quote Census Lightning web component into an OmniScript.
products:
  - Insurance
release: "264"
---
# Configure the Quote Page and a Quote Workflow for Census Management

Give users a straightforward way to incorporate census data directly into a quote or configure a quote workflow by incorporating the Quote Census Lightning web component into an OmniScript.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important

These configurations apply to the Group Census and Group Census Member objects in the Salesforce data model.

## Add the Quote Census LWC to the Quote Page

In Lightning App Builder, add a custom tab, and then drop the **Insurance Census** component into it.

![Insurance Census component on the Quote page in Lightning App Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_quotepage_censuscomponent_800.png)

## Configure a Quote Workflow in an OmniScript

Create an OmniScript that walks users through uploading census data for Group Benefits quotes and that creates the related objects in the Salesforce data model.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d233939e73">
              <p style="margin-bottom:0;">Typical Steps in a Quote Workflow OmniScript</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">1</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Data Mapper Extract action retrieves details about the user running the OmniScript.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">2</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Data Mapper Extract action retrieves record type metadata for Account, Contact, and Group Census objects.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">3</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osquoteflowsfdatamodel_st3_300.png" alt="groupProfile OmniScript step">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Form prompts the user for information about the Account (group) and Contact. In this example, the form requires unique data for Account Name, Contact Name, and Email.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">4</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osquoteflowsfdatamodel_st4_300.png" alt="groupQualification OmniScript step">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Form prompts the user for qualifying information about the group.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">5</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Data Mapper Post Action uses data collected in previous steps to create Account, Contact, Opportunity, and Group Census objects.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">6</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osquoteflowsfdatamodel_st6_300.png" alt="setIds OmniScript step">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Set Values step sets censusId and accountId to a variable based on the response in the previous step.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">7</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osquoteflowsfdatamodel_st7_300.png" alt="census OmniScript step">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Step with the insOsGroupCensus Lightning web component prompts users to upload
                censusMembers data using a CSV file. See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_quote_page_and_a_quote_workflow_for_census_management.htm&amp;release=264.0.0&amp;type=5">Input Parameters</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">8</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Data Mapper Extract action retrieves ratingfactId from ratingfactcode.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">9</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osquoteflowsfdatamodel_st9_300.png" alt="setMembersRatingMap OmniScript step">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Remote Action calls the <code>InsCensusServiceStd.setMemberRatingfacts()</code> service to set AttributeSelectedValues for each of the censusMembers.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">10</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Data Mapper Extract Action retrieves the Rating Type, age-based or composite-based.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">11</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osquoteflowsfdatamodel_st11_300.png" alt="selectPlanTypes OmniScript step">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Form prompts the user for categories of plans to select, such as Medical, Dental, and Vision. The form accepts one or more selections.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">12</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osquoteflowsfdatamodel_st12_300.png" alt="GetUserInputs OmniScript step">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Integration Procedure Action retrieves <code>userInputs</code> to use for rating the selected products in the next steps. The <code>userInputs</code> is retrieved from AttributeSelectedValues for each of the censusMembers.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">13</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osquoteflowsfdatamodel_st13_300.png" alt="setMedicalPlans, medicalPage, and other OmniScript steps for selecting plans">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Set Values and Steps prompt users to select plans.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">14</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osquoteflowsfdatamodel_st14_300.png" alt="Cart OmniScript step">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Form shows the names and prices of the products the user added to the cart.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">15</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper Transform Action transforms data into inputs for the next step.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">16</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osquoteflowsfdatamodel_st16_300.png" alt="createQuote OmniScript step">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Remote Action calls the <code>InsQuoteService.createUpdateQuote()</code> service to create Quote and QuoteLineItem objects.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">17</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osquoteflowsfdatamodel_st17_300.png" alt="Exit Step OmniScript step">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Step confirms the process is done.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in a Quote Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">18</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osquoteflowsfdatamodel_seeddatajson_300.png" alt="Seed Data JSON key/value pairs">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e73 ">
              <p style="margin-bottom:0;">Seed Data JSON property values on the Setup tab pre-fill OmniScript fields with data.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input Parameters

In your enrollment workflow OmniScript, specify input parameters for the insOsGroupCensus Lightning web component properties.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d233939e562">
              <p style="margin-bottom:0;">Input Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d233939e568">
              <p style="margin-bottom:0;">Required</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d233939e574">
              <p style="margin-bottom:0;">Default</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d233939e580">
              <p style="margin-bottom:0;">Purpose</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e562 ">
              <p style="margin-bottom:0;">census-id</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e568 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e574 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e580 ">
              <p style="margin-bottom:0;">Retrieve census members.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e562 ">
              <p style="margin-bottom:0;">items-per-page</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e568 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e574 ">
              <p style="margin-bottom:0;">10</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e580 ">
              <p style="margin-bottom:0;">Rows displayed per page.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e562 ">
              <p style="margin-bottom:0;">census-mem-field-set</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e568 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e574 ">
              <p style="margin-bottom:0;">StandardFieldset</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e580 ">
              <p style="margin-bottom:0;">Fieldset used when editing census member details to get the fields for uploading the members.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e562 ">
              <p style="margin-bottom:0;">census-summary-field-set</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e568 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e574 ">
              <p style="margin-bottom:0;">StandardFieldset</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e580 ">
              <p style="margin-bottom:0;">Fieldset for census summary fields details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e562 ">
              <p style="margin-bottom:0;">column-fieldset</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e568 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e574 ">
              <p style="margin-bottom:0;">GroupCensusMemberList</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e580 ">
              <p style="margin-bottom:0;">Fieldset used for columns in the tree grid.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e562 ">
              <p style="margin-bottom:0;">census-template-name</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e568 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e574 ">
              <p style="margin-bottom:0;">/resource/insOsFlowCensusTemplate</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e580 ">
              <p style="margin-bottom:0;">URL where the census template is stored.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e562 ">
              <p style="margin-bottom:0;">duplicate-keys</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e568 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e574 ">
              <p style="margin-bottom:0;">FirstName, Lastname, Email, GroupCensusId</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e580 ">
              <p style="margin-bottom:0;">Determine members that already exist in the table, and execute an update instead of an insert.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e562 ">
              <p style="margin-bottom:0;">batch-size</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e568 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e574 ">
              <p style="margin-bottom:0;">1000</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e580 ">
              <p style="margin-bottom:0;">Count of census records in a batch.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e562 ">
              <p style="margin-bottom:0;">parallel-batch-requests</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e568 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e574 ">
              <p style="margin-bottom:0;">5</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d233939e580 ">
              <p style="margin-bottom:0;">Count of parallel requests of a batch job to upload member data.</p>
            </td>

          </tr>
        </tbody>
      </table>