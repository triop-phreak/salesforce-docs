---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 748c347c0e63fa8d94c426fba93d1f648c66c380b0ad5c023c8ebcebcb7c772e
title: DefaultOdinFormatterImpl:getFormattedAttributeValue Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultodinformatterimpl_getformattedattributevalue_method_659510.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultodinformatterimpl_getformattedattributevalue_method_659510.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19fc5ceda1c71c1ea573cb09b723a8e5a264d1b8e98428999569380bb2dfbbd0
description: Formats an input attribute value and returns the formatted value in an output map.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultOdinFormatterImpl:getFormattedAttributeValue Method

Formats an input attribute value and returns the formatted value in an output map.

## Interface

OdinAttributeFormatter Interface

## Class

DefaultOdinAttributeFormatterImpl Class

## Signature

```
public Boolean invokeMethod(String methodName, Map<String, Object> input, Map<String, Object> output, Map<String, Object> options)
```

## Usage

Formats an input attribute value and returns the formatted value in an output map.

## Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d280648e68">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d280648e73">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d280648e78">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d280648e68 ">
              <p style="margin-bottom:0;">input</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d280648e73 ">
              <p style="margin-bottom:0;">Map</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d280648e78 ">
              <p style="margin-bottom:0;">Map &lt;String, Object&gt;&nbsp;of the required input parameters for the method.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d280648e68 ">
              <p style="margin-bottom:0;">output</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d280648e73 ">
              <p style="margin-bottom:0;">Map</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d280648e78 ">
              <p style="margin-bottom:0;">Map &lt;String, Object&gt; to store the result value.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d280648e68 ">
              <p style="margin-bottom:0;">options</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d280648e73 ">
              <p style="margin-bottom:0;">Map</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d280648e78 ">
              <p style="margin-bottom:0;">Map &lt;String, Object&gt; of the optional input parameters for the method.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d280648e68 ">
              <p style="margin-bottom:0;">methodName</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d280648e73 ">
              <p style="margin-bottom:0;">String</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d280648e78 ">
              <p style="margin-bottom:0;">The name of the method that you want to use. In this case: getFormattedAttributeValue</p>
            </td>
          </tr>
        </tbody>
      </table>

## Input Data

```
{
  "attributeValue": "1989-04-13",
  "jsonAttribute": {
    "uiStates": {

    },
    "nameResult": {

    },
    "messages": [

    ],
    "fields": {

    },
    "displaySequence": 2,
    "actions": {

    },
    "values": [{
      "value": "1989-04-13T18:30:00.000Z",
      "selected": null,
      "rules": [

      ],
      "readonly": false,
      "name": null,
      "label": null,
      "id": null,
      "displaySequence": null,
      "disabled": false,
      "defaultValue": "2020-08-19T06:04:38.675Z",
      "defaultSelected": null
    }],
    "userValues": {
      "value": "1989-04-13T18:30:00.000Z"
    },
    "step": null,
    "rules": [

    ],
    "required": false,
    "readonly": false,
    "placeholder": null,
    "pattern": null,
    "multiselect": false,
    "minLongValue": null,
    "minlength": null,
    "min": null,
    "maxLongValue": null,
    "maxlength": null,
    "max": null,
    "label": "DOB",
    "isRatingAttribute": null,
    "isNotTranslatable": false,
    "isConfigurable": null,
    "inputType": "date",
    "hidden": false,
    "hasRules": false,
    "formatMask": null,
    "filterable": false,
    "disabled": false,
    "description": null,
    "dataType": "date",
    "customTemplate": null,
    "code": "DOB",
    "cloneable": true,
    "cacheable": null,
    "autocomplete": null,
    "attributeId": "a093t00000KeM4aAAF",
    "attributeConfigurable": null
  }
}
```

## Output Data

This method returns the formatted attribute value. For example:

```
{"formattedAttributeValue":"1989-04-14"}
```

## Example

Example of implementing this method.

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
    JSONAttribute jsonAttr = (JSONAttribute) input.get('jsonAttribute');
    Object attrValue = input.get('attributeValue');

    //write your own logic to format the attribute Value

    output.put('formattedAttributeValue', attrValue);
  }
}
```