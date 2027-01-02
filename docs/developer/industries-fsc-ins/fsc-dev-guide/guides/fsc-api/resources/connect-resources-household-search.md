---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10d78e8a40c460e2276372402174d8ac7f60f245a4cbbd4c5c0bc79c7c845bec
title: Search Households by Name (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-household-search.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-household-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25d1e128c4cc2c57ae08008342af200c7a152a3111acb771f4055829f49d9c65
products:
  - Financial Services
---

# Search Households by Name (GET)

Get households that match the specified name, including the primary member and billing location to help distinguish between multiple matches.

## Resource


```nolang
/connect/households/actions/search
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/households/actions/search?householdName=Smith
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`householdName`|String|Full or partial household name to find the matching households.|Required|68.0|
|`maxResults`|Integer|Maximum number of matching households to return. The default value is `5`.|Optional|68.0|

## Response Body for GET

[Household Search Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-household-search.md)

