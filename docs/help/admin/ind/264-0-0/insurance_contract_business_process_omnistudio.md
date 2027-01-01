---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1f04afbe196d6d2aa399929e4369d6658b860bd1a9190517dda849571138250
title: Contract Business Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_contract_business_process_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_contract_business_process_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed5db59624969fc13bbe3f08e7cdb385f05139339efa1f36708f7baeb9e7f03d
description: After you've created a quote, you will likely want to create a contract to clearly define the services the group will get. This section tells you how to create a contract from your quote with just one click!
products:
  - Insurance
release: "264"
---
# Contract Business Process

After you've created a quote, you will likely want to create a contract to clearly define the services the group will get. This section tells you how to create a contract from your quote with just one click!

You can create a contract through the:

- [OmniScript flow](https://help.salesforce.com/s/articleView?id=ind.insurance_contract_business_process_omnistudio.htm&release=264.0.0&type=5 "After you've created a quote, you will likely want to create a contract to clearly define the services the group will get. This section tells you how to create a contract from your quote with just one click!")
- [Quote UI](https://help.salesforce.com/s/articleView?id=ind.insurance_contracts_using_the_quote_ui_omnistudio.htm&release=264.0.0&type=5 "You can create a contract using the quote UI, which is built with Lightning Web Components.")

Depending on your role, you can create contracts from different parts of the application:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d385773e71">
              <p style="margin-bottom:0;">Role</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d385773e77">
              <p style="margin-bottom:0;">Create a Contract from</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e71 ">
              <p style="margin-bottom:0;">Internal insurance agent</p>
            </td>

            <td data-label="Create a Contract from" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e77 ">
              <p>Quote UI</p>
              <p style="margin-bottom:0;">Vlocity Admin Lighting Experience</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e71 ">
              <p style="margin-bottom:0;">Vlocity Admin</p>
            </td>

            <td data-label="Create a Contract from" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e77 ">
              <p style="margin-bottom:0;">Vlocity Admin Lighting Experience</p>
            </td>

          </tr>
        </tbody>
      </table>

## Contracts Using the OmniScript Flow

If you are a Vlocity admin, you can find the Contract Creation OmniScript in the Vlocity OmniScript Designer under:

- Type - InsGVB
- SubType - CreateContract
- OmniScript Name - Create Contract

The OmniScript starts off by asking users to review group information.

That's actually all that users need to do. The OmniScript generates the proposal document.

## How Does It Work?

Is it magic? Is it voodoo? No, it's our OmniScript!

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d385773e180">
              <p style="margin-bottom:0;">Component Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d385773e186">
              <p style="margin-bottom:0;">Component Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d385773e192">
              <p style="margin-bottom:0;">What It Does</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d385773e198">
              <p style="margin-bottom:0;">What It Calls</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e180 ">
              <p style="margin-bottom:0;">getQuoteDetails</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e186 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper Extract Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e192 ">
              <p style="margin-bottom:0;">Retrieves the quote details</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e198 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e180 ">
              <p style="margin-bottom:0;">getAccountDetails</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e186 ">
              <p style="margin-bottom:0;">Data Mapper Extract Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e192 ">
              <p style="margin-bottom:0;">Retrieves the quote ID and the account ID</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e198 ">
              <p style="margin-bottom:0;">Ins_ReadAccountDetails_CreateContractOS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e180 ">
              <p style="margin-bottom:0;">setContractStatus</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e186 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e192 ">
              <p style="margin-bottom:0;">Sets the contract status as Draft</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e198 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e180 ">
              <p style="margin-bottom:0;">setaccountId</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e186 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e192 ">
              <p style="margin-bottom:0;">Set the account ID</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e198 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e180 ">
              <p style="margin-bottom:0;">setContractTerm</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e186 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e192 ">
              <p style="margin-bottom:0;">Sets the time period for which the contract is valid</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e198 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e180 ">
              <p style="margin-bottom:0;">EmployerInformation</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e186 ">
              <p style="margin-bottom:0;">Step comprising multiple blocks</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e192 ">
              <p style="margin-bottom:0;">Displays the group information, billing information and contract dates for the quote</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e198 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e180 ">
              <p style="margin-bottom:0;">setProposalValues</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e186 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e192 ">
              <p style="margin-bottom:0;">Sets the contract title</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e198 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e180 ">
              <p style="margin-bottom:0;">createContractAndCensusIp</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e186 ">
              <p style="margin-bottom:0;">Integation Procedure</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e192 ">
              <p style="margin-bottom:0;">Sets the enrollment census ID and creates a contract ID</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e198 ">
              <p style="margin-bottom:0;">InsCreateContractAndCensusIP</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e180 ">
              <p style="margin-bottom:0;">ContractProposal1</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e186 ">
              <p style="margin-bottom:0;">OmniScript</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e192 ">
              <p style="margin-bottom:0;">Generates the proposal</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d385773e198 ">
              <p style="margin-bottom:0;">InsGVB/ContractProposal</p>
            </td>

          </tr>
        </tbody>
      </table>

## What's Next?

Members can now enroll themselves in the plans you've selected. For instructions on how to go about it, see the [Enrollment Business Process](https://help.salesforce.com/s/articleView?id=ind.insurance_member_enrollment_business_process_omnistudio.htm&release=264.0.0&type=5 "After your organization has signed a contract for insurance services, you can enroll yourself and your family in medical, dental, and vision plans of your choice. We've created a simple process to show this can be done. Read on for details of how you can quickly enroll yourself.").

- **[Contracts Using the Quote UI](https://help.salesforce.com/s/articleView?id=ind.insurance_contracts_using_the_quote_ui_omnistudio.htm&release=264.0.0&type=5)**  
    You can create a contract using the quote UI, which is built with Lightning Web Components.
- **[Contract Proposal OmniScript](https://help.salesforce.com/s/articleView?id=ind.insurance_contract_proposal_omniscript_omnistudio.htm&release=264.0.0&type=5)**  
    For the lines of business that need documents that contain the details of a contract (rather than or in addition to showing the contract details on the UI), this OmniScript can create proposal documents.