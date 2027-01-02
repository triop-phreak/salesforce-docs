---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b7fa47c766c575de81dfd0cb9aed4f180c5a906bae01d5f5ee3783ad4781391
title: External Storage Search Status (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-content-hub-external-search-status.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-content-hub-external-search-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e55dad98855e31b60a09ebf427c6d5c7cbe34f0bc607b083606797894701efef
products:
  - Public Sector
---

# External Storage Search Status (GET)

Check whether external storage search is configured and available for the current org before you run a search.

## Resource


```nolang
/connect/contenthub-externalsearch/status
```

## Available Version

68.0 and later

## HTTP Methods

GET

Query the availability of external storage search so a client can decide whether to expose search functionality. Call this resource before [Search External Storage (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-content-hub-external-search.md) and use the returned `message` to explain the current state to users.

## Response Body for GET

[External Storage Search Status](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-external-storage-search-status.md)

### Properties

|Status Code|Description|
|-----------|-----------|
|200|The status check completed successfully.|
|403|The user doesn't have access to this resource.|

