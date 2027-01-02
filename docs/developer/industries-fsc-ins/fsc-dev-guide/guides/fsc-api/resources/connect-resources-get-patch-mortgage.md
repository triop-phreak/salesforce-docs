---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40e69662024345f08f9ba3e0e36a91220648b5baf60fc588d1351da5eb4c4265
title: Mortgage Application
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-get-patch-mortgage.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-get-patch-mortgage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b08034196f5d1d3f66245e2fc3fb4913dc45e0b372e3ba5d8695b743142215a
products:
  - Financial Services
---

# Mortgage Application

Use a single API call to get and update mortgage application information like borrowers, declarations, incomes, addresses, financial transactions, liabilities, assets, properties, and title holders. You can use both the `loanApplicationId` and the `externalID` of an external system to get a mortgage application.

## Resource


```nolang
/connect/financialservices/mortgages/LOAN_ID
```

## Available Version

48.0

## Authentication

Use OAuth to connect to Salesforce and get an access token. Pass the access token in your requests.

## HTTP Methods

GET, PATCH

## Path Parameters

|Parameter Name|Type|Description|Required|Available version|
|--------------|----|-----------|--------|-----------------|
|_loanId_|String|`id` or `externalId` associated with a loan application.|Yes|48.0|

## Request Body JSON Example


```nolang
{
  "amortizationTerm": 30
}
```

## Response Body for GET and PATCH

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`message`|String|Error message, if any.|Small, 48.0|48.0|
|`result`|[Mortgage Information Output](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-get-mortgage-result.md)[]|Data of the mortgage result.|Small, 48.0|48.0|

## Sample Response Body for GET and PATCH


```nolang
{
  "result" : {
    "accountId" : "001RM000004Xra2YAC",
    "assets" : [ ],
    "borrowers" : [ ],
    "createdById" : "005RM000001vbghYAA",
    "createdDate" : "2019-11-06T19:29:10.000Z",
    "extendedFields" : [ ],
    "externalId" : "tt2",
    "financials" : [ ],
    "hasOtherLoanFeature" : false,
    "hasPrepaymentPenalty" : false,
    "id" : "0cdRM00000000n5YAA",
    "isBalloon" : false,
    "isBorrowerInCommunityPropState" : false,
    "isConstructionToPermanent" : false,
    "isContractForDeed" : false,
    "isDeleted" : false,
    "isEnergyRelatedImprovement" : false,
    "isInterestOnly" : false,
    "isNegativeAmortization" : false,
    "isPropInCommunityPropState" : false,
    "isRenovation" : false,
    "isSingleClosing" : false,
    "isSubjectToPriorityLien" : false,
    "isTempIntRateBuydown" : false,
    "lastModifiedById" : "005RM000001vbghYAA",
    "lastModifiedDate" : "2019-11-06T19:31:07.000Z",
    "lastReferencedDate" : "2019-11-06T19:35:31.000Z",
    "lastViewedDate" : "2019-11-06T19:35:31.000Z",
    "liabilities" : [ ],
    "name" : "tt2",
    "ownerId" : "005RM000001vbghYAA",
    "properties" : [ ],
    "systemModstamp" : "2019-11-06T19:31:07.000Z",
    "titleHolders" : [ {
      "createdById" : "005RM000001vbghYAA",
      "createdDate" : "2019-11-06T19:29:10.000Z",
      "extendedFields" : [ ],
      "externalId" : "tt1",
      "id" : "0cTRM000000009e2AA",
      "isCurrentTitleHolder" : false,
      "isDeleted" : false,
      "lastModifiedById" : "005RM000001vbghYAA",
      "lastModifiedDate" : "2019-11-06T19:31:07.000Z",
      "lastReferencedDate" : "2019-11-06T19:31:07.000Z",
      "lastViewedDate" : "2019-11-06T19:31:07.000Z",
      "loanApplicationId" : "0cdRM00000000n5YAA",
      "name" : "tt2",
      "systemModstamp" : "2019-11-06T19:31:07.000Z"
    } ]
  }
}
```

