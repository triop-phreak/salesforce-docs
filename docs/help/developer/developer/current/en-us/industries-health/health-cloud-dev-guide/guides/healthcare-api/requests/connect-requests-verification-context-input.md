---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4100f73d08ae892e49b95dbdb9744fb6497ba9746aaea0336f3fe0fee93e6201
title: Verification Context Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-verification-context-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-verification-context-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8da19fc3aceb0404b953ea00a2dcd368956aa64e416848ed7204e34532938d93
products:
  - Health
---

# Verification Context Input

Input representation for verification context.

## Root XML tag

`<verificationContext>`

## JSON example


```nolang
{
   "processDefinition":{
      "layoutType":"Tab",
      "processDetail":{
         "processDetailList":[
               {
                  "verificationProcessFieldList":{
                     "verificationProcessFields":[
                          {
                            "dataSourceType" : "Salesforce",
                            "developerName" : "SampleAccountName",
                            "fieldName" : "Name",
                            "fieldType" : "optionalVerifier",
                            "label" : "Account Name"
                          }, {
                            "dataSourceType" : "Salesforce",
                            "developerName" : "SampleAccountNumber",
                            "fieldName" : "AccountNumber",
                            "fieldType" : "optionalVerifier",
                            "label" : "Account Number"
                          }, {
                            "dataSourceType" : "Salesforce",
                            "developerName" : "SamplePhone",
                            "fieldName" : "Phone",
                            "fieldType" : "optionalVerifier",
                            "label" : "Phone"
                          }, {
                            "dataSourceType" : "Salesforce",
                            "developerName" : "SamplePostalCode",
                            "fieldName" : "BillingPostalCode",
                            "fieldType" : "optionalVerifier",
                            "label" : "Billing Zip/Postal Code"
                          }, {
                            "dataSourceType" : "Salesforce",
                            "developerName" : "SampleAccount",
                            "fieldName" : "Name",
                            "fieldType" : "resultField",
                            "label" : "Account Name"
                          }, {
                            "dataSourceType" : "Salesforce",
                            "developerName" : "AccountNumberSample",
                            "fieldName" : "AccountNumber",
                            "fieldType" : "resultField",
                            "label" : "Account Number"
                          }, {
                            "dataSourceType" : "Salesforce",
                            "developerName" : "SamplePhoneNumber",
                            "fieldName" : "Phone",
                            "fieldType" : "resultField",
                            "label" : "Phone"
                          }
                     ]
                  },
                  "searchType": "Text-Based",
                  "searchSequenceNo": 1,
                  "searchResultUniqueIdField": "Id",
                  "searchObjectName": "Account",
                  "optionalVerifierCount": 1,
                  "dataSourceType": "Salesforce"
               }
          ]
      }
   },
   "selectedSearchResult":{
      "objectName":"Account",
      "selectedRecordId":"001RM00000141414",
      "selectedRecordObject":{
         "selectedRecordObjectList":[]
      }
   }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`processDefinition`|[Process Definition Input](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-process-definition-input.md)|Represents the identity verification process definition.|Required|54.0|
|`selectedSearchResult`|[Selected Search Result Input](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-selected-search-result-input.md)|Represents the details of the object and fields to appear in the search result.|Required|54.0|
|`verifiedResult`|[Verified Result Input](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-verified-result-input.md)|Represents the verified result.<br/>Note: Reserved for future use.|Optional|54.0|

