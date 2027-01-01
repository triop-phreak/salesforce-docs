---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fef4b07e35e553671ae3061c3dd11fc3532a6afa297bb3c54febafeec634476
title: Invocable Actions for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_invocable_actions_for_salesforce_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_invocable_actions_for_salesforce_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e9a9edd616ea4953562e4c5472bad63b59349f9a5fa4dfd33f00abbf08bfd3b
description: With invocable actions, create your own Salesforce Flows, triggering various functions within Salesforce Contracts. You can create document versions, create and update contracts, perform various contract actions, and send contracts for e-signature.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Invocable Actions for Salesforce Contracts

With invocable actions, create your own Salesforce Flows, triggering various functions within Salesforce Contracts. You can create document versions, create and update contracts, perform various contract actions, and send contracts for e-signature.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:10%">
          <col style="width:30%">
          <col style="width:30%">
          <col style="width:30%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14935e86">Invocable Action</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14935e89">Description</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14935e92">Input</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14935e95">Output</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Invocable Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e86 ">Create Contract Document Version</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e89 ">Creates a contract document version based on specified information.</td>

            <td data-label="Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e92 ">
              <p>Required fields</p>
              <ul>
                <li>
                  <p>Contract ID: The ID of the contract that you want to create a document version for.</p>
                </li>

              </ul>
              <p>Optional fields</p>
              <ul>
                <li>
                  <p>PDF Document ID: The ContentDocumentId of the contract document to be imported in the PDF format.</p>
                </li>

              </ul>
              <ul>
                <li>
                  <p>Template ID: The ID of the document template that you want to use to create the version of the contract document.</p>
                </li>

              </ul>
              <ul>
                <li>
                  <p>Word Document ID: The ContentDocumentId of the contract document to be imported in the DOCX format.</p>
                </li>

              </ul>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e95 ">
              <p>For the provided Contract ID, a contract document version is created.</p>
              <p>Use the Template ID as the optional value generates a contract document from the specified document template.</p>
              <p style="margin-bottom:0;">The Import Contract method includes the use of the PDF Document ID or Word Document ID. In this scenario, the file to be imported must be available in the DocGenDocumentTemplateLibrary, and the user must have access to the files in the library.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Invocable Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e86 ">Check Out Contract Document Version</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e89 ">Creates a version of a contract document.</td>

            <td data-label="Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e92 ">
              <p>Required fields</p>
              <ul>
                <li>
                  <p>Contract Document Version ID: The ID of the latest contract document version that you want to use to create the contract document version.</p>
                </li>

              </ul>
              <p>Optional fields</p>
              <ul>
                <li>
                  <p>External Review: A Boolean value that indicates whether the contract document version checkout is for an external review.</p>
                </li>

                <li>
                  <p>External Review Type: The type of external review. Possible values are OnlineMicrosoft365 and OfflineMicrosoftWord. This parameter is required if External Review is set to true.</p>
                </li>

                <li>
                  <p>PDF Document ID: The ContentDocumentId of the contract document to be imported in the PDF format.</p>
                </li>

                <li>
                  <p>Template ID: The ID of the document template that you want to use to create the version of the contract document.</p>
                </li>

                <li>
                  <p>Word document ID: The ContentDocumentId of the contract document to be imported in the DOCX format.</p>
                </li>

              </ul>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e95 ">
              <p style="margin-bottom:0;">A content document version is created in the inactive state. You can generate contract documents by using an active document template or the import method.</p>
              <p style="margin-bottom:0;">Note: On Check out, the existing contract document version is still active. Only on Check In, does the new version become active and the previous version become inactive.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Invocable Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e86 ">Unlock Contract Document Version</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e89 ">The unlock action deletes the latest contract document version that isn’t checked in.</td>

            <td data-label="Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e92 ">
              <p>Required fields</p>
              <ul>
                <li>
                  <p>Contract Document Version ID: The ID of the latest contract document version that you want to unlock.</p>
                </li>
              </ul>
              <p style="margin-bottom:0;">Optional fields: N/A</p>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e95 ">The latest contract document version gets deleted.</td>

          </tr>
          <tr class="">
            <td data-label="Invocable Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e86 ">Create or Update CLM Contracts</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e89 ">Updates contracts associated with the specified sObject record and creates a contract document version (if the latest version is active) and the contract documents.</td>

            <td data-label="Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e92 ">
              <p>Required fields</p>
              <ul>
                <li>
                  <p>Create Contract Document: A Boolean value that indicates whether to create a contract document in addition to updating the contract.</p>
                </li>

                <li>
                  <p>Source Record ID: The sObject ID that the contract is created from is used to update the fields on the contract.</p>
                </li>

              </ul>
              <p>Optional fields</p>
              <ul>
                <li>
                  <p>Document Template Name: The name of the active document template to be used when you create the contract.</p>
                </li>

              </ul>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e95 ">The output is a collection of all the contract IDs, which were updated for the SourceObject ID.</td>

          </tr>
          <tr class="">
            <td data-label="Invocable Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e86 ">Get Content Doc Details for Contract Doc Version</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e89 ">Retrieves content document details such as the contentDocumentLinkId, createdDate, and lastModifiedDate that are associated with a contract document version.</td>

            <td data-label="Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e92 ">
              <p>Required fields</p>
              <ul>
                <li>
                  <p>Contract Document Version ID: The ID of the contract document version record used to retrieve the content document details.</p>
                </li>

              </ul>
              <p style="margin-bottom:0;">Optional fields: N/A</p>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e95 ">Gets the generated content document details such as contentDocumentId, contractDocumentVersionId, fileExtension, isSharedExternally, and contentDocumentLinkId.</td>

          </tr>
          <tr class="">
            <td data-label="Invocable Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e86 ">Get Contract Document Versions</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e89 ">Retrieves the contract document versions for a specified contract by using the contract ID or an associated contract document version ID.</td>

            <td data-label="Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e92 ">
              <p>Required fields</p>
              <ul>
                <li>
                  <p>Contract Id: The ID of the contract that you want to get the contract document versions for.</p>
                </li>

              </ul>
              <p>Optional fields</p>
              <ul>
                <li>
                  <p>Contract Document Version Id: The ID of the contract document version associated with the contract that you want to get the contract document versions for.</p>
                </li>

              </ul>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e95 ">
              <p>Gets the contract document version details associated with a contract.</p>
              <p>When only the contract ID is passed, the action retrieves all the contract document version details.</p>
              <p style="margin-bottom:0;">When the contract ID along with a contract document version ID is passed, it retrieves the specified contract document version details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Invocable Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e86 ">Send Contract for E-Signature</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e89 ">Sends a contract to specified recipients for e-signature.</td>

            <td data-label="Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e92 ">
              <p>Required fields</p>
              <ul>
                <li>
                  <p>Contract ID: The ID of the contract to be sent to the recipients for e-signature.</p>
                </li>

                <li>
                  <p>E-Signature Vendor Name: The name of the provider of the e-signature service.</p>
                </li>

                <li>
                  <p>Email Template Name: The developer name of the email template that you want
                    to send to the recipients. For more information, see <a href="https://help.salesforce.com/s/articleView?id=sales.admin_viewing_emailtemplates.htm&amp;type=5&amp;language=en_US" target="_blank">View and Edit Email Templates in Salesforce
                      Classic</a>.</p>
                </li>

                <li>Get Documents Apex Class Name: Specifies the Apex class that retrieves the
                  document IDs to send for e-signature. See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_esignature_apis.htm&amp;type=5&amp;language=en_US" target="_blank">E-Signature APis</a>. </li>

                <li>Get Recipients Apex Class Name: Specifies the Apex class that retrieves the
                  list of recipients for the e-signature request. See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_esignature_apis.htm&amp;type=5&amp;language=en_US" target="_blank">E-Signature APis</a>. </li>

              </ul>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e95 ">The ID of the contract that was sent to the recipients.</td>

          </tr>
          <tr class="">
            <td data-label="Invocable Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e86 ">Create CLM Contract</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e89 ">Creates a contract for a specified record.</td>

            <td data-label="Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e92 ">
              <p>Required fields</p>
              <ul>
                <li>
                  <p>Source Record ID: The sObject ID of the record that you want to use to populate the fields on the contract.</p>
                </li>

              </ul>
              <p>Optional fields</p>
              <ul>
                <li>
                  <p>Create Contract Document: A Boolean value that indicates whether to create a contract document in addition to the contract.</p>
                </li>

                <li>
                  <p>Contract Record Type: The API name of the contract record type.</p>
                </li>

                <li>
                  <p>Document Template Name: The name of the active document template that you want to use when you create the contract.</p>
                </li>

              </ul>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e95 ">The ID of the contract that was created.</td>

          </tr>
          <tr class="">
            <td data-label="Invocable Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e86 ">Perform Contract Action</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e89 ">Performs actions on a contract based on its status.</td>

            <td data-label="Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e92 ">
              <p>Required fields</p>
              <ul>
                <li>
                  <p>Action Name: The API name of the action that you want to perform on the contract.</p>
                </li>

                <li>
                  <p>Contract ID: The ID of the contract that you want to perform the action on.</p>
                </li>

              </ul>
              <p>Optional fields</p>
              <ul>
                <li>
                  <p>Action Data: A JSON expression that contains the additional data necessary to perform the action on the contract.</p>
                </li>

              </ul>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e95 ">The ID of the contract that the action was performed on.</td>

          </tr>
          <tr class="">
            <td data-label="Invocable Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e86 ">Check-In Contract Document Version</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e89 ">Checks in a contract document version.</td>

            <td data-label="Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e92 ">
              <p>Required fields</p>
              <ul>
                <li>
                  <p>Contract Document Version Id: The ID of the contract document version that you want to check in.</p>
                </li>

              </ul>
              <p>Optional fields</p>
              <ul>
                <li>
                  <p>Save When Action Completes: A Boolean value that indicates whether to save the changes when the action is completed instead of when the flow ends.</p>
                </li>

              </ul>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e95 ">The ID of the contract document version that was checked in.</td>

          </tr>
          <tr class="">
            <td data-label="Invocable Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e86 ">Perform Contract Action</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e89 ">Revokes the contract’s e-signature request.</td>

            <td data-label="Input" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e92 ">
              <p>Required fields</p>
              <ul>
                <li>Action Name: The name of the contract action to perform. Use revokeESign to
                  revoke the contract’s e-signature request.</li>

                <li>Contract ID: The ID of the contract whose e-signature request you want to
                  revoke.</li>

                <li>Action Data: The JSON payload that contains additional data required to revoke
                  the e-signature request. Pass the following JSON
                  structure:
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ "requestBody": "{"voidedReason":"Voided for amended document.","senderEmail":"xyz@gmail.com"}" }</code></pre>
                </li>

              </ul>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14935e95 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

- **[Run Salesforce Contracts Invocable Actions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_run_salesforce_contracts_invocable_actions.htm&release=264.0.0&type=5)**  
    Leverage invocable actions to enhance the functionality of your applications. These actions can trigger various functions within Salesforce Contracts to manage the contract lifecycle efficiently.