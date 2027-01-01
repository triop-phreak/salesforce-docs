---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9222080593b60177194924a3e5af4ad80a8810e4cf0b103408a81d42cf6213a7
title: Generic DocuSign API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_generic_docusign_api_372005.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_generic_docusign_api_372005.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84f1228ff8a45f5f70f3da3747348dcdb3ea431eabc3f796122c4e0f286bf3a3
description: You can use the Generic DocuSign API to send one or more generated documents for eSignature. Your generated documents can be associated with either standard or custom objects.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Generic DocuSign API

You can use the Generic DocuSign API to send one or more generated documents for eSignature. Your generated documents can be associated with either standard or custom objects.

The standard objects supported are Order, Opportunity, and Quote. To customize it to support other objects, see the instructions in [Set Up Generic Documents For DocuSign eSignature for Custom Objects](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_generic_documents_for_docusign_esignature_for_custom_objects_371350.htm&release=264.0.0&type=5 "You can send documents generated from custom objects for eSignature through DocuSign.").

## Overview

Before you begin, make sure that you have already set up the Contract DocuSign configuration. The Generic DocuSign API uses some of the same configurations as the Contract DocuSign. To set up the Contract DocuSign configuration, see the instructions in [Setting Up DocuSign Integration](https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_up_docusign_integration_370804.htm&release=264.0.0&type=5 "Vlocity CLM uses DocuSign to support eSignatures. Using DocuSign, you can:").

You can then invoke the API and use it to implement different functionalities.

## Invoke the API

You can use this API to implement a functionality in any one of the following:

- Apex with a custom class
- an Omniscript
- an Integration Procedure

## Apex Custom Class

To use the API with an Apex custom class, follow this structure for invoking methods:

```
// initialize the parameters
String methodName = '[name method to invoke]';
Map<String, Object> inputMap = new Map<String, Object>();
Map<String, Object> outputMap = new Map<String, Object>();
Map<String, Object> optionsMap = new Map<String, Object>();

// setup input parameters for the method to be invoked
inputMap.put('[expected parameter 1]', [parameter value 1]);
inputMap.put('[expected parameter n]', [parameter value n]);

// setup options parameters for the method to be invoked
optionsMap.put('[optional parameter 1]', [parameter value 1]);
optionsMap.put('[optional parameter n]', [parameter value n]);

// instantiate the generic api
VlocityOpenInterface2 voi = new GenericDocuSignIntegrationService();

// invoke the method
voi.invokeMethod(methodName, inputMap, outputMap, optionsMap);

// log result
System.debug('outputMap: ' + JSON.serialize(outputMap));
```

## Omniscript

To use the API in an Omniscript, set up a Remote Action with the following parameters:

In the **Remote Properties** section:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134202e122">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">Remote Class</strong>
              </p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134202e131">
              <p style="margin-bottom:0;">GenericDocuSignIntegrationService</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Remote Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e122 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">Remote Method</strong>
              </p>
            </td>

            <td data-label="GenericDocuSignIntegrationService" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e131 ">
              <p style="margin-bottom:0;">Any method supported by the API, for example, sendEnvelope, getRecipients, getDocuments</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e122 ">
              <p style="margin-bottom:0;"><strong class="uicontrol">Extra Payload</strong> &gt; <strong class="uicontrol">Key</strong>
              </p>
            </td>

            <td data-label="GenericDocuSignIntegrationService" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e131 ">
              <p style="margin-bottom:0;">envelope</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e122 ">
              <p style="margin-bottom:0;"><strong class="uicontrol">Extra Payload</strong> &gt; <strong class="uicontrol">Value</strong>
              </p>
            </td>

            <td data-label="GenericDocuSignIntegrationService" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e131 ">
              <p style="margin-bottom:0;">The Omniscript parameter defined to contain the expected envelope structure. This is a JSON String that follows the expected Generic DocuSign envelope structure.</p>
            </td>

          </tr>
        </tbody>
      </table>

![The Generic DocuSign Send Envelope Omniscript in the Omniscript Designer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/invoke_via_omniscript_.png)

## Integration Procedure

