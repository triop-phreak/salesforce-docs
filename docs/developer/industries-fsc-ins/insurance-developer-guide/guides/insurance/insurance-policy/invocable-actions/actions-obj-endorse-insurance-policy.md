---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 198c24dd7b982b64a4d1303dc4c5395a4edc7299baa3e5a6ede1221637303214
title: Endorse Insurance Policy Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/invocable-actions/actions-obj-endorse-insurance-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-endorse-insurance-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c036992421c93e5b517a053046178b8847012d3d5171ae75c249395f00c8c05
products:
  - Insurance
---

# Endorse Insurance Policy Action

Endorse an insurance policy by using a set of user inputs that represent policy details.

This action is available in API version 63.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/endorseInsurancePolicy`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Details|
|-----|-------|
|`endorsePolicyIAInputRep`|**Type**<br/>Apex-defined<br/>**Description**<br/>An Apex ConnectApi.EndorsePolicyIAInputRep record that contains the details of the policy to be endorsed. To calculate billing, specify `billingRecord` details if Career Billing is enabled in your org.|

## Outputs

|Output|Details|
|------|-------|
|`endorsedPolicyId`|**Type**<br/>String<br/>**Description**<br/>ID of the endorsed insurance policy.|

## Example

Sample Request.


```nolang
{ 
"inputs": [
       {
           "EndorsePolicyIAInputRep": {
               "contextId": "5dbc40312f69b2d8cb4e7042a700d06f32fc5b9df7de3eabc94aa19a66ed77b3",
               "policyId": "0YTxx00000001IfGAI",
               "effectiveDate" : "2024-06-06",
               "insurancePolicy": {
                   "policyName": "Endorsed Test Auto Ins policy",
                   "policyNumber": "PLC5678987"
               },
               "transactionRecord": {
                   "name": "Endorsed Policy Transaction"
               },
               "billingRecord":{
                   "billDayOfMonth": 15,
                   "billToContact": "003xx000000001aEAA"
                 },
               "additionalInput": [
                   {
                       "instanceKey": "AutoBundle2",
                       "additionalFieldsList": [
                           {
                               "key":"AssetDescription__c",
                               "value": "Test_AssetDescription__c"
                           },
                           {
                               "key":"SourceSystem",
                               "value": "Test_SourceSystem"
                           }
                       ]
                   },
                   {
                       "instanceKey": "AutoDriver",
                       "additionalFieldsList":[
                           {
                               "key": "ParticipantName",
                               "value": "Test_ParticipantName"
                           },
                           {
                               "key":"Participant_Hometown__c",
                               "value": "Test_Participant_Hometown__c"
                           }
                       ]
                   },
                   {
                       "instanceKey": "AutoRoot",
                       "additionalFieldsList": [
                           {
                               "key": "Primary_Policy_Holder__c",
                               "value": "Test_Primary_Policy_Holder__c"
                           },
                           {
                               "key":"PolicyDescription",
                               "value": "Test_PolicyDescription"
                           }
                       ]
                   },
                   {
                       "instanceKey": "AutoBundle2_AutoComp1",
                       "additionalFieldsList": [
                           {
                               "key": "Coverage_Description__c",
                               "value": "Test_Coverage_Description__c"
                           },
                           {
                               "key": "Description",
                               "value": "Test_Description"
                           }
                       ]
                   }
               ]
           }
          
       }
   ]
}
```

Sample Response


```nolang
[
  {
    "actionName": "endorseInsurancePolicy",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "endorsedPolicyId": "0YTSG000000PgVV4A0"
    },
    "sortOrder": -1,
    "version": 1
  }
]

```

