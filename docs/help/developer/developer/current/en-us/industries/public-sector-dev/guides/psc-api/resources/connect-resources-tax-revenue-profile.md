---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0658a3d6594fb2e0a271927b87df1011bddbe9670d1fdf82b2edcb5d081d9f7
title: Tax Revenue Profile (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-tax-revenue-profile.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-tax-revenue-profile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fb08bf9eb5fa1ef72ca0f74879df06645b8593a32fcc8abf50e964feab39953
products:
  - Public Sector
---

# Tax Revenue Profile (POST)

Returns the logged-in taxpayer's display name and available filing years. This POST has no request body.

## Resource


```nolang
/connect/public-sector/tax-revenue/tax-account/profile
```

## Available Version

68.0

## HTTP Methods

POST

## Response Status Codes

The taxpayer is the logged-in user. Request-level failures use these status codes. Error messages are generic.

|Status Code|Error Code|Description|
|-----------|----------|-----------|
|200| |The profile was returned.|
|400|`RESOURCE_NOT_FOUND`|The requested taxpayer record was not found.|
|403| |Access denied. The caller lacks the permissions that gate this resource.|
|404|`RESOURCE_NOT_FOUND`|Your tax records are not available yet. Please contact your tax agency for assistance.|
|500|`UNKNOWN_EXCEPTION`|A required data service is temporarily unavailable, tax information isn't set up yet, the taxpayer record can't be uniquely identified, or Identity Resolution is missing or misconfigured. The message tells the caller to try again or contact the tax agency.|

## Request Body for POST

This POST has no request body. The logged-in user determines the tax account.

## Response Body for POST

[Tax Revenue Profile](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-tax-revenue-profile.md)

