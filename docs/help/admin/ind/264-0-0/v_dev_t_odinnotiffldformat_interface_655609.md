---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39cfc46ba849944ca500ce3312fa672456905fe14487251137df9a33e3307d62
title: OdinNotifFldFormat Interface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_odinnotiffldformat_interface_655609.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_odinnotiffldformat_interface_655609.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82e228c3c49fea452f6a41809dc832c7640657e87a89101d29eb8b11b284d201
description: Formats the field values passed in the notification map from Vlocity Order Management with updateMethod specified as directfieldupdate.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# OdinNotifFldFormat Interface

Formats the field values passed in the notification map from Vlocity Order Management with updateMethod specified as directfieldupdate.

This interface supports pre- and post-processing hooks. For information about implementing pre- and post-processing hooks, see .

## Namespace

vlocity\_cmt

## Signature

Loosely typed

```
global Boolean invokeMethod(String methodName, Map<String, Object> input, Map<String, Object> output, Map<String, Object> options)
```

## Default Implementation

DefaultOdinNotifFldFormatImplementation Class

## Other Implementations

None

## Usage

This interface is triggered while updating the field values from the notification map with updateMethod specified as directfieldupdate.

## Methods

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d315798e83">
              <p style="margin-bottom:0;">Method</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d315798e88">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d315798e83 ">
              <p style="margin-bottom:0;"> DefaultOdinNotifFldFormatImplementation:getFormattedFieldValue Method
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315798e88 ">
              <p style="margin-bottom:0;">Gets the formatted value of the field in the required data type.</p>
            </td>
          </tr>
        </tbody>
      </table>

## Example Implementation

This example changes the attribute value of attribute data type DATE. If the date is in GMT timezone, it formats the date to the user's timezone.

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