To use this API in an integration procedure, you must define a Remote Action in it. Set the following fields to define the Remote Action:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134202e231">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">Remote Class</strong>
              </p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134202e240">
              <p style="margin-bottom:0;">GenericDocuSignIntegrationService</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Remote Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e231 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">Remote Method</strong>
              </p>
            </td>

            <td data-label="GenericDocuSignIntegrationService" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e240 ">
              <p style="margin-bottom:0;">Any method supported by the API, for example, sendEnvelope, getRecipients, getDocuments</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e231 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">Send Only Additional Input</strong>
              </p>
            </td>

            <td data-label="GenericDocuSignIntegrationService" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e240 ">
              <p style="margin-bottom:0;">Select this to ensure unnecessary IP inputs are not sent</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e231 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">Additional Input</strong>
              </p>
            </td>

            <td data-label="GenericDocuSignIntegrationService" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e240 ">
              <p>envelope</p>
              <p style="margin-bottom:0;">%envelopeToSend%, the variable containing the Generic DocuSign envelope structure</p>
            </td>

          </tr>
        </tbody>
      </table>

## Implement Functionality

The API implementing class is `GenericDocuSignIntegrationService`. To access the API, call `invokeMethod` along with the following parameters.

```
global with sharing class GenericDocuSignIntegrationService 
    implements VlocityOpenInterface2
{
  ...
  ...
  Object invokeMethod(
      String methodName,
      Map<String, Object> inputMap,
      Map<String, Object> outputMap,
      Map<String, Object> optionsMap)
  {
    ...
    ...
  }
  ...
  ...
}
```

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134202e350">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134202e356">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e350 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">methodName</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e356 ">
              <p style="margin-bottom:0;">The method you want to call.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e350 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">inputMap</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e356 ">
              <p style="margin-bottom:0;">Map instance that contains the parameter(s) required by the invoked method to execute properly. If you do not submit the required parameter(s), the invoked method throws an exception.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e350 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">outputMap</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e356 ">
              <p style="margin-bottom:0;">Map instance where the execution results are stored.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e350 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">optionsMap</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e356 ">
              <p style="margin-bottom:0;">Map instance where additional execution options can be stored.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

Map parameters may be empty but cannot be null when passed.

## Methods

The following methods let you view documents, recipients, notification settings, and work with envelopes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Methods for functionality">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134202e473">
              <p style="margin-bottom:0;">Method</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134202e479">
              <p style="margin-bottom:0;">Description</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134202e485">
              <p style="margin-bottom:0;">Link</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e473 ">
              <p style="margin-bottom:0;">
                <code>getRecipients</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e479 ">
              <p style="margin-bottom:0;">Use this method to view a list of document recipients.</p>
            </td>

            <td data-label="Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e485 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_getrecipients_method_372395.htm&amp;release=264.0.0&amp;type=5" title="This method delegates the task, by default, to the Vlocity Open Interface (VOI) class DefaultDocuSignRecipientSelector that queries from the Contact object and returns a list of recipients.">Method Details</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e473 ">
              <p style="margin-bottom:0;">
                <code>getDocuments</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e479 ">
              <p style="margin-bottom:0;">Use this method to view a list of documents sent for eSignature.</p>
            </td>

            <td data-label="Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e485 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_getdocuments_method_372436.htm&amp;release=264.0.0&amp;type=5" title="This method delegates the task, by default, to the VOI class DefaultDocuSignDocumentSelector that queries from both the ContentVersion and Attachment objects. The class expects an input parameter objectId that refers to the object whose documents are to be fetched.">Method Details</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e473 ">
              <p style="margin-bottom:0;">
                <code>getNotificationSettings</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e479 ">
              <p style="margin-bottom:0;">Use this method to view reminder and expiration notification settings.</p>
            </td>

            <td data-label="Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e485 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_getnotificationsettings_method_372478.htm&amp;release=264.0.0&amp;type=5" title="This method returns reminder and expiration notification settings for a specific standard (Order, Opportunity, and Quote) or custom object configured to use the generic DocuSign feature.">Method Details</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e473 ">
              <p style="margin-bottom:0;">
                <code>sendEnvelope</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e479 ">
              <p style="margin-bottom:0;">Use this method to enable a new DocuSign transaction.</p>
            </td>

            <td data-label="Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e485 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_sendenvelope_method_372507.htm&amp;release=264.0.0&amp;type=5" title="This method enables a new DocuSign transaction. When a contract document is available to send for eSignature, the org can programmatically send it to DocuSign. Vlocity CLM notifies the recipients and can include a message. You can configure who the recipients are, where in the contract they sign, and label and other text used.">Method Details</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e473 ">
              <p style="margin-bottom:0;">
                <code>voidEnvelope</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e479 ">
              <p style="margin-bottom:0;">Use this method to expire or void envelopes associated with an object.</p>
            </td>

            <td data-label="Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e485 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_voidenvelope_method_372563.htm&amp;release=264.0.0&amp;type=5" title="You can use this method to expire or void an envelope in DocuSign that has had no action taken on it. This method manually expires an envelope/envelopes associated with an object.">Method Details</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e473 ">
              <p style="margin-bottom:0;">
                <code>updateEnvelope</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e479 ">
              <p style="margin-bottom:0;">Use this method to send an ad hoc request to DocuSign to update the envelope status.</p>
            </td>

            <td data-label="Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e485 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_updateenvelope_method_372628.htm&amp;release=264.0.0&amp;type=5" title="This method lets you query for updates to an envelope/envelopes in intervals under 15 minutes. A scheduled job periodically polls DocuSign for updates made on all the envelopes sent and persists them on the organization’s envelope and recipient objects. These scheduled jobs can be set to poll at a minimum of only 15 minute intervals. To set shorter intervals for polling, use this method.">Method Details</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Checks for Successful Execution

