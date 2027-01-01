---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 685ed78de839ecf435b3036ecadc31b2b685551a243d6dc4f42b0a77614699f3
title: getDocuments Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_getdocuments_method_372436.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_getdocuments_method_372436.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3c2e2820c66b0be6a18437d308285f04e37710b471676063985ab9544106e56
description: This method delegates the task, by default, to the VOI class DefaultDocuSignDocumentSelector that queries from both the ContentVersion and Attachment objects. The class expects an input parameter objectId that refers to the object whose documents are to be fetched.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# getDocuments Method

This method delegates the task, by default, to the VOI class `DefaultDocuSignDocumentSelector` that queries from both the ContentVersion and Attachment objects. The class expects an input parameter `objectId` that refers to the object whose documents are to be fetched.

However, if you have already defined a custom class implementation setting for `DocuSignDocumentSelector`, the task is delegated to that class instead.

## Parameters

Required parameters depend on the implementing class.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92249e56">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92249e62">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d92249e56 ">
              <p style="margin-bottom:0;">
                <code>documentSelector</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92249e62 ">
              <p>This is an optional parameter that specifies which VOI class
                will be executed. Use this when you want to define a class other than
                the default class or the one already defined for
                <code>DocuSignDocumentSelector</code>.
              </p>
              <p style="margin-bottom:0;">If the value
                refers to a class that does not exist,
                <code>DefaultDocuSignDocumentSelector</code> will be used
                instead.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Request Body

Using default or custom class implementation (if custom class is defined and no `documentSelector` is submitted)

```
// initialize the parameters
String methodName = 'getDocuments';
Map<String, Object> inputMap = new Map<String, Object>();
Map<String, Object> outputMap = new Map<String, Object>();
Map<String, Object> optionsMap = new Map<String, Object>();

// input parameter expected by "DefaultDocuSignDocumentSelector"
inputMap.put('objectId', '[object whose documents are to be fetched]');

// will not use, optional parameter

// instantiate the generic api
VlocityOpenInterface2 voi = new GenericDocuSignIntegrationService();

// invoke the method
voi.invokeMethod(methodName, inputMap, outputMap, optionsMap);

// log result
System.debug('outputMap: ' + JSON.serialize(outputMap));
```

Using a specific implementation. The getDocuments implementing class can define its own input and optional parameters. In the sample below, the implementing class `CustomDocuSignDocumentSelector` expects two input parameters `param1` and `param2`, and an optional parameter `option1`.

```
// initialize the parameters
String methodName = 'getDocuments';
Map<String, Object> inputMap = new Map<String, Object>();
Map<String, Object> outputMap = new Map<String, Object>();
Map<String, Object> optionsMap = new Map<String, Object>();

// specify the input parameters expected by "CustomDocuSignDocumentSelector"
inputMap.put('param1', [param1 value]);
inputMap.put('param2', [param2 value]);

// specify custom class to use
optionsMap.put('documentSelector', 'CustomDocuSignDocumentSelector');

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

If the method is successfully executed, the response body contains `documents`, a list of map containing document details.