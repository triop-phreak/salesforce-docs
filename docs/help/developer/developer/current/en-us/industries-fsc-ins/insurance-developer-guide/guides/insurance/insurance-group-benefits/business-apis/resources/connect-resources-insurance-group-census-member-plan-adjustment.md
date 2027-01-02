---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e694d08ea52ad0a414518ea34f505c7c488cbda67c1cc73b3d11b885b7d2323
title: Policy Management for Member Mid-Term Adjustment (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-insurance-group-census-member-plan-adjustment.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-group-census-member-plan-adjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 119fe3fa02aa7473cbe97c85ffe16cbbd9a42f889fc7d5e42175968933879c65
products:
  - Insurance
---

# Policy Management for Member Mid-Term Adjustment (POST)

Apply mid-term adjustments to member policies in bulk to support new hires, terminations, or life events such as birth, marriage, or promotions. You can use the existing flow or provide a custom flow with custom actions. This API runs asynchronously and returns an ID to track the job.

## Resource

`{censusId}` is a placeholder.


```nolang
/connect/insurance/group-censuses/{censusId}/policies/member-plan-adjustment
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/group-censuses/0rfxx000000001aEAA/policies/member-plan-adjustment
```

## Available Version

68.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`censusId`|String|ID of the group census whose member plans are updated based on contract mid-term adjustment. The group census type must be eligible for mid-term adjustment.|Required|68.0|

## Request Body for POST


[Insurance Group Adjustment Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-group-adjustment-input.md)

## Response Body for POST

[Insurance Group Adjustment Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-group-adjustment.md)