When the invoked method executes successfully, the `outputMap` parameter contains the following properties:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134202e716">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134202e722">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e716 ">
              <p style="margin-bottom:0;">
                <code>success</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e722 ">
              <p style="margin-bottom:0;">Boolean property set to <code>true</code> indicating that the method successfully completed execution.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e716 ">
              <p>
                <code>[property 1]</code>
              </p>
              <p>
                <code>...</code>
              </p>
              <p style="margin-bottom:0;">
                <code>[property n]</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e722 ">
              <p style="margin-bottom:0;">One or more key-value pairs set by the invoked method as return values.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Checks for Errors

When the invoked method does not execute successfully, the `outputMap` parameter contains the following information:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134202e808">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134202e814">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e808 ">
              <p style="margin-bottom:0;">
                <code>success</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e814 ">
              <p style="margin-bottom:0;">Boolean property set to <code>false</code> indicating that the method did not execute successfully.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e808 ">
              <p style="margin-bottom:0;">
                <code>error</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e814 ">
              <p style="margin-bottom:0;">String property set to the specific exception that occurred, for example, <code>RequiredParameterNotFoundException</code> or <code>RequiredParameterNullOrEmptyException</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e808 ">
              <p style="margin-bottom:0;">
                <code>message</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e814 ">
              <p style="margin-bottom:0;">A message describing the nature of the exception encountered.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Supported JSON Envelope Structure

The JSON envelope structure below specifies the different properties that can be used in defining a DocuSign envelope.

You can use it as a JSON string or as a Map of objects which can be submitted as parameter when invoking the sendEnvelope method of the Generic DocuSign API.

