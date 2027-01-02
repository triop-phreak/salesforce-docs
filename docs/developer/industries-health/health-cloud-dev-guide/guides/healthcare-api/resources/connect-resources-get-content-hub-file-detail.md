---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d3ab0466ad4374672ff02a7aa5ff4f4d03f52ede7035d6bf484cf7d21ea2cf4
title: Content Hub File Detail (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-get-content-hub-file-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-get-content-hub-file-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfeb9c26ac41e34c573c8c4a863284703ea2d908b267d075e1793d3b2477dd39
products:
  - Health
---

# Content Hub File Detail (GET)

Retrieves details for a single Content Hub file, including a presigned preview URL.

## Resource


```nolang
/connect/document-ai-automation/content-hub/files/{externalId}
```

## Available Version

68.0

## HTTP Methods

GET

## Parameters

|Parameter Name|Type|Parameter Type|Required|Description|
|--------------|----|--------------|--------|-----------|
|`externalId`|String|Path|Required|URL-encoded external identifier of the file.|

## Response Body for GET

[Content Hub File Detail](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-content-hub-file-detail.md)

