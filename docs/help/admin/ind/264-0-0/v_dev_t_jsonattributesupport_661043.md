---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cabbdc6c08f49859c69fd8d2e6b1c37bcb9ea04cf28b07d537ae44b03a962c14
title: JSONAttributeSupport
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_jsonattributesupport_661043.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_jsonattributesupport_661043.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13de402fd3eb1aee1e53a87842cd1a332928f48ff1c62e7737c820a15261f02d
description: JSONAttributeSupport is a service implementation that enables users to apply multiple types of actions to the attributes JSON string.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# JSONAttributeSupport

JSONAttributeSupport is a service implementation that enables users to apply multiple types of actions to the attributes JSON string.

It is implemented using VlocityOpenInterface architecture. All supported functions are invoked by the invokeMethod method. Each function is supported by defining a predetermined value for the methodName parameter.

All JSONAttributeSupport operations reference and use the unique attribute code from the attribute assignment. Any operations that modify the JSON values are not persisted to the database.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

For ​Salesforce Industries Communications, Media, and Energy customers who use Industries Order Management, attribute mappings using the JSONAttribute v2 Schema aren’t supported for the vlocity\_cmt\_\_FulfilmentRequestLine\_\_c object.

**Interface**

VlocityOpenInterface

**Related Implementations**

None

**Action Request**

The `JSONAttributeSupport.JSONAttributeActionRequest` is the action request representing one action to apply to the JSON.

Initializing a new request requires three parameters:

- attributeCode is the attribute code.
- actionType is the enumerated ActionType, which can be:
    
    - CONSTRAIN\_INCLUDE: Include certain picklist entries.
    - CONSTRAIN\_EXCLUDE: Exclude certain picklist entries.
    - ASSIGN: Assign values to any type of attribute.
    - DISABLE: Disable any attribute.
    - REQUIRE: Mark any attribute as required.
    - HIDE: Hide any attribute in the UI. Hidden attribute definitions are still visible in the JSON but are not visible to the user in the UI.
- value is the value to assign.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    For picklists, the value parameter should specify the attribute display text, not the attribute value.

```
JSONAttributeActionRequest(String attributeCode, JSONAttributeSupport.ActionType actionType, object value)
```

**Method Parameters for the V1 Attribute Model**

**applyAttributeActions Method Parameters**

methodName

Required

Type: String

applyAttributeActions

input

Required

Type: Map<String, Object>

All input maps must contain the following:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e228">
                <p style="margin-bottom:0;">Map Key</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e234">
                <p style="margin-bottom:0;">Map Value Type</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e240">
                <p style="margin-bottom:0;">Expected Value</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e246">
                <p style="margin-bottom:0;">Nillable</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e228 ">
                <p style="margin-bottom:0;">objectSO</p>
              </td>

              <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e234 ">
                <p style="margin-bottom:0;">sObject</p>
              </td>

              <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e240 ">
                <p style="margin-bottom:0;">Runtime sObject, for example OrderLineItem,
                  QuoteLineItem</p>
              </td>

              <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e246 ">
                <p style="margin-bottom:0;">true</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e228 ">
                <p style="margin-bottom:0;">runTimeAttributesJSON</p>
              </td>

              <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e234 ">
                <p style="margin-bottom:0;">String</p>
              </td>

              <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e240 ">
                <p style="margin-bottom:0;">Runtime JSON field value from the object, such as
                  an order item or a quote line item</p>
              </td>

              <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e246 ">
                <p style="margin-bottom:0;">false</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e228 ">
                <p style="margin-bottom:0;">originalAttributesJSON</p>
              </td>

              <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e234 ">
                <p style="margin-bottom:0;">String</p>
              </td>

              <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e240 ">
                <p style="margin-bottom:0;">Original JSON field value from the original
                  configuration object, such as product</p>
              </td>

              <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e246 ">
                <p style="margin-bottom:0;">false</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e228 ">
                <p style="margin-bottom:0;">JSONAttributeActionRequestList</p>
              </td>

              <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e234 ">
                <p style="margin-bottom:0;">List&lt;JSONAttributeSupport.JSONAttributeActionRequest&gt;</p>
              </td>

              <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e240 ">
                <p style="margin-bottom:0;">List of actions to apply to the JSON</p>
              </td>

              <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e246 ">
                <p style="margin-bottom:0;">false</p>
              </td>

            </tr>
          </tbody>
        </table>

