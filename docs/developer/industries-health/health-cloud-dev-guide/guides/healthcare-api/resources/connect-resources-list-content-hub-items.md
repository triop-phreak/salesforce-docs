---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 764edb99a6902cfe96f506b8e74d8b1a1e231374721656ef99c314613519c033
title: Content Hub Items (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-list-content-hub-items.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-list-content-hub-items.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1580ebcf01cb65e22637502a75f2acaeaf41da637648e3bc9a7ea1a0533be5b1
products:
  - Health
---

# Content Hub Items (GET)

Lists items, including folders and files, inside a Content Hub repository.

## Resource


```nolang
/connect/document-ai-automation/content-hub/repositories/{repositoryId}/items
```

## Available Version

68.0

## HTTP Methods

GET

## Parameters

|Parameter Name|Type|Parameter Type|Required|Description|
|--------------|----|--------------|--------|-----------|
|`repositoryId`|String|Path|Required|The 15- or 18-character Salesforce ID of the Content Hub repository.|
|`parentExternalId`|String|Query|Optional|Parent identifier of a folder. Omit this parameter to retrieve items at the root level.|

## Response Body for GET

[Content Hub Item Collection](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-content-hub-item-collection.md)

