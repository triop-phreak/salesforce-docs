---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee287583efa1685f024f2ec97d4a3b28c68aecf26b08db292d32cd96c4fe9029
title: JSONAttributeSupport (v2 Schema)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_jsonattributesupport_v2.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_jsonattributesupport_v2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3953fd5c6be93a59ccb8c4f7681195e9733ba938697e9901ce3b89ee4788510
description: "JSONAttributeSupport is a service implementation that enables users to apply multiple types of actions to the attributes JSON string. This page details the implementation if you've enabled the upgraded v2 schema. The upgraded attribute schema provides multiple performance and storage enhancements. For example, the new schema extracts values from the vlocity_cmt__JSONAttribute__c field into separate fields: Metadata components, default runtime values, and metadata changes."
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# JSONAttributeSupport (v2 Schema)

JSONAttributeSupport is a service implementation that enables users to apply multiple types of actions to the attributes JSON string. This page details the implementation if you've enabled the upgraded v2 schema. The upgraded attribute schema provides multiple performance and storage enhancements. For example, the new schema extracts values from the vlocity\_cmt\_\_JSONAttribute\_\_c field into separate fields: Metadata components, default runtime values, and metadata changes.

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

## Method Parameters for the V2 Attribute Model

**ApplyActions Method Parameters**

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e193">
              <p style="margin-bottom:0;">Map Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e198">
              <p style="margin-bottom:0;">Map Value Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e203">
              <p style="margin-bottom:0;">Expected Value</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e208">
              <p style="margin-bottom:0;">Nillable</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e193 ">
              <p style="margin-bottom:0;">objectSO</p>
            </td>
            <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e198 ">
              <p style="margin-bottom:0;">sObject</p>
            </td>
            <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e203 ">
              <p style="margin-bottom:0;">Runtime sObject, for example OrderLineItem, QuoteLineItem</p>
            </td>
            <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e208 ">
              <p style="margin-bottom:0;">true</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e193 ">
              <p style="margin-bottom:0;">runTimeAttributesValuesJSON</p>
            </td>
            <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e198 ">
              <p style="margin-bottom:0;">String</p>
            </td>
            <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e203 ">
              <p style="margin-bottom:0;">Runtime JSON field value from an object, such as an order Item or a quote line item</p>
            </td>
            <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e208 ">
              <p style="margin-bottom:0;">false</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e193 ">
              <p style="margin-bottom:0;">runTimeAttributesMetadataJSON</p>
            </td>
            <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e198 ">
              <p style="margin-bottom:0;">String</p>
            </td>
            <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e203 ">
              <p style="margin-bottom:0;">Runtime Metadata change the JSON field value from an object, such as order Item</p>
            </td>
            <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e208 ">
              <p style="margin-bottom:0;">false</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e193 ">
              <p style="margin-bottom:0;">originalAttributesMetadata</p>
            </td>
            <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e198 ">
              <p style="margin-bottom:0;">String</p>
            </td>
            <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e203 ">
              <p style="margin-bottom:0;">Original JSON field value from the original configuration object, such as product</p>
            </td>
            <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e208 ">
              <p style="margin-bottom:0;">false</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e193 ">
              <p style="margin-bottom:0;">JSONAttributeActionRequestList</p>
            </td>
            <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e198 ">
              <p style="margin-bottom:0;">List&lt;JSONAttributeSupport.JSONAttributeActionRequest&gt;</p>
            </td>
            <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e203 ">
              <p style="margin-bottom:0;">List of actions to apply to the JSON</p>
            </td>
            <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e208 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e347">
              <p style="margin-bottom:0;">Map Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e352">
              <p style="margin-bottom:0;">Map Value Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e357">
              <p style="margin-bottom:0;">Description</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e362">
              <p style="margin-bottom:0;">Nillable</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e347 ">
              <p style="margin-bottom:0;">attributesValues</p>
            </td>
            <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e352 ">
              <p style="margin-bottom:0;">String</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e357 ">
              <p style="margin-bottom:0;">The resulting assigned values</p>
            </td>
            <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e362 ">
              <p style="margin-bottom:0;">false</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e347 ">
              <p style="margin-bottom:0;">attributesMetadataChanges</p>
            </td>
            <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e352 ">
              <p style="margin-bottom:0;">String</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e357 ">
              <p style="margin-bottom:0;">The resulting metadata changes</p>
            </td>
            <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e362 ">
              <p style="margin-bottom:0;">true</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e347 ">
              <p style="margin-bottom:0;">runTimeAttributes</p>
            </td>
            <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e352 ">
              <p style="margin-bottom:0;">Object</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e357 ">
              <p style="margin-bottom:0;">The resulting combined JSONResult</p>
            </td>
            <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e362 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e506">
              <p style="margin-bottom:0;">Map Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e511">
              <p style="margin-bottom:0;">Map Value Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e516">
              <p style="margin-bottom:0;">Expected Value</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e521">
              <p style="margin-bottom:0;">Nillable</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e506 ">
              <p style="margin-bottom:0;">attributeValuesJSON</p>
            </td>
            <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e511 ">
              <p style="margin-bottom:0;">String</p>
            </td>
            <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e516 ">
              <p style="margin-bottom:0;">Runtime JSON field value from an object, such as an order item</p>
            </td>
            <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e521 ">
              <p style="margin-bottom:0;">false</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e506 ">
              <p style="margin-bottom:0;">attributeMetadataJSON</p>
            </td>
            <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e511 ">
              <p style="margin-bottom:0;">String</p>
            </td>
            <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e516 ">
              <p style="margin-bottom:0;">Original JSON field value from original configuration object, such as Product</p>
            </td>
            <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e521 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e599">
              <p style="margin-bottom:0;">Map Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e605">
              <p style="margin-bottom:0;">Map Value Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e611">
              <p style="margin-bottom:0;">Description</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e617">
              <p style="margin-bottom:0;">Nillable</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e599 ">
              <p style="margin-bottom:0;">attributeCodeToValue</p>
            </td>

            <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e605 ">
              <p style="margin-bottom:0;">Map&lt;String, Object&gt;</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e611 ">
              <p style="margin-bottom:0;">Map containing the attribute code to the value. The absence of this
                value in the output map implies an error during the process. Error stack
                can be retrieved from the global property of the support class called
                errorMessage.</p>
            </td>

            <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e617 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e731">
              <p style="margin-bottom:0;">Map Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e736">
              <p style="margin-bottom:0;">Map Value Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e741">
              <p style="margin-bottom:0;">Expected Value</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e746">
              <p style="margin-bottom:0;">Nillable</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e731 ">
              <p style="margin-bottom:0;">objectIds</p>
            </td>
            <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e736 ">
              <p style="margin-bottom:0;">Set&lt;Id&gt;</p>
            </td>
            <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e741 ">
              <p style="margin-bottom:0;">Set of object IDs from which the JSON field will be queried</p>
            </td>
            <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e746 ">
              <p style="margin-bottom:0;">false</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e731 ">
              <p style="margin-bottom:0;">attributeMetadataFieldName</p>
            </td>
            <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e736 ">
              <p style="margin-bottom:0;">String</p>
            </td>
            <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e741 ">
              <p style="margin-bottom:0;">Name of the attribute Metadata field</p>
            </td>
            <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e746 ">
              <p style="margin-bottom:0;">false</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e731 ">
              <p style="margin-bottom:0;">attributeValuesFieldName</p>
            </td>
            <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e736 ">
              <p style="margin-bottom:0;">String</p>
            </td>
            <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e741 ">
              <p style="margin-bottom:0;">Name of the attribute values field</p>
            </td>
            <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e746 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e843">
              <p style="margin-bottom:0;">Map Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e848">
              <p style="margin-bottom:0;">Map Value Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e853">
              <p style="margin-bottom:0;">Expected Value</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86114e858">
              <p style="margin-bottom:0;">Nillable</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Map Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e843 ">
              <p style="margin-bottom:0;">objectIdToValuesMap</p>
            </td>
            <td data-label="Map Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e848 ">
              <p style="margin-bottom:0;">Map&lt;Id, Object&gt;</p>
            </td>
            <td data-label="Expected Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e853 ">
              <p>The object value is a Map&lt;String, Object&gt; containing the attribute code to the value.</p>
              <p style="margin-bottom:0;">If this value is absent from the output map, there was an error during the process. You can retrieve the error stack from the <code>errorMessage</code> support class global property.</p>
            </td>
            <td data-label="Nillable" class="slds-cell-wrap" style="vertical-align:top;" headers="d86114e858 ">
              <p style="margin-bottom:0;">false</p>
            </td>
          </tr>
        </tbody>
      </table>