output

Required

Type: Map<String, Object>

The output map must contain the following:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e398">
                <p style="margin-bottom:0;">Map Key</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e404">
                <p style="margin-bottom:0;">Map Value Type</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e410">
                <p style="margin-bottom:0;">Description</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e416">
                <p style="margin-bottom:0;">Nillable</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e398 ">
                <p style="margin-bottom:0;">modifiedJSON</p>
              </td>

              <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e404 ">
                <p style="margin-bottom:0;">String</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e410 ">
                <p style="margin-bottom:0;">If this value is absent from the output map, there
                  was an error during the process. You can retrieve the error stack from
                  the <code>errorMessage</code>
                  support class global property.</p>
              </td>

              <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e416 ">
                <p style="margin-bottom:0;">false</p>
              </td>

            </tr>
          </tbody>
        </table>

options

Required

Type: Map<String, Object>

Null

**getAttributeValuesFromJSON Method Parameters**

methodName

Required

Type: String

getAttributeValuesFromJSON

input

Required

Type: Map<String, Object>

All input maps must contain the following:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e536">
                <p style="margin-bottom:0;">Map Key</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e542">
                <p style="margin-bottom:0;">Map Value Type</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e548">
                <p style="margin-bottom:0;">Expected Value</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e554">
                <p style="margin-bottom:0;">Nillable</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e536 ">
                <p style="margin-bottom:0;">JSONString</p>
              </td>

              <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e542 ">
                <p style="margin-bottom:0;">String</p>
              </td>

              <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e548 ">
                <p style="margin-bottom:0;">JSON field value</p>
              </td>

              <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e554 ">
                <p style="margin-bottom:0;">false</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e536 ">
                <p style="margin-bottom:0;">UseDisplayTextForValues</p>
              </td>

              <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e542 ">
                <p style="margin-bottom:0;">Boolean</p>
              </td>

              <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e548 ">
                <p style="margin-bottom:0;">true/false</p>
              </td>

              <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e554 ">
                <p style="margin-bottom:0;">true</p>
              </td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

If UseDisplayTextForValues is set to true, the method returns the attribute's display text instead of the picklist's display value.

output

Required

Type: Map<String, Object>

The output map must contain the following:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e657">
                <p style="margin-bottom:0;">Map Key</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e663">
                <p style="margin-bottom:0;">Map Value Type</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e669">
                <p style="margin-bottom:0;">Description</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e675">
                <p style="margin-bottom:0;">Nillable</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e657 ">
                <p style="margin-bottom:0;">attributeCodeToValue</p>
              </td>

              <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e663 ">
                <p style="margin-bottom:0;">Map&lt;String, Object&gt;</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e669 ">
                <p style="margin-bottom:0;">Map containing the attribute code to the value. The absence of this
                  value in the output map implies an error during the process. Error stack
                  can be retrieved from the global property of the support class called
                  errorMessage.</p>
              </td>

              <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e675 ">
                <p style="margin-bottom:0;">false</p>
              </td>

            </tr>
          </tbody>
        </table>

options

Required

Type: Map<String, Object>

Null

**getAttributeValues Method Parameters**

methodName

Required

Type: String

getAttributeValues

input

Required

Type: Map<String, Object>

All input maps must contain the following:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e793">
                <p style="margin-bottom:0;">Map Key</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e799">
                <p style="margin-bottom:0;">Map Value Type</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e805">
                <p style="margin-bottom:0;">Expected Value</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e811">
                <p style="margin-bottom:0;">Nillable</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e793 ">
                <p style="margin-bottom:0;">objectIds</p>
              </td>

              <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e799 ">
                <p style="margin-bottom:0;">Set&lt;Id&gt;</p>
              </td>

              <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e805 ">
                <p style="margin-bottom:0;">Set of object IDs from which the JSON field will be
                  queried</p>
              </td>

              <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e811 ">
                <p style="margin-bottom:0;">false</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e793 ">
                <p style="margin-bottom:0;">attributeFieldName</p>
              </td>

              <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e799 ">
                <p style="margin-bottom:0;">String</p>
              </td>

              <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e805 ">
                <p>JSON attribute field name</p>
                <p style="margin-bottom:0;">If null, the default is <code>JSONAttribute__c</code>
                </p>
              </td>

              <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e811 ">
                <p style="margin-bottom:0;">true</p>
              </td>

            </tr>
          </tbody>
        </table>

