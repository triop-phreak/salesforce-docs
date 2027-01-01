---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fb8eb04e2655ab8b0dbdd41b4400dd2d3c899331ed06b19eae466e51839da15
title: Configure the Fee Reversal OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_fee_reversal_configure_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_configure_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4aadb1256763bc4e6e1cb41df40cdd4b04e3de79fe64b1c4ba055027c41b7b5e
description: To customize the fee reversal request flow, edit the steps of the Fee Reversal OmniScript. Open the OmniStudio app, go to the OmniScripts page, expand the FSC/FeeReversal OmniScript, and open the highest version.
products:
  - Financial Services
release: "264"
---
# Configure the Fee Reversal OmniScript

To customize the fee reversal request flow, edit the steps of the Fee Reversal OmniScript. Open the OmniStudio app, go to the OmniScripts page, expand the FSC/FeeReversal OmniScript, and open the highest version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36910e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e38 ">To set up Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e38 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case
                and Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>AND</p>
              <p>Financial Services Cloud
                Extension</p>
              <p>OR</p>
              <p>Financial Services Cloud Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial
                Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e38 ">To use Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e38 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case,
                and Service Catalog Request Items objects: Read, Create, Edit,
                Delete</p>
              <p>AND</p>
              <p>Financial Services Cloud Extension</p>
              <p>OR</p>
              <p>Financial
                Services Cloud Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

To customize the fee reversal request flow, edit the steps of the FSC/FeeReversal OmniScript. Open the OmniStudio app, go to the OmniScripts page, expand the FSC/FeeReversal OmniScript, and open the highest version.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.233766233766232%">
          <col style="width:16.233766233766232%">
          <col style="width:31.16883116883117%">
          <col style="width:36.36363636363637%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36910e116">Component Name </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36910e119">Component Type </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36910e122">What It Does </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36910e125">What It Calls </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e116 ">SetAccountContext</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e119 ">Integration Procedure</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e122 ">
              <p>Retrieves the customer community user’s Account Id from Salesforce when the user logs
                in to a self-service portal and launches the fee reversal service process. It also retrieves
                the portal’s URL extension and stores it in the CommunityBasePath variable.</p>
              <p style="margin-bottom:0;">To let your
                customer community users use the fee reversal service process on a self-service portal, the
                SetAccountContext component must be present in the FSC/FeeReversal OmniScript.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e125 ">SelfService_SetAccountContext Integration Procedure</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e116 ">GetFinancialAccounts</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e119 ">Integration Procedure</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e122 ">Retrieves Financial Accounts associated with a Person Account.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e125 ">FSC_GetFeeReversalFinancialAccounts Integration Procedure, which calls three
              Omnistudio Data Mappers: FSCFeeReversalGetFinancialAccounts,
              FSCFeeReversalFilterFinancialAccounts, and FSCFeeReversalTransformFinancialAccounts</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e116 ">SelectFinancialAccount</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e119 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e122 ">Displays a selectable list of accounts.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e125 ">FSCFeeReversalFinancialAccounts FlexCard</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e116 ">SetSelectedFinancialAccount</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e119 ">Set Values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e122 ">Assembles information about the selected account.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e125 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e116 ">GetFeeReversalTransactions</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e119 ">Integration Procedure</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e122 ">Retrieves fee transactions for the selected account.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e125 ">FSC_GetFeeReversalTransactions Integration Procedure</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e116 ">SelectFeeType</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e119 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e122 ">Prompts for the fee type dropdown list.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e125 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e116 ">SetSelectedFeeType</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e119 ">Set Values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e122 ">Assembles information about the selected Fee type.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e125 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e116 ">FSCFeeReversalFilterTransactions</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e119 ">Omnistudio Data Mapper Transform</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e122 ">Filter Transactions based on selected Fee type.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e125 ">FSCFeeReversalFilterTransactions Data Mapper</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e116 ">SelectTransactions</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e119 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e122 ">Displays a selectable list of fees of that type.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e125 ">FSCFeeReversalTransactions FlexCard, which has a child FlexCard:
              FSCFeeReversalTransactionDataTable</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e116 ">SetSelectedTransactions</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e119 ">Set Values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e122 ">Assembles information about the selected fee.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e125 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e116 ">ValidateFeeReversalTransactions</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e119 ">Integration Procedure</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e122 ">Verifies that reversal of the selected fee isn’t explicitly prohibited.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e125 ">FSC_ValidateFeeReversalTransactions Integration Procedure, which calls the
              FSCFeeReversalTransactionAge Data Mapper</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e116 ">Summary</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e119 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e122 ">Displays summary information about the fee reversal request.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e125 ">FSCFeeReversalSummary FlexCard</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e116 ">CreateCase</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e119 ">Integration Procedure</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e122 ">Creates a case for the fee reversal request and returns the case number.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e125 ">FSC_FeeReversalCreateCase Integration Procedure, which calls the
              FeeReversalHelperFunctions class and callCreateCaseApi method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e116 ">Confirmation</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e119 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e122 ">Displays the case number.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d36910e125 ">None</td>

          </tr>
        </tbody>
      </table>