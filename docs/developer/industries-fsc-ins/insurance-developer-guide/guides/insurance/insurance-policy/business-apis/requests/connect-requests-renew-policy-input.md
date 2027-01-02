---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2533a8d5117b41a38aee0ecbb3d9ffa73424d210c6bd09cd6f2a7aec13354394
title: Renew Policy Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/requests/connect-requests-renew-policy-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-renew-policy-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fa040a1c44f62a06bf21b8d097a09387ed480c72718d5a7efff669936ededa1
products:
  - Insurance
---

# Renew Policy Input

Input representation of the details to renew an insurance policy.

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
"billingRecord": {
    "billDayOfMonth": 15,
    "billToContact": "003xx000000001aEAA"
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
|`additionalFields`|[Additional Fields Map Value](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-additional-fields-map-value.md)[]|JSON structure that’s used to add custom or standard fields to the `InsurancePolicy`, `InsurancePolicyAsset`, `InsurancePolicyCoverage`, and `InsurancePolicyParticipant` objects. The values for `additionalFields` take precedence over the context or the `insurancePolicy` JSON. This is applicable only for the endorsed policy version. Address and Geolocation field types are not supported as additional fields.|Optional|63.0|
|`billingRecord`|[Insurance Policy Billing Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-policy-billing-info-input.md)|Billing details to calculate billing when renewing the policy.|Optional|67.0|
|`contextId`|String|Priced context ID of the policy or quote that's used to renew the policy.|Required|63.0|
|`insurancePolicy`|[Insurance Policy Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-policy-input.md)[]|JSON structure that’s used to renew the policy. It contains fields and values from the Insurance Policy object.|Optional|63.0|
|`transactionRecord`|[Insurance Policy Transaction Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-policy-transaction-input.md)[]|JSON structure that's used to override the transaction information.|Optional|63.0|

