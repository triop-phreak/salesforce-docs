---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c05ce92d430c82dc4e369ff3fcf2aa32c1930f345c1e7bde43ac5a73317fe1d0
title: Update Census Information from Policies for Contract (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-upsert-members.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-upsert-members.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ceadab0d16ff24fdc85fceecb96cb0f58459ad7c05861c0866be963e9583c343
products:
  - Insurance
---

# Update Census Information from Policies for Contract (POST)

Update a group census with member and optional plan configuration from the active policies on an existing group benefits contract for changes after the last census generation. You can optionally filter based on contract group plans, contacts, or person accounts. This API runs asynchronously and returns a request ID that you can use to track the job or retry a failed run.

## Resource

`{contractId}` is a placeholder.


```nolang
/connect/insurance/contracts/{contractId}/actions/upsert-members
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/contracts/800xx0000004C92AAE/actions/upsert-members
```

## Available Version

68.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`contractId`|String|ID of the insurance contract whose policy data is used to generate or update group census member information.|Required|68.0|

## Request Body for POST


[Insurance Generate Refresh Census Members Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-generate-refresh-census-members-input.md)

## Response Body for POST

[Insurance Generate Refresh Census Members Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-generate-refresh-census-members.md)

