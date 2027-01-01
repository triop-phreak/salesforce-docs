---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5e059db29e1aa7f049a33090b9af46e46fa5624ee222f37a193eb9824968a91
title: getNotificationSettings Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_getnotificationsettings_method_372478.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_getnotificationsettings_method_372478.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43ba376a049713c39ebe04f441439a2aa5b007b42851e67909a1400265698568
description: This method returns reminder and expiration notification settings for a specific standard (Order, Opportunity, and Quote) or custom object configured to use the generic DocuSign feature.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# getNotificationSettings Method

This method returns reminder and expiration notification settings for a specific standard (Order, Opportunity, and Quote) or custom object configured to use the generic DocuSign feature.

To configure a custom object, see [Set Up Generic Documents For DocuSign eSignature for Custom Objects](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_generic_documents_for_docusign_esignature_for_custom_objects_371350.htm&release=264.0.0&type=5 "You can send documents generated from custom objects for eSignature through DocuSign.").

## Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16254e41">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16254e46">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d16254e41 ">
              <p style="margin-bottom:0;">
                <code>objectId</code>
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16254e46 ">
              <p style="margin-bottom:0;">The ID of the parent object. The parent object could be Order,
                Opportunity, Quote, or other objects configured for generic DocuSign
                use.</p>
            </td>
          </tr>
        </tbody>
      </table>

## Request Body

Using default or custom class implementation (if custom class is defined and no `documentSelector` is submitted)

```
// initialize the parameters
String methodName = 'getNotificationSettings';
Map<String, Object> inputMap = new Map<String, Object>();
Map<String, Object> outputMap = new Map<String, Object>();
Map<String, Object> optionsMap = new Map<String, Object>();

// initialize required parameter, 
// can be Id of any object configured for generic docusign
Id quoteId = '[existing quoteId]';

// setup input parameters for the method to be invoked
inputMap.put('objectId', quoteId);

// no options

// instantiate the generic api
VlocityOpenInterface2 voi = new GenericDocuSignIntegrationService();

// invoke the method
voi.invokeMethod(methodName, inputMap, outputMap, optionsMap);

// log result
System.debug('outputMap: ' + JSON.serialize(outputMap));
```

## Response Body

If the method is successfully executed, the response body contains `notificationSettings`, a map containing reminder and expiration settings.