## Sample Code

Gets the Vlocity attribute value of the quote line item using the attribute code.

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

QuoteLineItem qLI = [select Id, vlocity_cmt__AttributeSelectedValues__c,Product2.vlocity_cmt__AttributeMetadata__c from QuoteLineItem where Id = :quoteLineItemId];

String attributeValuesJSON = qLI.vlocity_cmt__AttributeSelectedValues__c;
String attributeMetadataJSON = qLI.Product2.vlocity_cmt__AttributeMetadata__c; 

Map<String, Object> inputMap = new Map<String, Object>(); 
Map<String, Object> outputMap = new Map<String, Object>(); 
Map<String, Object> optionsMap = new Map<String, Object>();

inputMap.put('attributeValuesJSON', attributeValuesJSON);
inputMap.put('attributeMetadataJSON', attributeMetadataJSON);
vlocity_cmt.JSONAttributeSupport jsonSupport = new vlocity_cmt.JSONAttributeSupport();
jsonSupport.invokeMethod('getAttributeValuesFromJSON', inputMap, outputMap, optionsMap); 
Map<String, Object> attributeCodeToValueMap = (Map<String, Object>) outputMap.get('attributeCodeToValue');

/* access a complete map of line item attributes */
System.debug('attributeCodeToValueMap: ' + JSON.serializePretty(attributeCodeToValueMap));

