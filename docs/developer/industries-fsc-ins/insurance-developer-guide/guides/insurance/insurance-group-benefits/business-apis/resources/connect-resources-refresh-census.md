---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3cab5088bbddaa048af612d84e8f2516f991bf432d999557fffa984455aadde
title: Update Group Census (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-refresh-census.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-refresh-census.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff5b883056208574f1cf1e27c8d1d02756aef7994d5c3c848d3ba375496925f2
products:
  - Insurance
---

# Update Group Census (PATCH)

Update a group census from policy enrollments and endorsements on an existing group benefits contract for a specified date range. This API runs asynchronously and returns a request ID that you can use to track the job or retry a failed run.

## Resource

`{contractId}` is a placeholder.


```nolang
/connect/insurance/contracts/{contractId}/actions/refresh-census
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/contracts/800xx0000004C92AAE/actions/refresh-census
```

## Available Version

68.0

## HTTP Methods

PATCH

## Path Parameter for PATCH

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`contractId`|String|ID of the insurance contract whose policy enrollments and endorsements are used to update the group census.|Required|68.0|

## Request Body for PATCH


[Update Group Census Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-refresh-census-input.md)

## Response Body for PATCH

[Update Group Census Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-refresh-census.md)