output

Required

Type: Map<String, Object>

The output map must contain the following:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e915">
                <p style="margin-bottom:0;">Map Key</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e921">
                <p style="margin-bottom:0;">Map Value Type</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e927">
                <p style="margin-bottom:0;">Expected Value</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d362556e933">
                <p style="margin-bottom:0;">Nillable</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e915 ">
                <p style="margin-bottom:0;">objectIdToValuesMap</p>
              </td>

              <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e921 ">
                <p style="margin-bottom:0;">Map&lt;Id, Object&gt;</p>
              </td>

              <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e927 ">
                <p>The object value is a Map&lt;String, Object&gt;
                  containing the attribute code to the value.</p>
                <p style="margin-bottom:0;">If this value is absent from the output map, there
                  was an error during the process. You can retrieve the error stack from
                  the <code>errorMessage</code>
                  support class global property</p>
              </td>

              <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d362556e933 ">
                <p style="margin-bottom:0;">false</p>
              </td>

            </tr>
          </tbody>
        </table>

**Sample Code**

```
//The JSONAttributeSupport class can invoked using this sample syntax
//The following sample applies multiple actions to a picklist attribute.
//It assumes the presence of the following variables
//#originalAttributesJSON : the original json value
//#runTimeAttributesJSON : the runtime json value
List<JSONAttributeSupport.JSONAttributeActionRequest> actionRequestsList = new List<JSONAttributeSupport.JSONAttributeActionRequest>();
actionRequestsList.add(new JSONAttributeSupport.JSONAttributeActionRequest('HELP_TEXT', JSONAttributeSupport.ActionType.CONSTRAIN_EXCLUDE, 'Help Text 1;Help Text 2;Help Text 3'));
actionRequestsList.add(new JSONAttributeSupport.JSONAttributeActionRequest('HELP_TEXT', JSONAttributeSupport.ActionType.CONSTRAIN_INCLUDE, 'Help Text 1'));
actionRequestsList.add(new JSONAttributeSupport.JSONAttributeActionRequest('HELP_TEXT', JSONAttributeSupport.ActionType.ASSIGN, 'Help Text 1'));
actionRequestsList.add(new JSONAttributeSupport.JSONAttributeActionRequest('HELP_TEXT', JSONAttributeSupport.ActionType.DISABLE, JSONAttributeSupport.BooleanActionValue.YES));
actionRequestsList.add(new JSONAttributeSupport.JSONAttributeActionRequest('HELP_TEXT', JSONAttributeSupport.ActionType.REQUIRE, JSONAttributeSupport.BooleanActionValue.YES));
Map<String, object> inputMap = new Map<String, object>();
Map<String, object> outputMap = new Map<String, object>();
Map<String, object> optionsMap = new Map<String, object>();
inputMap.put('objectSO', null);
inputMap.put('runTimeAttributesJSON', runTimeAttributesJSON);
inputMap.put('originalAttributesJSON', originalAttributesJSON);
inputMap.put('JSONAttributeActionRequestList', actionRequestsList);
JSONAttributeSupport jsonSupport = new JSONAttributeSupport();
jsonSupport.invokeMethod('applyAttributeActions', inputMap, outputMap, optionsMap);
String modifiedJSON = (String)outputMap.get('modifiedJSON');
```

**getAttributeValuesFromJSON Example**

```
String JSONAttr; 
For ( QuoteLineItem QuoteLi: 
[Select ID ,vlocity_cmt__JSONAttribute__c from QuoteLineItem where ID = 'XXXXXXXXXXXXXX'])
{
JSONAttr = QuoteLi.vlocity_cmt__JSONAttribute__c;
} 
```