/* access an individual line item attributes by attribute code */
System.debug('attribute value for code ' + attributeCode + ': ' + attributeCodeToValueMap.get(attributeCode));
```

Sets the Vlocity attribute value and some other properties of the quote line item using the attribute code.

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
QuoteLineItem qLI = [select Id, vlocity_cmt__AttributeSelectedValues__c,vlocity_cmt__AttributeMetadataChanges__c, Product2.vlocity_cmt__AttributeMetadata__c from QuoteLineItem where Id = :quoteLineItemId];
String runtimeValuesStringFromQuoteLineItem = qLI.vlocity_cmt__AttributeSelectedValues__c; 
String runtimeMetadataChangesStringFromQuoteLineItem = qLI.vlocity_cmt__AttributeMetadataChanges__c; 
String jsonAttrAsStringFromProduct = qLI.Product2.vlocity_cmt__AttributeMetadata__c; 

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
inputMap.put('runTimeAttributesValuesJSON', runtimeValuesStringFromQuoteLineItem);
inputMap.put('runTimeAttributesMetadataJSON', runtimeMetadataChangesStringFromQuoteLineItem);
inputMap.put('originalAttributesMetadata', jsonAttrAsStringFromProduct);
inputMap.put('JSONAttributeActionRequestList', actionRequestsList);
vlocity_cmt.JSONAttributeSupport jsonSupport = new vlocity_cmt.JSONAttributeSupport();
jsonSupport.invokeMethod('applyAttributeActions', inputMap, outputMap, optionsMap);

String attributesValuesJson = (String) outputMap.get('attributesValues');
String attributesMetadataChangesJson= (String) outputMap.get('attributesMetadataChanges');

/* NOTE: the API only returns a modified JSONAttribute value but does not updates the line item. To update a quote line item with new values, you will need to update the line item(s) explicitly */
qLI.vlocity_cmt__AttributeSelectedValues__c = attributesValuesJson;
qLI.vlocity_cmt__AttributeMetadataChanges__c = attributesMetadataChangesJson;
update qLI;
```

See also: [JSONAttribute v2 Schema Upgrade Considerations](https://help.salesforce.com/s/articleView?id=ind.comms_jsonattribute_v2_schema_upgrade_considerations.htm&type=5&language=en_US)