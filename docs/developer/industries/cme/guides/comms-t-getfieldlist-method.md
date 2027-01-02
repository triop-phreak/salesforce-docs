---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87bf1d5a1b697641b58bbf1c5ce4a127482da40b012fac5cf761d34dd394ff5a
title: getFieldList Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-getfieldlist-method.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-getfieldlist-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 338aa1d835c5ea3822f9fb74584438b98a8ac198f3342ac1ed7fb5fcc0f58e56
products:
  - Industry Solutions
---
# getFieldList Method

Returns the configured fields in `FieldSet__c` for a specific feature name.



## Class






## Input Parameters



| Parameter   | Required | Description                                                 |
| ----------- | -------- | ----------------------------------------------------------- |
| featureName | Required | Name of feature name mentioned in Field Setting records.    |
| objectName  | Required | Name of the object. Example: `vlocity_cmt__ServicePoint__c` |

## Output Parameters

| Parameter | Description              |
| --------- | ------------------------ |
| result    | Returns array of fields. |

## Example Input Data



```
{"featureName":"MultiServiceMasterCartFields","objectName":"Quote"}
```

## Example Output Data



```
{"result":[{"displaySequence":1,"objectAPIName":"vlocity_cmt__ServicePoint__c","objectName":"vlocity_cmt__ServicePoint__c","fieldLabel":"Market Identifier","fieldAPIName":"vlocity_cmt__MarketIdentifier__c","fieldName":"vlocity_cmt__MarketIdentifier__c"},{"displaySequence":2,"objectAPIName":"vlocity_cmt__Premises__c","objectName":"vlocity_cmt__ServicePoint__c","fieldLabel":"Street Address","fieldAPIName":"vlocity_cmt__StreetAddress__c","fieldName":"vlocity_cmt__PremisesId__r.vlocity_cmt__StreetAddress__c"},{"displaySequence":3,"objectAPIName":"vlocity_cmt__Premises__c","objectName":"vlocity_cmt__ServicePoint__c","fieldLabel":"City","fieldAPIName":"vlocity_cmt__City__c","fieldName":"vlocity_cmt__PremisesId__r.vlocity_cmt__City__c"},{"displaySequence":4,"objectAPIName":"vlocity_cmt__Premises__c","objectName":"vlocity_cmt__ServicePoint__c","fieldLabel":"Postal Code","fieldAPIName":"vlocity_cmt__PostalCode__c","fieldName":"vlocity_cmt__PremisesId__r.vlocity_cmt__PostalCode__c"},{"displaySequence":5,"objectAPIName":"vlocity_cmt__ServicePoint__c","objectName":"vlocity_cmt__ServicePoint__c","fieldLabel":"Utility Provider","fieldAPIName":"vlocity_cmt__UtilityProvider__c","fieldName":"vlocity_cmt__UtilityProvider__c"},{"displaySequence":6,"objectAPIName":"vlocity_cmt__ServicePoint__c","objectName":"vlocity_cmt__ServicePoint__c","fieldLabel":"Average Monthly Usage","fieldAPIName":"vlocity_cmt__AverageMonthlyUsage__c","fieldName":"vlocity_cmt__AverageMonthlyUsage__c"},{"displaySequence":7,"objectAPIName":"vlocity_cmt__ServicePoint__c","objectName":"vlocity_cmt__ServicePoint__c","fieldLabel":"Load Profile","fieldAPIName":"vlocity_cmt__LoadProfile__c","fieldName":"vlocity_cmt__LoadProfile__c"},{"displaySequence":8,"objectAPIName":"vlocity_cmt__ServicePoint__c","objectName":"vlocity_cmt__ServicePoint__c","fieldLabel":"Voltage Level","fieldAPIName":"vlocity_cmt__VoltageLevel__c","fieldName":"vlocity_cmt__VoltageLevel__c"}],"error":"OK"}
```
