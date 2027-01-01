---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92de3ef23d7bda63da526a827159b099f9166b4c09191d4f81541ed317bb7ca9
title: updateEnvelope Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_updateenvelope_method_372628.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_updateenvelope_method_372628.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a95e1f9dde2a239426172bb7b409dc7c40dc9127c9920d1d038788048de182d6
description: This method lets you query for updates to an envelope/envelopes in intervals under 15 minutes. A scheduled job periodically polls DocuSign for updates made on all the envelopes sent and persists them on the organization’s envelope and recipient objects. These scheduled jobs can be set to poll at a minimum of only 15 minute intervals. To set shorter intervals for polling, use this method.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# updateEnvelope Method

This method lets you query for updates to an envelope/envelopes in intervals under 15 minutes. A scheduled job periodically polls DocuSign for updates made on all the envelopes sent and persists them on the organization’s envelope and recipient objects. These scheduled jobs can be set to poll at a minimum of only 15 minute intervals. To set shorter intervals for polling, use this method.

## Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46978e38">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46978e44">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d46978e38 ">
              <p style="margin-bottom:0;">
                <code>objectId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46978e44 ">
              <p style="margin-bottom:0;">The ID of the parent object whose associated envelopes will be
                polled for updates. The parent object could be Order, Opportunity,
                Quote, or other objects configured for generic DocuSign
                use.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Request Body

```
// initialize the parameters
String methodName = 'updateEnvelope';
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46978e105">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46978e111">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d46978e105 ">
              <p style="margin-bottom:0;">
                <code>parentId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46978e111 ">
              <p style="margin-bottom:0;">The ID of the parent object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d46978e105 ">
              <p style="margin-bottom:0;">
                <code>totalEnvelopesToBeUpdated</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46978e111 ">
              <p style="margin-bottom:0;">The total number of envelopes to be updated.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d46978e105 ">
              <p style="margin-bottom:0;">
                <code>totalEnvelopesUpdated</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46978e111 ">
              <p style="margin-bottom:0;">The actual count of envelopes updated.</p>
            </td>

          </tr>
        </tbody>
      </table>