---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9896ba1825ae57696d376664e1716bd8dd64b65d4b8d5c3d9098b4701bc1a2ec
title: Build Identity Verification Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/identity-verification/connect-resources-build-verification-context.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-build-verification-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: baab2286600f670f2d28569aeada12396bbca6bdc3ec2e7d72db7d8cf43b1777
products:
  - Health
---

# Build Identity Verification Context

Build the context required to perform identity verification.

## Resource


```nolang
/connect/identity-verification/build-context/${processDefinitionName}
```

## Example URI

Replace `{yourInstance.salesforce.com}` with the My Domain host of your Salesforce org, and replace `{vXX.X}` with the API version, including the leading v.


```nolang
https://{yourInstance.salesforce.com}/services/data/{vXX.X}
/connect/identity-verification/build-context/SampleVerificationFlow
```

## Available Version

54.0

## Requires Chatter

No

## HTTP Methods

POST

## Root XML tag

`<buildVerificationContextInput>`

## JSON example


```nolang
{
   "objectName":"Account",
   "selectedRecordId":"001xx000003GZeFAAW"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`objectName`|String|The API name of the caller’s object.|Optional|54.0|
|`selectedRecordId`|String|The record ID of the caller.|Optional|54.0|

## Response Body for POST

[Verification Context Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-verification-context-output.md)

## JSON Example


```nolang
{
  "isSuccess" : true,
  "message" : "Build Context for Identity Verification API called successfully for Process Definition: SampleVerificationFlow",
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
          "dataType" : "Name",
          "developerName" : "SampleAccountName",
          "fieldName" : "Name",
          "fieldType" : "optionalVerifier",
          "label" : "Account Name"
        }, {
          "dataSourceType" : "Salesforce",
          "dataType" : "Text",
          "developerName" : "SampleAccountNumber",
          "fieldName" : "AccountNumber",
          "fieldType" : "optionalVerifier",
          "label" : "Account Number"
        }, {
          "dataSourceType" : "Salesforce",
          "dataType" : "Phone",
          "developerName" : "SamplePhone",
          "fieldName" : "Phone",
          "fieldType" : "optionalVerifier",
          "label" : "Phone"
        }, {
          "dataSourceType" : "Salesforce",
          "dataType" : "Text",
          "developerName" : "SamplePostalCode",
          "fieldName" : "BillingPostalCode",
          "fieldType" : "optionalVerifier",
          "label" : "Billing Zip/Postal Code"
        }, {
          "dataSourceType" : "Salesforce",
          "dataType" : "Name",
          "developerName" : "SampleAccount",
          "fieldName" : "Name",
          "fieldType" : "resultField",
          "label" : "Account Name"
        }, {
          "dataSourceType" : "Salesforce",
          "dataType" : "Text",
          "developerName" : "AccountNumberSample",
          "fieldName" : "AccountNumber",
          "fieldType" : "resultField",
          "label" : "Account Number"
        }, {
          "dataSourceType" : "Salesforce",
          "dataType" : "Phone",
          "developerName" : "SamplePhoneNumber",
          "fieldName" : "Phone",
          "fieldType" : "resultField",
          "label" : "Phone"
        } ]
      }
    } ]
  },
  "selectedSearchResult" : {
    "selectedRecordObject" : [ ]
  },
  "verifiedResult" : {
    "optionalVerifiers" : [ ],
    "requiredVerifiers" : [ ]
  }
}
```

