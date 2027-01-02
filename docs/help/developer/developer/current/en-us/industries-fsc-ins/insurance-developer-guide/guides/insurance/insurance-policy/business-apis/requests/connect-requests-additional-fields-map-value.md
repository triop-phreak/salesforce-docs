---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5429a77faecaefd8d3bec44ee375321fa1af5b04ffbce66a607556bc7304c809
title: Additional Fields Map Value
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/requests/connect-requests-additional-fields-map-value.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-additional-fields-map-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 281cfb5688d6e380cb8b8842a1daa9695ffcc07385de4543ffc8bc190dac867b
products:
  - Insurance
---

# Additional Fields Map Value

Input representation for the AdditionalFieldsMapValue wrapper object that's used as child wrapper of AdditionalFieldsMap.

## JSON Example


```nolang
additionalFields":{
      "additionalFieldsList":[
         {
            "additionalFieldsMapValue":{
               "instanceKey":"autoRoot",
               "fields":{
                  "Checkbox__c":"true",
                  "Currency__c":123456,
                  "Date__c":"2024-11-30",
                  "DateTime__c":"2024-12-31T01:34:00.000Z",
                  "Email__c":"testuser@sf.com"
               }
            }
         }

  {
           "additionalFieldsMapValue":{
             "instanceKey":"autoDriver",
              "fields":{
                 "TextEncr__c":"233345675676",
                 "Url__c":"https://thisistest.com",
                  "Time__c":"12:05:00.000Z"
           }
        }
     }
      ]
   }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields​MapValue`|Object|JSON map that contains the fields to be updated.|Required|63.0|

