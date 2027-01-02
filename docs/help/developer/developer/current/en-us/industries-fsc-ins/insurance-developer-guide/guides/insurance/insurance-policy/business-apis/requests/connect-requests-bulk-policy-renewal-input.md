---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e03e258cabc5fbec9a49c0381412ab9c46901370a89eda06d2b09bbeb1c4bd52
title: Bulk Policy Renewal Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/requests/connect-requests-bulk-policy-renewal-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-bulk-policy-renewal-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4626d9f3fd8fe82c6530c83250adddb7759aa13caf0f0b3c0d2f59d275af7fa
products:
  - Insurance
---

# Bulk Policy Renewal Input

Input representation of bulk policy renewal details.

## JSON Example


```nolang
{
 "contextId": "54920265842e1b61496c38b7e2202f6f0aff8123ad2f19fe17ac68f7fc1c60b3",
 "insurancePolicy": {
   "policyName": "Demo Test Policy 9",
   "policyNumber": "test renew policy",
   "effectiveFromDate": "2025-03-15",
   "effectiveToDate": "2026-03-15"
 },
 "transactionRecord":{
   "name": "Renew Payment"
 },
"additionalFields":{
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
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`policyIds`|String[]|List of policy IDs for renewing the policy.|Optional|63.0|
|`pricingProcedure`|String|Procedure to be used for renewal pricing.| |63.0|
|`renewMode`|String|Mode that's used for renewing the policy.| |63.0|

