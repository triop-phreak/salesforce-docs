---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39b83259a7a94950ed3294ed2960d3ff8e4cf73a689d0e05858a11b4bf91664f
title: Identity Verification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/identity-verification/connect-resources-identity-verification.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-identity-verification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b32ce8173e0add63ead700835497eee48f46b815d8378230e1fde1ac42987b7c
products:
  - Health
---

# Identity Verification

Verify the caller's identity.

## Resource


```nolang
/connect/identity-verification/verification
```

## Example URI

Replace `{yourInstance.salesforce.com}` with the My Domain host of your Salesforce org, and replace `{vXX.X}` with the API version, including the leading v.


```nolang
https://{yourInstance.salesforce.com}/services/data/{vXX.X}
/connect/identity-verification/verification
```

## Available Version

54.0

## Requires Chatter

No

## HTTP Methods

POST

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
|`processDefinition`|[Process Definition Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-process-definition-input.md)|Represents the identity verification process definition.|Required|54.0|
|`selectedSearchResult`|[Selected Search Result Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-selected-search-result-input.md)|Represents the details of the object and fields to appear in the search result.|Required|54.0|
|`verifiedResult`|[Verified Result Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-verified-result-input.md)|Represents the verified result.<br/>Note: Reserved for future use.|Optional|54.0|

## Response Body for POST

[Verification Context Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-verification-context-output.md)

## JSON Example


```nolang
{
  "isSuccess" : true,
  "message" : "Fetched verification information successfully for User Id : 001RM00000141414.",
  "processDefinition" : {
    "layoutType" : "Tab",
    "processDetail" : [ {
      "dataSourceType" : "Salesforce",
      "optionalVerifierCount" : 1,
      "searchObjectName" : "Account",
      "searchResultUniqueIdField" : "Id",
      "searchSequenceNo" : 1,
      "searchType" : "Text-Based",
      "verificationProcessFieldList" : {
        "verificationProcessFields" : [ {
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
        } ]
      }
    } ]
  },
  "selectedSearchResult" : {
    "objectName" : "Account",
    "selectedRecordId" : "001RM00000141414",
    "selectedRecordObject" : [ {
      "developerName" : "SampleAccountName",
      "value" : "Joe Tester"
    }, {
      "developerName" : "SampleAccountNumber",
      "value" : "10014"
    }, {
      "developerName" : "SamplePhone",
      "value" : "6500000014"
    }, {
      "developerName" : "SamplePostalCode",
      "value" : "94566"
    }, {
      "developerName" : "SampleAccount",
      "value" : "Joe Tester"
    }, {
      "developerName" : "AccountNumberSample",
      "value" : "10014"
    }, {
      "developerName" : "SamplePhoneNumber",
      "value" : "6500000014"
    } ]
  },
  "verifiedResult" : {
    "optionalVerifiers" : [ {
      "developerName" : "SampleAccountName",
      "verificationState" : ""
    }, {
      "developerName" : "SampleAccountNumber",
      "verificationState" : ""
    }, {
      "developerName" : "SamplePhone",
      "verificationState" : ""
    }, {
      "developerName" : "SamplePostalCode",
      "verificationState" : ""
    } ],
    "requiredVerifiers" : [ ]
  }
}
```

