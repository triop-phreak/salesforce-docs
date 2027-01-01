---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bd8de24922b0b77d5e6bd8163fe958e941f7391ca2cd0ee40377efdc3490578
title: Contract Proposal OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_contract_proposal_omniscript_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_contract_proposal_omniscript_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b307e0ea525e2b8c898e0e06c7dfa37d145a80d6512c32e2271b317e695f58c
description: For the lines of business that need documents that contain the details of a contract (rather than or in addition to showing the contract details on the UI), this OmniScript can create proposal documents.
products:
  - Insurance
release: "264"
---
# Contract Proposal OmniScript

For the lines of business that need documents that contain the details of a contract (rather than or in addition to showing the contract details on the UI), this OmniScript can create proposal documents.

This OmniScript isn't meant to be used alone. It's called by the Contract Creation OmniScript in Group Voluntary Benefits Application.

## How It Works

The Contract Proposal OmniScript takes the contract data (created by previous steps in the flow that uses this OmniScript), creates a contract proposal document, and then makes it available to be emailed to the customer either as a PDF or as a Word/PowerPoint document.

## What's In It?

You can find the Contract Proposal OmniScript in the Vlocity OmniScript Designer as:

- Type - InsGVB
- Subtype - ContractProposal
- OmniScript Name - Contract Proposal

Here's what the Contract Proposal OmniScript looks like:

![Displays the Contract Proposal OmniScript components.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/contract_proposal_os.png)

Read on for more information about each of the components.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195463e96">
              <p style="margin-bottom:0;">Component Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195463e102">
              <p style="margin-bottom:0;">Component Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195463e108">
              <p style="margin-bottom:0;">What It Does</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195463e114">
              <p style="margin-bottom:0;">What It Calls</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e96 ">
              <p style="margin-bottom:0;">drGetTemplateId</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e102 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper Extract Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e108 ">
              <p style="margin-bottom:0;">Gets the document template that the OmniScript will use to create the contract documents.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e114 ">
              <p style="margin-bottom:0;">Ins_ReadDocumentTemplateId_ContractProposalOS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e96 ">
              <p style="margin-bottom:0;">setRequiredValues</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e102 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e108 ">
              <p style="margin-bottom:0;">Maps values for elements that will be used to create and populate the document contents</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e114 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e96 ">
              <p style="margin-bottom:0;">setGenerationOptions</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e102 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e108 ">
              <p style="margin-bottom:0;">Maps values for elements that will be used to create and display the document files in different formats</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e114 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e96 ">
              <p style="margin-bottom:0;">generateDocument &gt; GenerateDocumentWord</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e102 ">
              <p style="margin-bottom:0;">Custom Lighting Web Component</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e108 ">
              <p style="margin-bottom:0;">Uses Vlocity CLM to generate a Word document</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e114 ">
              <p style="margin-bottom:0;">vlocity_ins__clmOsDocxGenerateDocument</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e96 ">
              <p style="margin-bottom:0;">generateDocument &gt; EmailWordDocument</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e102 ">
              <p style="margin-bottom:0;">Email Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e108 ">
              <p style="margin-bottom:0;">Creates a button that on-click emails the Word format quote document to the specified contact list, in this case <kbd>%EmployerInfromation:Email%</kbd>
              </p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e114 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e96 ">
              <p style="margin-bottom:0;">generateDocument &gt; EmailPDFDocument</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e102 ">
              <p style="margin-bottom:0;">Email Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e108 ">
              <p style="margin-bottom:0;">Creates a button that on-click emails the PDF format quote document to the specified contact list, in this case <kbd>%EmployerInfromation:Email%</kbd>
              </p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d195463e114 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
        </tbody>
      </table>