---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 778d43eedbbe18db5b18a0fe602d9acf7fb8b30802916fe09bd6ddaef66254a1
title: Insurance Bulk Census Management (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-insurance-bulk-census-management.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-bulk-census-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f491e130fdfab46bdbe07497191f6b95200052df77b94f805cc7cae9ace95713
products:
  - Insurance
---

# Insurance Bulk Census Management (POST)

Process group census data in bulk.

This API efficiently manages large volumes of member data that are linked to a specific group census ID, simplifying the enrollment and update process for group insurance plans. When processing enrollment census data, this API also updates the member plan details.

## Resource

`{groupCensusId}` is a placeholder.


```nolang
/connect/insurance/census-management/group-censuses/{groupCensusId}/group-census-members/bulk-process
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/census-management/group-censuses/0rlxx000000001aEAA/group-census-members/bulk-process
```

## Available Version

65.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`groupCensusId`|String|ID of the group census.|Required|65.0|

## Request Body for POST


[Bulk Group Census Management Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-bulk-census-mgmt-input.md)

## Response Body for POST

[Bulk Group Census Management](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-bulk-census-mgmt-output.md)

