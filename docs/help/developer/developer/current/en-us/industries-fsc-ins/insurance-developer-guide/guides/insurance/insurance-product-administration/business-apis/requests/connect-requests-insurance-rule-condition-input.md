---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a91feba0e2406e4964dc45910d71398f1a9f6c75b9b0edae7ccd9db4febbe1dc
title: Insurance Rule Condition Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-product-administration/business-apis/requests/connect-requests-insurance-rule-condition-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-rule-condition-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f481aae511c8d9ec480245a48c768c6f04f32ba284a3be361c2847b962db089
products:
  - Insurance
---

# Insurance Rule Condition Input

Input representation details of insurance rule condition.

## JSON Example


```nolang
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
|`attributeId`|String|ID of the attribute.|Required|63.0|
|`attributeName`|String|Name of the attribute.|Required|63.0|
|`attributePicklistValueId`|String|ID of the attribute picklist value.|Required|63.0|
|`conditionIndex`|Integer|Index of the rule condition.|Required|63.0|
|`contextTagName`|String|Tag name of the context.|Required|63.0|
|`dataType`|String|Data type of the attribute.|Required|63.0|
|`operator`|String|Type of operator. Possible values are:<ul><li>`Equals`</li><li>`LessThan`</li></ul>|Required|63.0|
|`type`|String|Type of rule condition.|Required|63.0|
|`values`|String[]|List of values.|Required|63.0|

