---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23a52820f046d95717358f95f773258196a8ac6fed3a51312e8b9deb3fbd119f
title: sendEnvelope Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_sendenvelope_method_372507.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_sendenvelope_method_372507.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18f4010b838546b7e0e670cb53ebdeca210b461112b18387640f17496de8f507
description: This method enables a new DocuSign transaction. When a contract document is available to send for eSignature, the org can programmatically send it to DocuSign. Vlocity CLM notifies the recipients and can include a message. You can configure who the recipients are, where in the contract they sign, and label and other text used.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# sendEnvelope Method

This method enables a new DocuSign transaction. When a contract document is available to send for eSignature, the org can programmatically send it to DocuSign. Vlocity CLM notifies the recipients and can include a message. You can configure who the recipients are, where in the contract they sign, and label and other text used.

## Parameters

The envelope object requires the following properties to be set up:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20845e41">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20845e47">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d20845e41 ">
              <p style="margin-bottom:0;">
                <code>envelope</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20845e47 ">
              <p>This contains information used in creating the expected envelope
                structure that DocuSign expects.</p>
              <p style="margin-bottom:0;">Supported formats are
                Map&lt;String, Object&gt;, String in JSON format,
                andGenericDocuSignObject.Envelope object</p>
            </td>

          </tr>
        </tbody>
      </table>

- parentId
- document
- recipients

## Request Body

```
// initialize the parameters
Map<String, Object> input = new Map<String, Object>();
Map<String, Object> output = new Map<String, Object>();
Map<String, Object> options = new Map<String, Object>();

// create document to be sent
Map<String, Object> document01 = new Map<String, Object>();
document01.put('name', 'TXU.pdf');
document01.put('sourceId', '0686g000009B5ftAAC');
document01.put('fileExtension', 'PDF');
document01.put('sourceType', 'Content');
document01.put('documentId', '1');

// add document(s) to be sent 
List<Map<String, Object>> documents = new List<Map<String, Object>>();
documents.add(document01);
//can send multiple documents, if needed
//documents.add(document02);

// create signer
Map<String, Object> signer01 = new Map<String, Object>();
signer01.put('name', 'vlocity_test01');
signer01.put('email', 'vlocity_test01@yopmail.com');
signer01.put('routingOrder', '1');
signer01.put('recipientId', '1');
signer01.put('signerRole', '1');

// add signers
List<Map<String, Object>> signers = new List<Map<String, Object>>();
signers.add(signer01);
//can add multiple signers, if needed
//signers.add(signer02);

// setup signers
Map<String, Object> recipients = new Map<String, Object>();
recipients.put('signers', signers);

// create envelope
Map<String, Object> envelope = new Map<String, Object>();
envelope.put('parentId', '0Q06g000000F0aLCAS');
envelope.put('emailSubject', 'Test Email');
envelope.put('emailBody', 'Email Body');
envelope.put('recipients', recipients);
envelope.put('documents', documents);

// set envelope as input parameter
input.put('envelope', envelope);

// instantiate the generic api
VlocityOpenInterface2 voi = new GenericDocuSignIntegrationService();

// invoke the method
voi.invokeMethod('sendEnvelope', input, output, options);

// log result
System.debug('outputMap: ' + JSON.serialize(output));   
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

Refer to the Supported JSON Envelope Structure for other properties that can be set and their descriptions.

## Response Body

If the method is successfully executed, the response body contains:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20845e135">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20845e141">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d20845e135 ">
              <p style="margin-bottom:0;">
                <code>envelopeId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20845e141 ">
              <p style="margin-bottom:0;">The envelope identifier assigned by DocuSign for the specific
                envelope that was sent.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d20845e135 ">
              <p style="margin-bottom:0;">
                <code>envelopeStatus</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20845e141 ">
              <p style="margin-bottom:0;">The status set by DocuSign for the specific envelope that was
                sent.</p>
            </td>

          </tr>
        </tbody>
      </table>