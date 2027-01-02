---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3bb876d5ed6d30a3426f73aa50f0be4ffb8813b4d9da237f4e98819f3da0efc
title: Insurance Group Census Members Delete (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-insurance-census-management-delete.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-census-management-delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d3602d2729ea5cb14ef44ab574cddf0c02a7c8dc97d1807dc27f955c3236197
products:
  - Insurance
---

# Insurance Group Census Members Delete (POST)

Delete one or more census members of the specified group census ID.

## Resource

`{groupCensusId}` is a placeholder.


```nolang
/connect/insurance/census-management/group-censuses/{groupCensusId}/group-census-members/delete
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/census-management/group-censuses/0rlxx000000001aEAA/group-census-members/delete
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


[Insurance Delete Census Member Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-delete-census-mgmt-input.md)

## Response Body for POST

[Insurance Group Census Member Management](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-census-mgmt-output.md)

