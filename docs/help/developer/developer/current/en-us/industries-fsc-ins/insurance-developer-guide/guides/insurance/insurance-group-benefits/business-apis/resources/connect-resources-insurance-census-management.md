---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 524c2767e4c76d08e6720973257318cf24bc8838f40a1bd6fc6465e50d7d2042
title: Insurance Group Census Members (POST, PATCH, DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-insurance-census-management.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-census-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e07656a9138da0716856acf37cbf779f3f700d6d8af5ce4547ebac901727caa3
products:
  - Insurance
---

# Insurance Group Census Members (POST, PATCH, DELETE)

Add (POST) and update (PATCH) group census members. Delete all census members for the specified group census ID.

## Resource

`{groupCensusId}` is a placeholder.


```nolang
/connect/insurance/census-management/group-censuses/{groupCensusId}/group-census-members
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/census-management/group-censuses/0rlxx000000001aEAA/group-census-members
```

## Available Version

65.0

## HTTP Methods

POST, PATCH, DELETE

## Path Parameter for POST, PATCH, and DELETE

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`groupCensusId`|String|ID of the group census.|Required|65.0|

## Request Body for POST


[Insurance Group Census Member Management Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-census-mgmt-input.md)

## Response Body for POST

[Insurance Group Census Member Management](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-census-mgmt-output.md)

## Request Body for PATCH


[Insurance Group Census Member Management Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-census-mgmt-input.md)

## Response Body for PATCH

[Insurance Group Census Member Management](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-census-mgmt-output.md)

## Response Body for DELETE

[Insurance Group Census Member Management](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-census-mgmt-output.md)