```
List<Vlocity_cmt.JSONAttributeSupport.JSONAttributeActionRequest> actionRequestsList = new List<Vlocity_cmt.JSONAttributeSupport.JSONAttributeActionRequest>();
Map<String, object> inputMap = new Map<String, object>(); 
Map<String, object> outputMap = new Map<String, object>(); 
Map<String, object> optionsMap = new Map<String, object>();
inputMap.put('JSONString', JSONAttr);
Vlocity_cmt.JSONAttributeSupport jsonSupport = new Vlocity_cmt.JSONAttributeSupport();
jsonSupport.invokeMethod('getAttributeValuesFromJSON', inputMap, outputMap, optionsMap); Map<String,Object> modifiedJSON = (Map<String,Object>)outputMap.get('attributeCodeToValue');
System.debug('modifiedJSON' + JSON.serializePretty(modifiedJSON));
```

**getQLIAttributeValueByAttributeCode.cls**

Gets the Quote line item's Vlocity attribute value by attribute code.

```
/** 
 * Type: snippet
 * Purpose: get value of a Vlocity attribute of a quote line item
 * 
 * @param {String} quoteLineItemId - quote line item Salesforce record Id 
 * @param {String} attributeCode - code of a Vlocity attribute, case-sensitive
 * 
 */ 

/* retrieve raw data in Vlocity-format */
String quoteLineItemId = '0QL4J000000M2TVWA0';
String attributeCode = 'ATTRIBUTE-127';

QuoteLineItem qLI = [select Id, vlocity_cmt__JSONAttribute__c from QuoteLineItem where Id = :quoteLineItemId];
String jsonAttrAsString = qLI.vlocity_cmt__JSONAttribute__c; 

/* prepare data and invoke Vlocity API */
List<vlocity_cmt.JSONAttributeSupport.JSONAttributeActionRequest> actionRequestsList = new List<vlocity_cmt.JSONAttributeSupport.JSONAttributeActionRequest>();
Map<String, Object> inputMap = new Map<String, Object>(); 
Map<String, Object> outputMap = new Map<String, Object>(); 
Map<String, Object> optionsMap = new Map<String, Object>();

inputMap.put('JSONString', jsonAttrAsString);
vlocity_cmt.JSONAttributeSupport jsonSupport = new vlocity_cmt.JSONAttributeSupport();
jsonSupport.invokeMethod('getAttributeValuesFromJSON', inputMap, outputMap, optionsMap); 
Map<String, Object> attributeCodeToValueMap = (Map<String, Object>) outputMap.get('attributeCodeToValue');

/* access a complete map of line item attributes */
System.debug('attributeCodeToValueMap: ' + JSON.serializePretty(attributeCodeToValueMap));

/* access an individual line item attributes by attribute code */
System.debug('attribute value for code ' + attributeCode + ': ' + attributeCodeToValueMap.get(attributeCode));
```

**setQLIAttributeValueByAttributeCode.cls**

Sets the Quote line item's Vlocity attribute value and some other properties by attribute code.

