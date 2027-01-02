---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 782a797f2fd5b0bc4ed7bda15fecbe6fa4cb4a2bc10896dec82eb038358f61e1
title: Generate Census Information from Policies for Contract (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-generate-census-from-contract.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-generate-census-from-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19afedaf197fdec3b4c5ffbc4c0c66975e1b02e07016ecac5da01f60f35b62e1
products:
  - Insurance
---

# Generate Census Information from Policies for Contract (POST)

Generate a group census along with member and optional plan configuration from the active policies on an existing group benefits contract. You can optionally filter based on contract group plans, contacts, or person accounts. This API runs asynchronously and returns a request ID that you can use to track the job or retry a failed run.

## Resource

`{contractId}` is a placeholder.


```nolang
/connect/insurance/contracts/{contractId}/actions/generate-census
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/contracts/800xx0000004C92AAE/actions/generate-census
```

## Available Version

68.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`contractId`|String|ID of the insurance contract whose policies are used to generate the group census.|Required|68.0|

## Request Body for POST


[Insurance Generate Census Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-generate-census-input.md)

## Response Body for POST

[Insurance Generate Census Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-generate-census.md)

