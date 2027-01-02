---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35ee3603d1963f040c56ef27a7d7b5e274c8d542f17684a9c6a42448eb907faf
title: Group Enrollment (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-group-enrollment.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-group-enrollment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0076eba57f40fc43b9e31951a4ca5d7e81e2f9b0513f514ced30d1b1e05212b
products:
  - Insurance
---

# Group Enrollment (POST)

Enroll all members of a group census in their selected group benefit insurance plans as a single asynchronous bulk operation. The API response returns the ID of the bulk request so that you can track the enrollment job.

## Resource

`{censusId}` is a placeholder.


```nolang
/connect/insurance/group-censuses/{censusId}/policies
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/group-censuses/0rlxx000000001aEAA/policies
```

## Available Version

65.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`censusId`|String|ID of the group census whose members you want to enroll in their selected group benefit plans.|Required|65.0|

## Request Body for POST


[Group Enrollment Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-group-enrollment-input.md)

## Response Body for POST

[Group Enrollment Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-group-enrollment-output.md)

