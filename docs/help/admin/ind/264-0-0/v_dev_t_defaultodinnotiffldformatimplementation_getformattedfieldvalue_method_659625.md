---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36dc591febdbef1d0702b0b8ee890fc652a755a846710d2b79d3c39acdc35cdb
title: DefaultOdinNotifFldFormatImplementation:getFormattedFieldValue Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultodinnotiffldformatimplementation_getformattedfieldvalue_method_659625.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultodinnotiffldformatimplementation_getformattedfieldvalue_method_659625.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cda30cd010aa7ca79e1630bffc9bb625580b957e0316fe47bd4f4b3a5a85cc0d
description: Gets the formatted value of the field in the required data type.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultOdinNotifFldFormatImplementation:getFormattedFieldValue Method

Gets the formatted value of the field in the required data type.

## Interface

OdinNotifFldFormat Interface

## Class

DefaultOdinNotifFldFormatImplementation Class

## Signature

```
public Boolean invokeMethod(String methodName, Map<String, Object> input, Map<String, Object> output, Map<String, Object> options)
```

## Usage

Formats the field values passed in the notification map from Vlocity Order Management with updateMethod specified as directfieldupdate.

## Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199276e68">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199276e73">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199276e78">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d199276e68 ">
              <p style="margin-bottom:0;">input</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d199276e73 ">
              <p style="margin-bottom:0;">Map</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199276e78 ">
              <p style="margin-bottom:0;">Map &lt;String, Object&gt;&nbsp;of the required input parameters for the method.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d199276e68 ">
              <p style="margin-bottom:0;">output</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d199276e73 ">
              <p style="margin-bottom:0;">Map</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199276e78 ">
              <p style="margin-bottom:0;">Map &lt;String, Object&gt; to store the result value.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d199276e68 ">
              <p style="margin-bottom:0;">options</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d199276e73 ">
              <p style="margin-bottom:0;">Map</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199276e78 ">
              <p style="margin-bottom:0;">Map &lt;String, Object&gt; of the optional input parameters for the method.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d199276e68 ">
              <p style="margin-bottom:0;">methodName</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d199276e73 ">
              <p style="margin-bottom:0;">String</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199276e78 ">
              <p style="margin-bottom:0;">The name of the method that you want to use. In this case: getFormattedFieldValue</p>
            </td>
          </tr>
        </tbody>
      </table>

## Input Data

```
{
  "fieldValue": "2020-08-29T02:42:19.861Z",
  "fieldDataType": "DATETIME",
  "fieldName": "ppathak_v109_2__duedate__c",
  "record": {
    "attributes": {
      "type": "Order",
      "url": "/services/data/v49.0/sobjects/Order/8013t0000016lLNAAY"
    },
    "Id": "8013t0000016lLNAAY",
    "AccountId": "0013t00001Zu989AAB",
    "Status": "Draft",
    "ppathak_v109_2__OrderStatus__c": "Ready To Submit",
    "ppathak_v109_2__FulfilmentStatus__c": "In Progress",
    "ppathak_v109_2__IsChangesAllowed__c": true,
    "ppathak_v109_2__IsChangesAccepted__c": false,
    "ppathak_v109_2__FirstVersionOrderIdentifier__c": "8013t0000016lLNAAY",
    "ppathak_v109_2__IsActiveOrderVersion__c": true,
    "OrderItems": {
      "totalSize": 2,
      "done": true,
      "records": [
          .
          .
          .
          <Sample records data here>
          .
          .
          .
                          ]
    }
  }
}
```

## Output Data

This method returns the formatted field value. For example:

```
{"formattedFieldValue":"2020-08-29T02:42:19.000Z"}
```

## Example

Example of implementing this method.

```
global class SampleOdinNotifFldFormatImplementation implements vlocity_cmt.VlocityOpenInterface {
  global Boolean invokeMethod(String methodName, Map < String, Object > input, Map < String, Object > output,
    Map < String, Object > options) {
    if (methodName.equals('getFormattedFieldValue')) {
      getFormattedFieldValue(input, output, options);
      return true;
    }
    return false;
  }

  private void getFormattedFieldValue(Map < String, Object > input, Map < String, Object > output,
    Map < String, Object > options) {
    SObject record = (SObject) input.get('record');
    String fieldName = (String) input.get('fieldName');
    String fieldDataType = (String) input.get('fieldDataType');
    Object fieldValue = input.get('fieldValue');

    //write your own logic to format the field value

    output.put('formattedFieldValue', fieldValue);
  }
}
```