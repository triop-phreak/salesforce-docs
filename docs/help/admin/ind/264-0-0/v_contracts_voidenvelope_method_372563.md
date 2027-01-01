---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9afaa3aa9e85f0535ff3a201712a18cc8ef7d642e3696195f38990cbf5e7a87f
title: voidEnvelope Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_voidenvelope_method_372563.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_voidenvelope_method_372563.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f455112beec5394aa3b8380ca9d62392305bf83dc166a8be4cc94689bbd192e3
description: You can use this method to expire or void an envelope in DocuSign that has had no action taken on it. This method manually expires an envelope/envelopes associated with an object.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# voidEnvelope Method

You can use this method to expire or void an envelope in DocuSign that has had no action taken on it. This method manually expires an envelope/envelopes associated with an object.

## Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94126e38">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94126e44">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d94126e38 ">
              <p style="margin-bottom:0;">
                <code>objectId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94126e44 ">
              <p style="margin-bottom:0;">The ID of the parent object whose associated envelopes will be
                voided. The parent object could be Order, Opportunity, Quote, or other
                objects configured for generic DocuSign use.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d94126e38 ">
              <p style="margin-bottom:0;">
                <code>voidedReason</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94126e44 ">
              <p style="margin-bottom:0;">This is an optional parameter that contains the reason the
                envelope is being voided. If not specified, the default reason defined
                in <code>Label.GenericDocuSignDefaultVoidedReason</code> is
                used.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d94126e38 ">
              <p style="margin-bottom:0;">
                <code>senderEmail</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94126e44 ">
              <p style="margin-bottom:0;">This is an optional parameter and refers to the email of the
                user who initiated the voiding. If not specified, an empty string is
                used.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Request Body

```
// initialize the parameters
String methodName = 'voidEnvelope';
Map<String, Object> inputMap = new Map<String, Object>();
Map<String, Object> outputMap = new Map<String, Object>();
Map<String, Object> optionsMap = new Map<String, Object>();

// initialize required parameter
inputMap.put('parentId', 0Q00b000000uQ6kCAE);

// no options

// instantiate the generic api
VlocityOpenInterface2 voi = new GenericDocuSignIntegrationService();

// invoke the method
voi.invokeMethod(methodName, inputMap, outputMap, optionsMap);

// log result
System.debug('outputMap: ' + JSON.serialize(outputMap));
```

## Response Body

If the method is successfully executed, the response body contains `result`, a map containing the following key-value pairs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94126e144">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94126e150">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d94126e144 ">
              <p style="margin-bottom:0;">
                <code>parentId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94126e150 ">
              <p style="margin-bottom:0;">The ID of the parent object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d94126e144 ">
              <p style="margin-bottom:0;">
                <code>totalEnvelopesToBeVoided</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94126e150 ">
              <p style="margin-bottom:0;">The total number of envelopes to be voided.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d94126e144 ">
              <p style="margin-bottom:0;">
                <code>totalEnvelopesVoided</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94126e150 ">
              <p style="margin-bottom:0;">The actual count of envelopes voided.</p>
            </td>

          </tr>
        </tbody>
      </table>