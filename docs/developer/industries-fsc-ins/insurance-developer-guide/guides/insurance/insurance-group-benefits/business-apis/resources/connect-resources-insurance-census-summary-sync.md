---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96aa62a2fde2164abafe7a03053eafa5ca735706b3f85bb15c766a84145a80b1
title: Insurance Census Summary Sync (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-insurance-census-summary-sync.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-census-summary-sync.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f568c1765b74468d6d3aac6f667f94c31f6bdea6b54ea07985003bb90dc3755
products:
  - Insurance
---

# Insurance Census Summary Sync (POST)

Synchronize and recalculate the summary data for a group census.

This API uses the group census ID to synchronize the group census summary and group census group class summary data. Although this API uses POST method, it doesn't require a request body.

## Resource

`{groupCensusId}` is a placeholder.


```nolang
/connect/insurance/census-management/group-censuses/{groupCensusId}/sync-summary
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/census-management/group-censuses/0rlxx000000001aEAA/sync-summary
```

## Available Version

65.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`groupCensusId`|String|ID of the group census.|Required|65.0|

## Response Body for POST

[Insurance Census Summary Sync Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-census-summary-sync-output.md)