```
{
	"parentId": "",
	"emailSubject": "",
	"emailBody": "",
	"recipients": {
		"signers": [{
				"name": "",
				"email": "",
				"routingOrder": "",
				"recipientId": "",
				"signerRole": "",
				"emailNotification": {
					"emailSubject": "",
					"emailBody": "",
					"supportedLanguage": ""
				}
			},
			...
		],
		"inPersonSigners": [{
				"name": "",
				"email": "",
				"routingOrder": "",
				"recipientId": "",
				"signerRole": "",
				"signerName": ""
				"emailNotification": {
					"emailSubject": "",
					"emailBody": "",
					"supportedLanguage": ""
				}
			},
			...
		],
		"certifiedDeliveries": [{
				"name": "",
				"email": "",
				"routingOrder": "",
				"recipientId": "",
				"signerRole": "",
				"emailNotification": {
					"emailSubject": "",
					"emailBody": "",
					"supportedLanguage": ""
				}
			},
			...
		],
		"carbonCopies": [{
				"name": "",
				"email": "",
				"routingOrder": "",
				"recipientId": "",
				"signerRole": "",
				"emailNotification": {
					"emailSubject": "",
					"emailBody": "",
					"supportedLanguage": ""
				}
			},
			...
		]
	},
	"documents": [{
			"name": "",
			"sourceId": "",
			"fileExtension": "",
			"sourceType": "",
			"documentId": ""
		},
		...
	]
	"notification": {
		"useAccountDefaults": "",
		"reminders": {
			"reminderEnabled": "",
			"reminderDelay": "",
			"reminderFrequency": ""
		},
		"expirations": {
			"expireEnabled": "",
			"expireAfter": "",
			"expireWarn": ""
		}
	}
}
```

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134202e915">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134202e921">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e915 ">
              <p style="margin-bottom:0;">parentId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e921 ">
              <p style="margin-bottom:0;">id of the parent object [ Quote | Order | Opportunity | others ]</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e915 ">
              <p style="margin-bottom:0;">emailSubject</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e921 ">
              <p style="margin-bottom:0;">subject of the email that will be sent to all recipients</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e915 ">
              <p style="margin-bottom:0;">emailBody</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e921 ">
              <p style="margin-bottom:0;">email message sent to all recipients</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e915 ">
              <p style="margin-bottom:0;">recipients</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e921 ">
              <p style="margin-bottom:0;">map of different recipients</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e915 ">
              <p style="margin-bottom:0;">signers</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e921 ">
              <p style="margin-bottom:0;">array of signer recipients</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e915 ">
              <p>-name</p>
              <p>-email</p>
              <p>-routingOrder</p>
              <p>-recipientId</p>
              <p>-signerRole</p>
              <p style="margin-bottom:0;">-accessCode (optional)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e921 ">
              <p>-name of the recipient</p>
              <p>-email address of the recipient</p>
              <p>-specifies the routing order of the recipient in the envelope</p>
              <p>-unique id used by the tab element to indicate which recipient to</p>
              <p>-indicates the index or order of the signer in the signature tabs</p>
              <p style="margin-bottom:0;">-specifies the access code a recipient has to enter to validate identity</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e915 ">
              <p style="margin-bottom:0;">emailNotification(optional)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e921 ">
              <p style="margin-bottom:0;">complex type that has information for setting the language for the recipients email information (if provided for one recipient it overrides the emailSubject and emailBody, also you must provide emailNotification for all recipients)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e915 ">
              <p>-emailSubject</p>
              <p>-emailBody</p>
              <p style="margin-bottom:0;">-supportedLanguage</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e921 ">
              <p>-email subject</p>
              <p>-email message sent to recipient</p>
              <p style="margin-bottom:0;">-simple type supported language: en, fr, ja, ko, ...</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e915 ">
              <p style="margin-bottom:0;">documents</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e921 ">
              <p style="margin-bottom:0;">array of documents to send</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e915 ">
              <p>-name</p>
              <p>-sourceId</p>
              <p>-fileExtension</p>
              <p>-sourceType</p>
              <p style="margin-bottom:0;">-documentId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e921 ">
              <p>-name of the document</p>
              <p>-object id of the document</p>
              <p>-file extension type [ DOCX | PDF ]</p>
              <p>-object type of the document object [Attachment | Content (for ContentVersion)]</p>
              <p style="margin-bottom:0;">-unique identifier for the document; assign simple numbers (1, 2, 3, …) as value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e915 ">
              <p style="margin-bottom:0;">notification</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e921 ">
              <p style="margin-bottom:0;">optional notification settings</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e915 ">
              <p style="margin-bottom:0;">useAccountDefaults</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e921 ">
              <p style="margin-bottom:0;">indicates whether or not the Account defaults for notifications should be used by the envelope [ true | false ]</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e915 ">
              <p style="margin-bottom:0;">reminders</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e921 ">
              <p style="margin-bottom:0;">reminder settings</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e915 ">
              <p>-reminderEnabled</p>
              <p>-reminderDelay</p>
              <p style="margin-bottom:0;">-reminderFrequency</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e921 ">
              <p>-indicates whether or not a reminder is sent</p>
              <p>-an integer specifying the number of days after the recipient receives the envelope that reminder emails are sent to the recipient</p>
              <p style="margin-bottom:0;">-an integer specifying the interval in days between reminder emails</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e915 ">
              <p style="margin-bottom:0;">expirations</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e921 ">
              <p style="margin-bottom:0;">expiration settings</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e915 ">
              <p>-expireEnabled</p>
              <p>-expireAfter</p>
              <p style="margin-bottom:0;">-expireWarn</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134202e921 ">
              <p>-indicates whether or not the envelope is no longer available for signing after the specified number of days after it was sent</p>
              <p>-integer specifying the number of days that a sent envelope remains active before it expires</p>
              <p style="margin-bottom:0;">-integer that specifying the number of days before the envelope expires that an expiration warning email is sent to the recipient; if set to 0 (zero), no warning email is sent</p>
            </td>

          </tr>
        </tbody>
      </table>

