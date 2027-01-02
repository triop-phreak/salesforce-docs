---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 457675d523b9a12011f99be4903177c2e10b59398a102b7d2e94fb18e550206c
title: Identity Verification Search
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/identity-verification/connect-resources-search-identity-record.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-search-identity-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53b81e8b4dc13db5a5863a3ccff1cd55924655532ec52ccbd83e3616f2ad43a6
products:
  - Health
---

# Identity Verification Search

Search the Salesforce record to verify a caller’s identity.

## Resource


```nolang
/connect/identity-verification/search
```

## Example URI

https://_yourInstance.salesforce.com_/services/data/_vXX.X_/connect/identity-verification/search

## Available Version

54.0

## Requires Chatter

No

## HTTP Methods

POST

## Root XML tag

`<searchInput>`

## JSON example


```nolang
{
   "searchTerm":"Joe Tester",
   "verificationContext":{
      "processDefinition":{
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
      }
   }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`searchTerm`|String|The search term for the account to use when performing a search.|Required|54.0|
|`verificationContext`|[Verification Context Input](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/connect_requests_verification_context_input.htm)|The structure that contains the setup data and context required to perform the search.|Required|54.0|

## Response Body for POST

[Search Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-search-output.md)

## JSON Example


```nolang

{
  "isSuccess" : true,
  "message" : "Search is a success",
  "searchResult" : [ {
    "searchFields" : [ {
      "developerName" : "SamplePhone",
      "value" : "6500000014"
    }, {
      "developerName" : "AccountNumberSample",
      "value" : "10014"
    }, {
      "developerName" : "SamplePhoneNumber",
      "value" : "6500000014"
    }, {
      "developerName" : "SampleAccount",
      "value" : "Joe Tester"
    }, {
      "developerName" : "SampleAccountName",
      "value" : "Joe Tester"
    }, {
      "developerName" : "SampleAccountNumber",
      "value" : "10014"
    }, {
      "developerName" : "SamplePostalCode",
      "value" : "94566"
    }, {
      "developerName" : "Id",
      "value" : "001RM00000141414"
    } ]
  } ],
  "searchResultHeader" : [ {
    "dataType" : "Phone",
    "developerName" : "SamplePhone",
    "displayLabel" : "Phone"
  }, {
    "dataType" : "Text",
    "developerName" : "AccountNumberSample",
    "displayLabel" : "Account Number"
  }, {
    "dataType" : "Phone",
    "developerName" : "SamplePhoneNumber",
    "displayLabel" : "Phone"
  }, {
    "dataType" : "Name",
    "developerName" : "SampleAccount",
    "displayLabel" : "Account Name"
  }, {
    "dataType" : "Name",
    "developerName" : "SampleAccountName",
    "displayLabel" : "Account Name"
  }, {
    "dataType" : "Text",
    "developerName" : "SampleAccountNumber",
    "displayLabel" : "Account Number"
  }, {
    "dataType" : "Text",
    "developerName" : "SamplePostalCode",
    "displayLabel" : "Billing Zip/Postal Code"
  }, {
    "dataType" : "Lookup",
    "developerName" : "Id",
    "displayLabel" : "Account ID"
  } ]
}
```

