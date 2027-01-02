---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ce56705ce6287c88ee6dddad1287708be08745a8af0fa3de389f498243a1477
title: Insurance Rule Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-product-administration/business-apis/requests/connect-requests-insurance-rule-criteria-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-rule-criteria-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 564b9da1b08e6dfd35511625e6510d02fd9dc447f5a31911636f5fd4c6836947
products:
  - Insurance
---

# Insurance Rule Criteria Input

Input representation details of the insurance rule criteria.

## JSON Example


```nolang
"ruleCriteria": [
       {
       "conditions": [
       {
       "contextTagName": "SalesTransactionItemAttribute",
       "operator": "LessThan",
       "conditionIndex": 1,
       "attributeName": "Annual Milage",
       "attributePicklistValueId": null,
       "type": "Attribute",
       "attributeId": "0tjDR00000000VGYAY",
       "dataType": "Number",
       "values": [
       "50000"
       ]
       }
       ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`conditions`|[Insurance Rule Condition Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-rule-condition-input.md)[]|List of rule conditions.|Optional|63.0|
|`criteriaIndex`|Integer|Index of the rule criteria.|Required|63.0|
|`rootObjectId`|String|ID of the root object.|Required|63.0|
|`sourceContextTagName`|String|Name of the source context tag.|Required|63.0|
|`sourceDataType`|String|Source data type. Possible values are:<ul><li>`String`</li><li>`Integer`</li></ul>|Required|63.0|
|`sourceOperator`|String|Source operator. Possible value:<ul><li>`Equals`</li></ul>|Required|63.0|
|`sourceValues`|String[]|List of source values.|Required|63.0|

