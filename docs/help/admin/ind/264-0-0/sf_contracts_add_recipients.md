---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a0e12f68b7884cfcb2e9647cd042b7f937e1e1de958c6a64186e3ae7820f97e
title: Add E-Signature Recipients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_add_recipients.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_add_recipients.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c14f3f8966d38c1bb5b8444215865eca46eb42d6ef865b7f97c6f48015a0bac7
description: The recipients are associated with the contacts. You can add the signers also by using Add Recipient.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Add E-Signature Recipients

The recipients are associated with the contacts. You can add the signers also by using Add Recipient.

On the Add Recipient page, you can add these details:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33344e41">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33344e44">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33344e41 ">Recipient Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33344e44 ">Name of the recipient. Select the name from the list of contacts or add the name manually.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33344e41 ">Recipient Email</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33344e44 ">Email address of the recipient. This is automatically populated if the recipient is selected from the list of contacts. Else, enter the email address manually.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33344e41 ">Recipient Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33344e44 ">
              <p>Roles of DocuSign recipient. Supported recipient types are:</p>
              <ul>
                <li>
                  <p>Signer: Signs and adds data to form fields on the documents in the envelope.</p>
                </li>

                <li>
                  <p>Host in Person: Acts as a signing host in the same physical location as the signer.</p>
                </li>

                <li>
                  <p>Carbon Copy: Gets a copy of the envelope but doesn't need to sign any documents.</p>
                </li>

                <li>
                  <p>Certified Delivery: Receives the signed documents for the envelope to be completed. See <a href="https://developers.docusign.com/docs/esign-rest-api/reference/envelopes/enveloperecipients/" target="_blank">EnvelopeRecipients Resource.</a></p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33344e41 ">Signer Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33344e44 ">Value required is dependent on what you selected as the recipient type. This field is available only for the Host in Person recipient type. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33344e41 ">Signer Role</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33344e44 ">Determines the signer token that gets filled by their signature in the document. Not needed if you select Certified Delivery or Carbon Copy. Signer roles are defined in the electronic signature config entity.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33344e41 ">Access Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33344e44 ">Passcode that the recipient must use to access the document.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33344e41 ">Routing Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33344e44 ">Defines the sequence in which DocuSign sends the document for signing.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33344e41 ">Recipient Locale</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33344e44 ">Defines the language for the recipient's email.</td>

          </tr>
        </tbody>
      </table>