```
/** 
 * Type: snippet
 * Purpose: set value and some other properties of a Vlocity attribute of a quote line item
 * 
 * @param {String} quoteLineItemId - quote line item Salesforce record Id 
 * @param {String} attributeCode - code of a Vlocity attribute, case-sensitive
 * @param {String} newAttributeValue - new value for the attribtue
 * @param {String} excludedPicklistValues - for picklist attributes, picklist values to exclude, values are separated by semicolon
 * @param {String} includedPicklistValues - for picklist attributes, picklist values to include, values are separated by semicolon
 * @param {vlocity_cmt.JSONAttributeSupport.BooleanActionValue} newAttributeDisableBehavior - make attribute editable (NO) or read-only (YES)
 * @param {vlocity_cmt.JSONAttributeSupport.BooleanActionValue} newAttributeRequireBehavior - make attributeoptional (NO) or mandatory (YES)
 * @param {vlocity_cmt.JSONAttributeSupport.BooleanActionValue} newAttributeHideBehavior - make attribute visible (NO) or hidden (YES)
 * 
 */ 

/* retrieve raw data in Vlocity-format */
String quoteLineItemId = '0QL4J000000M2TVWA0';
QuoteLineItem qLI = [select Id, vlocity_cmt__JSONAttribute__c, Product2.vlocity_cmt__JSONAttribute__c from QuoteLineItem where Id = :quoteLineItemId];
String jsonAttrAsStringFromQuoteLineItem = qLI.vlocity_cmt__JSONAttribute__c; 
String jsonAttrAsStringFromProduct = qLI.Product2.vlocity_cmt__JSONAttribute__c; 

/* Input values for attribute */
String attributeCode = 'ATTRIBUTE-127';
String newAttributeValue = 'NEW_ATTRIBUTE_VALUE';
String excludedPicklistValues = 'Picklist Value 1;Picklist Value 2;Picklist Value 3'; //exclude value, for picklist attributes only
String includedPicklistValues = 'Picklist Value 4;Picklist Value 4;Picklist Value 6'; //include value, for picklist attributes only
vlocity_cmt.JSONAttributeSupport.BooleanActionValue newAttributeDisableBehavior = vlocity_cmt.JSONAttributeSupport.BooleanActionValue.NO; //make attribute editable (NO) or read-only (YES)
vlocity_cmt.JSONAttributeSupport.BooleanActionValue newAttributeRequireBehavior = vlocity_cmt.JSONAttributeSupport.BooleanActionValue.NO; //make attributeoptional (NO) or mandatory (YES)
vlocity_cmt.JSONAttributeSupport.BooleanActionValue newAttributeHideBehavior = vlocity_cmt.JSONAttributeSupport.BooleanActionValue.NO; //make attribute visible (NO) or hidden (YES)

/* prepare data and invoke Vlocity API */
List<vlocity_cmt.JSONAttributeSupport.JSONAttributeActionRequest> actionRequestsList = new List<vlocity_cmt.JSONAttributeSupport.JSONAttributeActionRequest>();
actionRequestsList.add(new vlocity_cmt.JSONAttributeSupport.JSONAttributeActionRequest(attributeCode, vlocity_cmt.JSONAttributeSupport.ActionType.CONSTRAIN_EXCLUDE, excludedPicklistValues)); //exclude value, for picklist attributes only
actionRequestsList.add(new vlocity_cmt.JSONAttributeSupport.JSONAttributeActionRequest(attributeCode, vlocity_cmt.JSONAttributeSupport.ActionType.CONSTRAIN_INCLUDE, includedPicklistValues)); //include value, for picklist attributes only
actionRequestsList.add(new vlocity_cmt.JSONAttributeSupport.JSONAttributeActionRequest(attributeCode, vlocity_cmt.JSONAttributeSupport.ActionType.ASSIGN, newAttributeValue)); //set new value
actionRequestsList.add(new vlocity_cmt.JSONAttributeSupport.JSONAttributeActionRequest(attributeCode, vlocity_cmt.JSONAttributeSupport.ActionType.DISABLE, newAttributeDisableBehavior));  //make editable (NO) or read-only (YES)
actionRequestsList.add(new vlocity_cmt.JSONAttributeSupport.JSONAttributeActionRequest(attributeCode, vlocity_cmt.JSONAttributeSupport.ActionType.REQUIRE, newAttributeRequireBehavior)); //make optional (NO) or mandatory (YES) 
actionRequestsList.add(new vlocity_cmt.JSONAttributeSupport.JSONAttributeActionRequest(attributeCode, vlocity_cmt.JSONAttributeSupport.ActionType.HIDE, newAttributeHideBehavior)); //make visible (NO) or hidden (YES) 
Map<String, Object> inputMap = new Map<String, Object>();
Map<String, Object> outputMap = new Map<String, Object>();
Map<String, Object> optionsMap = new Map<String, Object>();
inputMap.put('ObjectSO', null);
inputMap.put('runTimeAttributesJSON', jsonAttrAsStringFromQuoteLineItem);
inputMap.put('originalAttributesJSON', jsonAttrAsStringFromProduct);
inputMap.put('JSONAttributeActionRequestList', actionRequestsList);
vlocity_cmt.JSONAttributeSupport jsonSupport = new vlocity_cmt.JSONAttributeSupport();
jsonSupport.invokeMethod('applyAttributeActions', inputMap, outputMap, optionsMap);

String modifiedJsonAttrAsString = (String) outputMap.get('modifiedJSON');

/* NOTE: the API only returns a modified JSONAttribute value but does not updates the line item. To update a quote line item with new values, you will need to update the line item(s) explicitly */
qLI.vlocity_cmt__JSONAttribute__c = modifiedJsonAttrAsString;
update qLI;
```

See also: [JSONAttribute v2 Schema Upgrade Considerations](https://help.salesforce.com/s/articleView?id=ind.comms_jsonattribute_v2_schema_upgrade_considerations.htm&type=5&language=en_US)