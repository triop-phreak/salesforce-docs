---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22059112121db6324e6c592a5c449b8d633c522ac512af556444ed3e153dd6ea
title: Contract Type Config Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_contract_type_config_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_type_config_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5db2a63458d37385c994cf0153fb7dae68582568f44e4369aaf0cec3a07ee96f
description: Contract type config settings control behaviors such as document attachment formats and default template associations when contracts are created or updated.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Contract Type Config Settings

Contract type config settings control behaviors such as document attachment formats and default template associations when contracts are created or updated.

To manage these settings, from Setup, in the Quick Find box, enter Contract Type Config, and then select **Contract Type Config**.

These are the default document setting contract config types. For information on the default signature settings, see [Default Contract Type Config Settings for E-Signature](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_default_contract_type_config_settings_for_e-signature.htm&release=264.0.0&type=5 "Salesforce Contracts application provides a default set of signature settings for the contract such as defining the default reminders and expiry warnings for the envelopes submitted for e-signatures.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:15%">
          <col style="width:15%">
          <col style="width:35%">
          <col style="width:35%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74120e61">Config Type Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74120e64">Default Config Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74120e67">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74120e70">Use Case</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Config Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e61 ">Auto Generate Doc File Type</td>

            <td data-label="Default Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e64 ">Word, PDF</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e67 ">
              <p>Specifies the contract document attachment formats that are available when a contract is automatically created from an object. Supported format includes:</p>
              <ul>
                <li>
                  <p>Word</p>
                </li>
                <li>
                  <p>Word, PDF</p>
                </li>
                <li>
                  <p>PDF</p>
                </li>
              </ul>
            </td>

            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e70 ">You can view the generated documents by using the View Documents dropdown in
              the Documents tab of a contract.</td>

          </tr>
          <tr class="">
            <td data-label="Config Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e61 ">Auto Generate Document On Contract Creation</td>

            <td data-label="Default Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e64 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e67 ">
              <p>Automatically creates a contract document version when a new contract is created from a standard or custom object. </p>
              <p>You must configure a few contract type config settings for auto-generation to be successful:</p>
              <ul>
                <li>
                  <p>Auto Generate Doc File Type</p>
                </li>
                <li>
                  <p>Document File Name Format</p>
                </li>
                <li>
                  <p>Default Template Name</p>
                </li>
              </ul>
            </td>

            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e70 ">
              <p>When you click Create Contract action to create a contract directly from an object such as an opportunity, quote, or order, and a default document template is defined then:</p>
              <ul>
                <li>
                  <p><strong>Yes</strong>: A contract gets automatically generated by using the default
                    document template and the contract is associated with a new contract document
                    version.</p>
                </li>

                <li>
                  <p><strong>No</strong>: A new contract gets generated by using the default document
                    template but without a contract document version.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Config Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e61 ">Auto Generate Document On Contract Update</td>

            <td data-label="Default Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e64 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e67 ">
              <p>Automatically updates contract document versions when a contract is updated from a standard or custom object. </p>
              <p>You must configure a few contract type config settings for auto-generation to be successful:</p>
              <ul>
                <li>
                  <p>Auto Generate Doc File Type</p>
                </li>

                <li>
                  <p>Document File Name Format</p>
                </li>

                <li>
                  <p>Default Template Name</p>
                </li>

              </ul>
            </td>

            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e70 ">
              <p>If you click Update Contract directly from an object such as an opportunity, quote, or order, and a default document template is defined then:</p>
              <ul>
                <li>
                  <p><strong>Yes</strong>: All the contract associated with the object gets updated.</p>
                </li>

                <li>
                  <p><strong>No</strong>: None of the contracts associated with the object get updated.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Config Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e61 ">Contract Document Download Option</td>

            <td data-label="Default Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e64 ">Word, PDF</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e67 ">Specifies the formats available (.docx and .pdf) to download after document generation. This option is available only for .docx and .pptx templates.</td>

            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e70 ">After document generation, you can click on the download icon on a contract’s page to download the generated document formats.</td>

          </tr>
          <tr class="">
            <td data-label="Config Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e61 ">Default Template Name</td>

            <td data-label="Default Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e64 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e67 ">
              <p>Uses the default document template for contract creation from an object.</p>
              <p style="margin-bottom:0;">This template must be available in the org and active. The document template's usage type must be the same as the contract record type.</p>
            </td>

            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e70 ">For the contract creation to be successful, the Auto Generate Document On Contract Creation contract type config option must be set to Yes and the default document template is active. </td>

          </tr>
          <tr class="">
            <td data-label="Config Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e61 ">Document File Name Format</td>

            <td data-label="Default Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e64 ">
              <p>{0}_{1} Contract.Account.Name,</p>
              <p style="margin-bottom:0;">Contract.ContractNumber</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e67 ">Indicates the customized contract document file name values. {0) and {1} are placeholders, you can map the placeholders to any field in the contract.</td>

            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e70 ">For example, upon contract generation, {0} gets replaced with the account name and {1} gets replaced with the contract number based on the mapping.</td>

          </tr>
          <tr class="">
            <td data-label="Config Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e61 ">Email Notification On Document Generation</td>

            <td data-label="Default Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e64 ">False</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e67 ">Notifies the user whether the server-side document generation was a success or a failure.</td>

            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e70 ">
              <ul>
                <li>
                  <p><strong>True</strong>: The user who initiated the server-side document generation gets a notification on email indicating success or failure.</p>
                </li>

                <li>
                  <p><strong>False</strong>: No email notification is sent to the user.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Config Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e61 ">Import Target Contract Status</td>

            <td data-label="Default Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e64 ">Activated</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e67 ">Specifies the status to which a contract should be set when a contract document version is created via document import action.</td>

            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e70 ">
              <p>You can use the import option for legacy contracts that weren't created by
                using Salesforce Contracts.</p>
              <p style="margin-bottom:0;">If you have contracts in your system that you want to
                import into the Salesforce Contracts application, use the Import Contract option
                to upload the document. Using the Import Target Contract Status you can specify
                the status of the imported contract. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Config Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e61 ">External Review Required</td>

            <td data-label="Default Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e64 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e67 ">Indicates the contract document is available for external review process.</td>

            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e70 "> To initiate the reconciliation process, click Initiate External Review action.</td>

          </tr>
          <tr class="">
            <td data-label="Config Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e61 ">Internal Review Required</td>

            <td data-label="Default Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e64 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e67 ">Indicates the contract document is available for the internal review
              process.</td>

            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e70 "> To start the internal review process, click Initiate Review action.</td>

          </tr>
          <tr class="">
            <td data-label="Config Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e61 ">Compare Contract Versions Enabled</td>

            <td data-label="Default Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e64 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e67 ">Compare the differences between the two versions of a contract.</td>

            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e70 ">You can effortlessly compare a contract's current version with any of the previous versions to identify differences introduced during redlining.</td>

          </tr>
          <tr class="">
            <td data-label="Config Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e61 ">Check In Document File Type</td>

            <td data-label="Default Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e64 ">Word, PDF</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e67 ">Specifies the format of the document that gets attached to the contract
              document version when it's checked in. Supported formats are: Word, and PDF.</td>

            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e70 ">You can attach Word and PDF document to the checked in contract version via the
              Microsoft 365 editor.</td>

          </tr>
          <tr class="">
            <td data-label="Config Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e61 ">Async Check In Enabled</td>

            <td data-label="Default Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e64 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e67 ">Controls whether the system can use asynchronous processing for document
              check-in when a document contains a high number of content controls. Content
              controls define boundaries, such as sections, clauses, and tokens. When enabled, the
              system automatically switches to asynchronous check-in to off-load processing from
              the synchronous flow.</td>

            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e70 ">Turn on this setting to improve performance when you check in large documents
              with many sections, clauses, or tokens. The system reduces latency and avoids
              timeouts by using asynchronous check-in when it detects high content control volume.
              Disable this setting if you want all document check-ins to always run
              synchronously.</td>

          </tr>
          <tr class="">
            <td data-label="Config Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e61 ">Is ToC Update Required </td>

            <td data-label="Default Config Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e64 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e67 ">Manages the inclusion of a dynamic table of contents within the documents that
              are generated. </td>

            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d74120e70 ">Including a well-formatted, updated table of contents elevates the perceived
              quality and professionalism of the generated contract, reflecting a high standard of
              document management and clarity.</td>

          </tr>
        </tbody>
      </table>

- **[Auto Generate Document On Contract Creation](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_auto_generate_document_on_contract_creation.htm&release=264.0.0&type=5)**  
    To automatically generate a new contract document version and add it to the object when using the Contract Create action button, you must configure the contract type config settings. You need to set up a few contract type configurations for document generation to be successful. The configurations include the default template name, document file name format, and auto-generate doc file type.
- **[Auto Generate Document On Contract Update](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_auto_generate_document_on_contract_update.htm&release=264.0.0&type=5)**  
    To automatically generate a new contract document version and add it to the object when using the Contract Update action button, you must configure the contract type config settings. You need to set up a few contract type configurations for updating contracts to be successful. The configurations include the default template name, document file name format, and auto-generate doc file type.
- **[Sample Code To Update Out-of-Sync Contract Type Mapping](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_sample_code_to_update_out-of-sync_contract_type_mapping.htm&release=264.0.0&type=5)**  
    If you delete, add or modify a record type mapping with a contact type, the changes will only apply to the new contracts. To update the out-of-sync contracts, the system admin can run a custom code.