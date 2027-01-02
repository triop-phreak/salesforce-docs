---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9834572c2255fba8aa748f05b44809c002ae2b4b1247d27ac45b6c4775ed65e1
title: Create Endorsement or Renewal Quote From Insurance Contract (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-create-quote-from-contract.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-create-quote-from-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b82405d5126ba526efabc87c9d671c39654fcc9543b3d87785d25140c562df28
products:
  - Insurance
---

# Create Endorsement or Renewal Quote From Insurance Contract (POST)

Create an endorsement or renewal quote from an existing group benefits contract, including the quote structure and line items, without re-entering contract details manually.

## Resource

`{contractId}` is a placeholder.


```nolang
/connect/insurance/contracts/{contractId}/actions/generate-quote
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/contracts/800xx0000004C92AAE/actions/generate-quote
```

## Available Version

68.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`contractId`|String|ID of the insurance contract.|Required|68.0|

## Request Body for POST


[Insurance Create Quote From Contract Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-create-quote-from-contract-input.md)

## Response Body for POST

[Insurance Create Quote From Contract Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-create-quote-from-contract-output.md)

