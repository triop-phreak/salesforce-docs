---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75340f84384aeef2e019ceead1c7ec6364c399b8536822df122543eee06f762b
title: Member Policies Adjustment for Contract Endorsement (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-insurance-group-census-apply-contract-adjustment.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-group-census-apply-contract-adjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71a6c4490dac647171feab1dccf0b21837108c17cb7ca9b7adfb532fb68040fc
products:
  - Insurance
---

# Member Policies Adjustment for Contract Endorsement (POST)

Apply mid-term contract adjustments to the eligible member policies. Use this resource after an endorsed contract version is created so that member policies reflect the contract changes. This API runs asynchronously and returns a request ID that you can use to track the job status.

## Resource

`{censusId}` is a placeholder.


```nolang
/connect/insurance/group-censuses/{censusId}/policies/actions/apply-contract-adjustment
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/group-censuses/0rfxx000000001aEAA/policies/actions/apply-contract-adjustment
```

## Available Version

68.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`censusId`|String|ID of the group census whose eligible member policies are updated based on contract mid-term adjustment.|Required|68.0|

## Request Body for POST


[Insurance Group Endorsement Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-group-endorsement-input.md)

## Response Body for POST

[Insurance Group Endorsement Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-group-endorsement.md)

