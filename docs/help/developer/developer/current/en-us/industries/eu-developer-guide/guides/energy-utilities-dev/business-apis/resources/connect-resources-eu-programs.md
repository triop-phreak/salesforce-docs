---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92eeecea95b9480226cdab91d45f39bded981fa082ffa4fea3a428b174eab3a9
title: Get Programs (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/resources/connect-resources-eu-programs.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-resources-eu-programs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50e922c6f6220bd136c5897ff8dbb0696312bb43daa62a95f5d4c0fdbba6950f
products:
  - Energy and Utilities
---

# Get Programs (GET)

Retrieve the list of energy and utilities programs and each program's application status for the current context.

## Resource


```nolang
/connect/eu-program/programs
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/eu-program/programs
```

Where `YOUR_INSTANCE` is a variable.

## Available Version

60.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`appName`|String|Filters results by the client application name.|Optional|60.0|
|`contractorAccountId`|String|Filters programs by contractor account ID.|Optional|60.0|
|`hasApplied`|Boolean|Returns only programs that match the supplied application status filter.|Optional|60.0|
|`isActive`|Boolean|Returns only active or inactive programs based on the provided value.|Optional|60.0|

## Response Body for GET

[Programs Response](https://developer.salesforce.com/docs/industries/eu-developer-guide/responses/connect-responses-programs-output.md)

