---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a470ee130afcb6fa89243831efa351b89f3314f6e85d9a2e288fa327244f20d
title: Group Census Member Plan Field Mapper (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-insurance-group-census-map-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-group-census-map-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b131d3d0f3ffa854eeb31d7661806dd56e0a48335138c50c433e7e62b6fe913
products:
  - Insurance
---

# Group Census Member Plan Field Mapper (POST)

Map fields on existing member plans for a group census to the corresponding quote or contract records without creating new records. Use this resource to remap references from quote records to contract records, or from contract records back to quote records. This API lets you reuse the same census across the quote-to-contract lifecycle and vice versa. The API runs asynchronously and returns a request ID that you can use to track the job status.

## Resource

`{censusId}` is a placeholder.


```nolang
/connect/insurance/group-censuses/{censusId}/actions/map-fields
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/group-censuses/0rfxx000000001aEAA/actions/map-fields
```

## Available Version

68.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`censusId`|String|ID of the group census whose fields are mapped in place.|Required|68.0|

## Request Body for POST


[Group Census Field Mapping Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-group-census-field-mapping-input.md)

## Response Body for POST

[Group Census Field Mapping Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-group-census-field-mapping.md)

