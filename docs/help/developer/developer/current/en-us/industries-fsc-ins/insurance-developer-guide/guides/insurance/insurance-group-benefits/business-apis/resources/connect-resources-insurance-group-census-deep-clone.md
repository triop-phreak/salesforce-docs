---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08f985cf3dbdfb69ea2e7c558af11fa96c6eb2bb138644214ad5eb3d39d01a94
title: Deep Clone Group Census (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-insurance-group-census-deep-clone.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-group-census-deep-clone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c328e9d341243959f5e8efbc9c81bb126ed6368c849cb273644e09d8ab27a948
products:
  - Insurance
---

# Deep Clone Group Census (POST)

Clone a group census and its hierarchy, including members, member plans, and plan attributes. Use this API to copy one census data into another, apply field-level overrides, and optionally filter or remap member plan references. This API clones all reference data linked to the group census ID and supports field-level transformations to add to new values on existing data. You can apply filters to select the specific records to clone, such as filtering group census member plans by quote ID, and can use custom context definitions to include unique fields and specialized mappings.

## Resource

`{censusId}` is a placeholder.


```nolang
/connect/insurance/group-censuses/{censusId}/actions/deep-clone
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/group-censuses/0rfxx000000001aEAA/actions/deep-clone
```

## Available Version

68.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`censusId`|String|ID of the source group census to clone.|Required|68.0|

## Request Body for POST


[Group Census Deep Clone Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-group-census-deep-clone-input.md)

## Response Body for POST

[Group Census Deep Clone Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-group-census-deep-clone.md)

