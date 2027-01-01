---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85c3e9c8c9f82ff15c4d837be48d1250b1083d663ae73ae9c8c4f86a4ef8f157
title: Sample Salesforce Contracts API Sequence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_sample_salesforce_contracts_api_sequence.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_sample_salesforce_contracts_api_sequence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ade6579cfa54ed6d8241930f9fa82586daf4e42de8bb91adb0f7578a189e5ec9
description: Here’s a sample sequence of Salesforce Contracts API calls, which covers an optimal path for an end-to-end contract lifecycle. The lifecycle starts when you create a contract and the contract is in the draft state to contract activation.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Sample Salesforce Contracts API Sequence

Here’s a sample sequence of Salesforce Contracts API calls, which covers an optimal path for an end-to-end contract lifecycle. The lifecycle starts when you create a contract and the contract is in the draft state to contract activation.

![Sample sequence of Salesforce Contracts API calls.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_sample_salesforce_contracts_api_sequence.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:10%">
          <col style="width:10%">
          <col style="width:10%">
          <col style="width:20%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62443e54">API Sequence</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62443e57">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62443e60">Method Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62443e63">API Path</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62443e66">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="API Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e54 ">1</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e57 ">Create Contract</td>

            <td data-label="Method Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e60 ">POST</td>

            <td data-label="API Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e63 ">&lt;your domain
              URL&gt;/services/data/{API version}/connect/clm/contract</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e66 ">
              <p>To create a
                contract from opportunity, quote, order, or any other
                standard or custom object. After a contract is created, it
                is in draft status. </p>
              <div>
                <p>request
                  body:</p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
    "sourceObjectId":"{$SourceObjectId}",
   "templateName":"{$DocumentTemplateName}",
    "isAutoDocgenRequired":false
} 
</code></pre>
              </div>
              <p style="margin-bottom:0;">If <a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_auto_generate_document_on_contract_creation.htm&amp;release=264.0.0&amp;type=5" title="To automatically generate a new contract document version and add it to the object when using the Contract Create action button, you must configure the contract type config settings. You need to set up a few contract type configurations for document generation to be successful. The configurations include the default template name, document file name format, and auto-generate doc file type.">Auto Generate Document On Contract
                  Creation</a> config type is set to true, the
                application automatically generates a contract document
                version when a contract is created.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e54 ">2</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e57 ">Get Document Templates</td>

            <td data-label="Method Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e60 ">GET</td>

            <td data-label="API Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e63 ">&lt;your domain
              URL&gt;/services/data/{API
              version}/connect/clm/document-template?usageType=Contract_LifeCycle_Management&amp;isActive=true&amp;type=MicrosoftWord</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e66 ">
              <p>Lists all the
                active document templates. By default, the templates
                fulfilling these criteria are listed:</p>
              <p>Type = ‘Microsoftword’,</p>
              <p>UsageType =
                ‘Contract_Lifecycle_Management’,</p>
              <p>IsActive = true</p>
              <p style="margin-bottom:0;">For information on custom filtering, see <a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_use_custom_document_template_filtering.htm&amp;release=264.0.0&amp;type=5" title="Using custom logic, you can filter the templates you want to display for a contract. You can configure a filtering class for each contract type. Only the set of templates that match the custom logic displays in the templates dropdown under the generate action in the Documents tab of a contract.">Use Custom Document Template Filtering for Salesforce Contracts</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e54 ">3</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e57 ">Generate Contract Document</td>

            <td data-label="Method Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e60 ">PATCH</td>

            <td data-label="API Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e63 ">&lt;your domain
              URL&gt;/services/data/{API
              version}/connect/clm/contract/{ContractId}/contract-document-version</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e66 ">
              <p>To generate a
                new contract document version. The contract status must be
                in the draft state to generate a new contract document
                version.</p>
              <div>
                <p>request
                  body:</p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
    "templateId":"&lt;DocumentTemplateId&gt;"
}
</code></pre>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e54 ">4</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e57 ">Check In</td>

            <td data-label="Method Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e60 ">PATCH</td>

            <td data-label="API Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e63 ">&lt;your domain
              URL&gt;/services/data/{API
              version}/connect/clm/contract-document-version/${contract
              document version ID}/checkin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e66 ">To check in the latest contract
              document version that is both inactive and locked.Note: Only the
              user who generated the document can perform Check in.</td>

          </tr>
          <tr class="">
            <td data-label="API Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e54 ">5</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e57 ">Lock</td>

            <td data-label="Method Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e60 ">PATCH</td>

            <td data-label="API Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e63 ">&lt;your domain
              URL&gt;/services/data/{API
              version}/connect/clm/contract-document-version/${contract
              document version ID}/lock</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e66 ">To lock the current contract document
              version. You can only lock a contract document version when the
              contract is in a draft state and the contract document version
              is active or checked in.</td>

          </tr>
          <tr class="">
            <td data-label="API Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e54 ">6</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e57 ">Unlock</td>

            <td data-label="Method Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e60 ">PATCH</td>

            <td data-label="API Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e63 ">&lt;your domain
              URL&gt;/services/data/{API
              version}/connect/clm/contract-document-version/${contract
              document version ID}/unlock</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e66 ">To unlock the current contract
              document version. Only the user who locked the contract document
              version or a system admin can unlock a locked contract document
              version.</td>

          </tr>
          <tr class="">
            <td data-label="API Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e54 ">7</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e57 ">Check Out Generate</td>

            <td data-label="Method Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e60 ">PATCH</td>

            <td data-label="API Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e63 ">&lt;your domain
              URL&gt;/services/data/{API
              version}/connect/clm/contract-document-version/{$contract
              document version id}/checkout</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e66 ">
              <p>To generate a
                new contract document version using the same or different
                template using check out generate action.</p>
              <div>
                <p>request
                  body:</p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
    "templateId":"{$templateId}"
} 
</code></pre>
              </div>
              <p style="margin-bottom:0;">After Check Out, you
                must run the Check In API.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e54 ">8</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e57 ">Submit for Approval (Execute
              Action)</td>

            <td data-label="Method Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e60 ">PATCH</td>

            <td data-label="API Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e63 ">&lt;your domain
              URL&gt;/services/data/{API
              version}/connect/clm/contract/${contractid}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e66 ">
              <div>
                <p>To call the
                  submit for approval action using Execute Action API. The
                  endpoint remains the same; however, each API has different
                  request
                  parameters.</p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
    "actionApiName" : "submitForApproval"
}
</code></pre>
              </div>
              <p style="margin-bottom:0;">Approval Process must
                be configured. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e54 ">9</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e57 ">Approve</td>

            <td data-label="Method Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e60 ">N/A</td>

            <td data-label="API Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e63 ">N/A</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e66 ">
              <p style="margin-bottom:0;">This is a
                generic Salesforce Approval API. For more information, see
                <a href="https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_process_approvals_approve.htm" target="_blank">https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_process_approvals_approve.htm</a>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e54 ">10</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e57 ">Get Documents for eSign with
              contract</td>

            <td data-label="Method Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e60 ">GET</td>

            <td data-label="API Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e63 ">&lt;your domain
              URL&gt;/services/data/{API
              version}/connect/e-sign/documents?sourceObjectId=${contractId}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e66 ">
              <p>To view the list
                of documents that are associated with a contract that you
                want to send for e-signature. </p>
              <p style="margin-bottom:0;"> The
                document details are mandatory to send for e-signature. You
                can customize the document list using a custom Apex class.
                The apex class details must be added in the Electronic
                Signature Configuration.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e54 ">11</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e57 ">Get Recipients</td>

            <td data-label="Method Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e60 ">GET</td>

            <td data-label="API Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e63 ">&lt;your domain
              URL&gt;/services/data/{API
              version}/connect/e-sign/recipients?recipientSelector=ESignContactList&amp;sourceObjectId={$contractId}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e66 ">
              <p>To view a list
                of document recipients.</p>
              <p style="margin-bottom:0;"> The
                recipient details are mandatory to send for e-signature. You
                can customize the recipient list using a custom Apex class.
                The apex class details must be added in the Electronic
                Signature Configuration.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e54 ">12</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e57 ">Get Notification settings</td>

            <td data-label="Method Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e60 ">GET</td>

            <td data-label="API Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e63 ">&lt;your domain
              URL&gt;/services/data/{API
              version}/connect/e-sign/notification-settings?sourceObjectId={$contractId}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e66 ">To view reminder and expiration
              notification settings.Note: The notification details are
              mandatory to send for e-signature.</td>

          </tr>
          <tr class="">
            <td data-label="API Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e54 ">13</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e57 ">Get Signer Roles</td>

            <td data-label="Method Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e60 ">GET</td>

            <td data-label="API Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e63 ">&lt;your domain
              URL&gt;/services/data/{API
              version}/connect/e-sign/signer-roles</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e66 ">
              <p>To view the list
                of signers who signs and adds data to form fields on the
                documents in the envelope.</p>
              <p style="margin-bottom:0;">The
                signer details are mandatory to send for
                e-signature.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e54 ">14</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e57 ">Send For E-Sign (Execute
              Action)</td>

            <td data-label="Method Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e60 ">PATCH</td>

            <td data-label="API Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e63 ">&lt;your domain
              URL&gt;/services/data/{API
              version}/connect/clm/contract/${contractid}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e66 ">
              <p>To enable a new
                DocuSign transaction using Send Envelope API.</p>
              <div>
                <p>The action api must cover the following
                  parameters:</p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "actionApiName": "sendForESign",
  "actionData":
  {
  "requestBody": &lt;Request Body for E-Signature&gt;  }
}
</code></pre>
              </div>
              <div>
                <p>Sample Request Body.
                  You must convert JSON details to String and add it in the
                  above request
                  body.</p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
    "vendor": "Docusign",
    "emailSettings": {
        "emailSubject": "&lt;EMail Subject&gt;",
        "emailBody": "&lt;EMail Body&gt;"
    },
    "documents": [{
        "fileExtension": "&lt;Ex:docx&gt;",
        "name": "&lt;File name to be sent for ESign EX:Test.docx&gt;",
        "sourceId": "&lt;Document Content Id of the file to be sent for ESign&gt;",
        "sourceType": "Content",
        "documentId": "1"
    }],
    "recipients": {
        "signers": [{
            "name": "&lt;Signer Name&gt;",
            "email": "abc@example.com", 
            "recipientId": "1",
            "routingNumber": 1,
            "recipientType": "signer",
            "recipientLocale": "EN",
            "signerRole": 1,
            "routingOrder": 1
        }],
         "inPersonSigners": [{
            "name": "&lt;Host Name&gt;",
            "email": "xyz@example.com", 
            "recipientId": "2",
            "routingNumber": 2,
            "parentSignerName":"&lt;Name of the In Person Signer&gt;",
            "recipientType": "inPersonSigner",
            "recipientLocale": "EN",
            "signerRole": 2,
            "routingOrder": 2
        }],
         "carbonCopies": [{
            "name": "&lt;Carbon Copy Recipient Name&gt;",
            "email": "test@example.com", 
            "recipientId": "3",
            "routingNumber": 2,
            "recipientType": "carbonCopy",
            "recipientLocale": "EN",
            "routingOrder": 2
        }]
    },
    "notificationSettings": {
        "useAccountDefaults": false,
        "reminders": {
            "reminderFrequency": "1",
            "reminderDelay": "2",
            "reminderEnabled": false
        },
        "expirations": {
            "expireWarn": "1",
            "expireAfter": "5",
            "expireEnabled": false
        }
    }
}
</code></pre>
              </div>
              <p style="margin-bottom:0;">actionData is a
                stringified JSON containing document, recipeint, signer
                roler, and notification settings.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e54 ">15</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e57 ">Update Envelope Status</td>

            <td data-label="Method Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e60 ">PATCH</td>

            <td data-label="API Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e63 ">&lt;your domain
              URL&gt;/services/data/{API
              version}/connect/clm/contract/${contractid}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e66 ">
              <div>
                <p>To send an ad
                  hoc request to DocuSign to update the envelope status. Once
                  the signer has signed the document, you can call the Update
                  Envelope
                  API.</p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "actionApiName": "updateEnvelopeStatus"
}
</code></pre>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e54 ">16</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e57 ">
              <p style="margin-bottom:0;">Activate
                Contract (Execute Action)</p>
            </td>

            <td data-label="Method Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e60 ">PATCH</td>

            <td data-label="API Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e63 ">&lt;your domain
              URL&gt;/services/data/{API
              version}/connect/clm/contract/${contractid}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e66 ">
              <p>To activate the
                contract.</p>
              <div>
                <p>Use the API to activate
                  the
                  contract.</p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
    "actionApiName" : "activateContract"
}
</code></pre>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="API Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e54 ">17</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e57 ">Terminate Contract</td>

            <td data-label="Method Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e60 ">PATCH</td>

            <td data-label="API Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e63 ">&lt;your org
              details&gt;/services/data/{API
              version}/connect/clm/contract/${contractid}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62443e66 ">
              <div>
                <p>To terminate the
                  contract.</p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
    "actionApiName" : "terminateContract"
}
</code></pre>
              </div>
            </td>

          </tr>
        </tbody>
      </table>

## Additional APIs

   
| Scenario | Method Type | API Path | Description |
| --- | --- | --- | --- |
| Get List of Contract Document Versions | GET | <your domain URL>/services/data/{API version}/connect/clm/contract/<contractid>/contract-document-version | To view the list of contract document version that are already available in the contract. |
| Get SpecificContract Document Version | GET | <your domain URL>/services/data/{API version}/connect/clm/contract/{ContractId}/contract-document-version?contractDocumentVersionId={ContractDocumentVersionId} | To view a specific contract document version that is already available in the contract. |