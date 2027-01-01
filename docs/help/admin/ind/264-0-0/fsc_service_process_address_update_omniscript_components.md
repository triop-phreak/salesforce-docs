---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd7a9bbd12bcfbc51a8972e8a3c65a6829d58473e33b05e14e3c21cea628bb38
title: Configure the Address Update OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_address_update_omniscript_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_omniscript_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aae193c1a4c6d50b2d21e7a1900aaf1a49f690a8baf330b4ce448b1e20b6901e
description: To customize the address update request flow, edit the steps of the Change Address OmniScript.
products:
  - Financial Services
release: "264"
---
# Configure the Address Update OmniScript

To customize the address update request flow, edit the steps of the Change Address OmniScript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

**Update Address**

To edit the address update flow, open the OmniStudio app, go to the OmniScripts page, expand the FSCAddressUpdate/CreateRequest OmniScript, and open the latest version.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:19.047619047619047%">
          <col style="width:19.047619047619047%">
          <col style="width:42.857142857142854%">
          <col style="width:19.047619047619047%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319234e82">Component Name </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319234e85">Component Type </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319234e88">What It Does </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319234e91">What It Calls </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">SetAccountContext</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Integration Procedure</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">
              <p>Retrieves the customer community user’s Account Id from Salesforce when the user logs
                in to a self-service portal and launches the address update service process. It also
                retrieves the portal’s URL extension and stores it in the CommunityBasePath variable.</p>
              <p style="margin-bottom:0;">To
                let customer community users use the address update service process on a self-service
                portal, the SetAccountContext component must be present in the
                FSCAddressUpdate/CreateRequest OmniScript.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">SelfService_SetAccountContext Integration Procedure</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">GetAccountAddresses</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Omnistudio Data Mapper Extract</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Retrieves the user’s existing addresses.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">FSCAddressUpdateAccountDetails Data Mapper</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">NewAddressInformation</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Prompts for the user for new address information.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">SetAddressValidation</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Set Values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Checks to see if the customer already has an account and an address in the
              system.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">ConvertAddresses</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Remote Action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Reformats the retrieved addresses.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">AddressUpdateHelperFunctions class, convertAddresses method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">ConvertAccounts</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Remote Action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Reformats the Financial Account data.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">AddressUpdateHelperFunctions class, convertArrayToKeyValuePairs method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">UpdateRecords</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Displays the user’s old addresses and prompts for which one to update.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">FSCDisplayCustomerAddressestoUpdate_1_Salesforce and
              FSCDisplayFinancialAccountsAddressestoUpdate_1_Salesforce LWCs</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">SetAddressList</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Set Values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Sets values based on the selected addresses.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">SetAddressSelectionValues</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Set Values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Checks to make sure that at least one address is selected.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">SetOneAddressError</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Set Errors</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Displays an error message if no address is selected.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">ConvertAndMergeAccounts</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Remote Action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Merges the new address data into the Financial Account data.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">AddressUpdateHelperFunctions class, convertAndMergeAccounts method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">GetAllDocumentTypesIP</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Integration Procedure</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Retrieves the document types list.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">FSCAddressUpdate_GetDocumentTypes Integration Procedure</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">UploadDocuments</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Prompts for address change documents.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">MultipleDocumentsValidationCheck</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Remote Action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Checks to see if multiple documents are uploaded.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">AddressUpdateHelperFunctions class, ifUploadContainsMultipleFiles method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">SetOneDocumentError</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Set Errors</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Displays an error message if two documents of the same type are uploaded.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">ConvertUploadedDocuments</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Remote Action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Processes the uploaded documents.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">AddressUpdateHelperFunctions class, convertUploadedDocuments method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">SetAddressListAndUploadedDocs</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Set Values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Sets values based on the uploaded documents.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">Note</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">Summary</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Displays the address change, lists the uploaded documents, and presents a Submit
              button for the user to confirm the address change.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">FSCDisplayCustomerAddresses_1_Salesforce,
              FSCDisplayAccountLevelAddresses_1_Salesforce, and FSCDisplayUploadedFileNames_1_Salesforce
              LWCs</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">CallConnectApi</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Integration Procedure</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Creates a case for the address change.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">FSCAddressUpdate_CreateCase Integration Procedure</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">SetConnectAPIResponse</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Set Values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Sets values based on the case.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e82 ">AddressChangeFinal</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e85 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e88 ">Displays the address change again along with a case number.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d319234e91 ">FSCDisplayCaseConfirmationIcon_1_Salesforce LWC</td>

          </tr>
        </tbody>
      </table>