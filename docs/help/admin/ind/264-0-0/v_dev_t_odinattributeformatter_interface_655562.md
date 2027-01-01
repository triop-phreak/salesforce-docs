---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ac704200c5f512262e685b463f24007b32740c9363e8841e705d7b6abe0e4d7
title: OdinAttributeFormatter Interface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_odinattributeformatter_interface_655562.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_odinattributeformatter_interface_655562.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce506442a51eb5ccf60c93efba0060bf49a5c2b02106a108fab8c927b19742df
description: Formats an input attribute value and returns the formatted value in an output map.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# OdinAttributeFormatter Interface

Formats an input attribute value and returns the formatted value in an output map.

## Namespace

vlocity\_cmt

## Signature

Loosely typed

```
public Boolean invokeMethod(String methodName, Map<String, Object> input, Map<String, Object> output, Map<String, Object> options)
```

## Default Implementation

DefaultOdinAttributeFormatterImpl Class

## Other Implementations

None

## Usage

This interface is triggered when preparing a submit request payload to be sent to Vlocity Order Management.

## Methods

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d300859e81">
              <p style="margin-bottom:0;">Method</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d300859e86">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d300859e81 ">
              <p style="margin-bottom:0;"> DefaultOdinFormatterImpl:getFormattedAttributeValue Method
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d300859e86 ">
              <p style="margin-bottom:0;">Gets the formatted value of the input attribute.</p>
            </td>
          </tr>
        </tbody>
      </table>

## Example Implementation

This example changes the attribute value of attribute data type DATE. If the date is in GMT timezone, it formats the date to the user's timezone.

```
global class SampleOdinAttributeFormatterImpl implements vlocity_cmt.VlocityOpenInterface {
  public Boolean invokeMethod(String methodName,
    Map < String, Object > input,
    Map < String, Object > output,
    Map < String, Object > options) {
    if (methodName == 'getFormattedAttributeValue') {
      getFormattedAttributeValue(input, output, options);
      return true;
    }
    return false;
  }

  private void getFormattedAttributeValue(Map < String, Object > input,
    Map < String, Object > output,
    Map < String, Object > options) {
    //write your own logic
  }
}
```