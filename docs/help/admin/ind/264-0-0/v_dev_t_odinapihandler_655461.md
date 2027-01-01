---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d5ce948f1e22202c8a85a203b5295977292cf85ef1e81d90fbb997aa5f984a7
title: OdinAPIHandler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_odinapihandler_655461.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_odinapihandler_655461.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b661e6e5a2654b36a2d6094134437797550393405f4073a1f1357497b5b11fcf
description: "The OdinAPIHandler interface calls the OdinStandardAPIHandler implementation and specifies the behavior of the following Cart-Based APIs:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# OdinAPIHandler

The OdinAPIHandler interface calls the OdinStandardAPIHandler implementation and specifies the behavior of the following Cart-Based APIs:

- checkout: Uses OdinAPIHandler's submitOrder method, which queries for data to prepare a request to the order management system, handles the response (Accepted, Rejected, or Provisionally Accepted), and updates the order and order items.
- : Uses OdinAPIHandler's freezeOrder method, which creates a freeze order request to the order management system, handles the response (Freeze Request Accepted or Freeze Request Rejected), and updates the order and order items.
- : Uses OdinAPIHandler's unfreezeOrder method, which creates an unfreeze order request to the order management system, handles the response (Unfreeze Request Accepted), and updates the order and order items. With CME Winter '20 and later releases, unfreezeOrder also supports the Unfreeze Rejected response.

## Namespace

vlocity\_cmt

## Default Implementation

OdinAPIAutoAssetizeHandler

## Other Implementations

OdinStandardAPIHandler

## Usage

The following CPQ implementation classes can call OdinAPIHandler:

- CpqSubmitActionV2
- CpqFreezeOrderActionV2
- CpqUnFreezeActionV2

## Methods

CPQ invokes the custom interface implementation through an invokeMethod() call and one of the following methods:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d304667e139">
              <p style="margin-bottom:0;">Method</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d304667e145">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d304667e139 ">
              <p style="margin-bottom:0;">submitOrder</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d304667e145 ">
              <p>Invoked when an order API call is made.</p>
              <p>This methodName
                is passed in the invokeMethod() call as <code>methodName =
                            'submitOrder'</code>.</p>
              <p style="margin-bottom:0;">The submitOrder() call is not called
                directly.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d304667e139 ">
              <p style="margin-bottom:0;">freezeOrder</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d304667e145 ">
              <p>Invoked when a freeze order call is made.</p>
              <p>This
                methodName is passed in the invokeMethod() call as <code>methodName =
                            'freezeOrder'</code>.</p>
              <p style="margin-bottom:0;">The freezeOrder() call is not called
                directly.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d304667e139 ">
              <p style="margin-bottom:0;">unfreezeOrder</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d304667e145 ">
              <p>Invoked when an unfreeze order call is made.</p>
              <p>This
                methodName is passed in the invokeMethod() call as <code>methodName =
                            'unfreezeOrder'</code>.</p>
              <p style="margin-bottom:0;">The unfreezeOrder() call is not
                called directly.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Example Implementation

The inputMap will contain two parameters: orderList and the order ID that is submitted, frozen, or unfrozen.

The outputMap should contain a key-value pair for the following methods:

- submitOrder:
    
    ```
    'resultList' => A List<CpqSubmitOrderResult>
    ```
- freezeOrder:
    
    ```
    'resultList' => A List<CpqFreezeOrderResult>
    ```
- unfreezeOrder:
    
    ```
    'resultList' => A List<CpqUnfreezeOrderResult>
    ```

```
global class CustomOdinAPIHandlerImplementation implements vlocity_cmt.VlocityOpenInterface {

 global Boolean invokeMethod(
  String methodName,
  Map<String, Object> inputMap,
  Map<String, Object> outputMap,
  Map<String, Object> optionsMap) {

  List<Id> orderIdList = (List<Id>) inputs.get('orderIdList');

  switch on methodName {
   when 'submitOrder' {
    List<vlocity_cmt.CpqSubmitOrderResult> resultList = submitOrder(orderIdList);
    output.put('resultList', resultList);
   }
   when 'freezeOrder' {
    List<vlocity_cmt.CpqFreezeOrderResult> resultList = freezeOrder(orderIdList);
    output.put('resultList', resultList);
   }
   when 'unfreezeOrder' {
    List<vlocity_cmt.CpqUnfreezeOrderResult> resultList = unfreezeOrder(orderIdList);
    output.put('resultList', resultList);
   }
  }
 }

 private List<vlocity_cmt.CpqSubmitOrderResult> submitOrder(List<Id> orderIdList) {
  // Implement submitOrder
  return new List<vlocity_cmt.CpqSubmitOrderResult> ();
 }

 private List<vlocity_cmt.CpqFreezeOrderResult> freezeOrder(List<Id> orderIdList) {
  // Implement freezeOrder
  return new List<vlocity_cmt.CpqFreezeOrderResult> ();
 }

 private List<vlocity_cmt.CpqUnfreezeOrderResult> unfreezeOrder(List<Id> orderIdList) {
  // Implement unfreezeOrder
  return new List<vlocity_cmt.CpqUnfreezeOrderResult> ();
 }
}
```