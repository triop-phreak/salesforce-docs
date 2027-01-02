---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf936b712285dad6f02d1df6744f9b8f2e8d1b2785704a931783fb62d04cf329
title: Get Milestones (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/resources/connect-resources-eu-service-milestones.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-resources-eu-service-milestones.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2cb7ba47485b46f3a605910a34fe45bb8ebd9ae8fa387c878ede8b9307908d8f
products:
  - Energy and Utilities
---

# Get Milestones (GET)

Retrieve milestone details for a service record to track ownership, status, due dates, and related tasks.

## Resource


```nolang
/connect/eu-service/milestones
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/eu-service/milestones?recordId=500xx0000012AbcAAE
```

Where `YOUR_INSTANCE` is a variable.

## Available Version

68.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`recordId`|String|Identifier of the service record whose milestones you want to retrieve.|Optional|68.0|

## Response Body for GET

[Milestones Response](https://developer.salesforce.com/docs/industries/eu-developer-guide/responses/connect-responses-milestone-list-output.md)