## Sample Invocation Using JSON Envelope Structure

```
String envelopeJson = '{"parentId":"0Q06g000000F0aLCAS","recipients":{"signers":[{"name":"Test 01","email":"vlocity_test01@yopmail.com","routingOrder":"1","recipientId":"1","signerRole":"1","emailNotification":{"emailSubject":"Test","emailBody":"Test Body","supportedLanguage":"en"}}]},"documents":[{"name":"test.pdf","sourceId":"0686g000009B5ftAAC","fileExtension":"PDF","sourceType":"Content","documentId":"1"}]}';

Map < String, Object > input = new Map < String, Object > ();
Map < String, Object > output = new Map < String, Object > ();
Map < String, Object > options = new Map < String, Object > ();

input.put('envelope', envelopeJson);

// instantiate the generic api
VlocityOpenInterface2 voi = new GenericDocuSignIntegrationService();

// invoke the method
voi.invokeMethod('sendEnvelope', input, output, options);

// log result
System.debug('outputMap: ' + JSON.serialize(output));
```

- **[getRecipients Method](https://help.salesforce.com/s/articleView?id=ind.v_contracts_getrecipients_method_372395.htm&release=264.0.0&type=5)**  
    This method delegates the task, by default, to the Vlocity Open Interface (VOI) class `DefaultDocuSignRecipientSelector` that queries from the Contact object and returns a list of recipients.
- **[getDocuments Method](https://help.salesforce.com/s/articleView?id=ind.v_contracts_getdocuments_method_372436.htm&release=264.0.0&type=5)**  
    This method delegates the task, by default, to the VOI class `DefaultDocuSignDocumentSelector` that queries from both the ContentVersion and Attachment objects. The class expects an input parameter `objectId` that refers to the object whose documents are to be fetched.
- **[getNotificationSettings Method](https://help.salesforce.com/s/articleView?id=ind.v_contracts_getnotificationsettings_method_372478.htm&release=264.0.0&type=5)**  
    This method returns reminder and expiration notification settings for a specific standard (Order, Opportunity, and Quote) or custom object configured to use the generic DocuSign feature.
- **[sendEnvelope Method](https://help.salesforce.com/s/articleView?id=ind.v_contracts_sendenvelope_method_372507.htm&release=264.0.0&type=5)**  
    This method enables a new DocuSign transaction. When a contract document is available to send for eSignature, the org can programmatically send it to DocuSign. Vlocity CLM notifies the recipients and can include a message. You can configure who the recipients are, where in the contract they sign, and label and other text used.
- **[voidEnvelope Method](https://help.salesforce.com/s/articleView?id=ind.v_contracts_voidenvelope_method_372563.htm&release=264.0.0&type=5)**  
    You can use this method to expire or void an envelope in DocuSign that has had no action taken on it. This method manually expires an envelope/envelopes associated with an object.
- **[updateEnvelope Method](https://help.salesforce.com/s/articleView?id=ind.v_contracts_updateenvelope_method_372628.htm&release=264.0.0&type=5)**  
    This method lets you query for updates to an envelope/envelopes in intervals under 15 minutes. A scheduled job periodically polls DocuSign for updates made on all the envelopes sent and persists them on the organization’s envelope and recipient objects. These scheduled jobs can be set to poll at a minimum of only 15 minute intervals. To set shorter intervals for polling, use this method.