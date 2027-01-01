---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e88159f3186f055f17449ccc80f0f826506f8f1a48c37b136849a3655695c53
title: getRecipients Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_getrecipients_method_372395.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_getrecipients_method_372395.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8481e7bdec92e535620f8f3a4a1c6804282e764e21f359aa42fb4d1542aff99
description: This method delegates the task, by default, to the Vlocity Open Interface (VOI) class DefaultDocuSignRecipientSelector that queries from the Contact object and returns a list of recipients.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# getRecipients Method

This method delegates the task, by default, to the Vlocity Open Interface (VOI) class `DefaultDocuSignRecipientSelector` that queries from the Contact object and returns a list of recipients.

However, if you have already defined a custom class implementation setting for `DocuSignRecipientSelector`, the task is delegated to that class instead.

## Parameters

Required parameters depend on the implementing class.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72805e53">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72805e59">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d72805e53 ">
              <p style="margin-bottom:0;">
                <code>documentSelector</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72805e59 ">
              <p>This is an optional parameter that specifies which VOI class
                will be executed. Use this when you want to define a class other than
                the default class or the one already defined for
                <code>DocuSignRecipientSelector</code>.
              </p>
              <p style="margin-bottom:0;">If the value
                refers to a class that does not exist,
                <code>DefaultDocuSignRecipientSelector</code> will be used
                instead.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Request Body

Using the default or custom class implementation (if a custom class is defined and no `recipientSelector` is submitted)

```
// initialize the parameters
String methodName = 'getRecipients';
Map<String, Object> inputMap = new Map<String, Object>();
Map<String, Object> outputMap = new Map<String, Object>();
Map<String, Object> optionsMap = new Map<String, Object>();

// no required parameter

// will not use, optional parameter

// instantiate the generic api
VlocityOpenInterface2 voi = new GenericDocuSignIntegrationService();

// invoke the method
voi.invokeMethod(methodName, inputMap, outputMap, optionsMap);

// log result
System.debug('outputMap: ' + JSON.serialize(outputMap));Using a specific implementation1
```

Using a specific implementation. Any getRecipients implementing class can define its own input and optional parameters. In the example below, the implementing class `CustomDocuSignDocumentSelector` expects two input parameters `param1` and `param2`, and an optional parameter `option1`.

```
// initialize the parameters
String methodName = 'getRecipients';
Map<String, Object> inputMap = new Map<String, Object>();
Map<String, Object> outputMap = new Map<String, Object>();
Map<String, Object> optionsMap = new Map<String, Object>();

// specify the input parameters expected by "CustomDocuSignRecipientSelector"
inputMap.put('param1', [param1 value]);
inputMap.put('param2', [param2 value]);

// specify custom class to use
optionsMap.put('recipientSelector', 'CustomDocuSignRecipientSelector');

// specify the optional parameters expected by "CustomDocuSignDocumentSelector"
optionsMap.put('option1', [option1 value]);

// instantiate the generic api
VlocityOpenInterface2 voi = new GenericDocuSignIntegrationService();

// invoke the method
voi.invokeMethod(methodName, inputMap, outputMap, optionsMap);

// log result
System.debug('outputMap: ' + JSON.serialize(outputMap));
```

## Response Body

If the method is successfully executed, the response body contains `recipients`, a list of map containing recipient details.