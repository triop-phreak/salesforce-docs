---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a41dd40a2c46a91e9f4285fbe2f3c58925de525f87159dcdcd7951e6d03c635c
title: Flexible Hierarchy Handle Unrelated Request (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-handle-unrelated-request.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-handle-unrelated-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34b28147dfb6c1e87bc16e5259f54fd5432d7306680d139dc0976f4c12c34e09
products:
  - Financial Services
---

# Flexible Hierarchy Handle Unrelated Request (POST)

Return a fixed message that states that only flexible hierarchy requests are supported. AI agents call this API when a user request isn't related to flexible hierarchies, instead of guessing an answer.

## Resource


```nolang
/connect/flexible-hierarchies/actions/handle-unrelated-request
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/actions/handle-unrelated-request?userQuery={text}
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

POST

## Query Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`userQuery`|String|Original request of the user, exactly as entered. This value is used only for logging and isn't used to generate the response.|Required|68.0|

## Response Body for POST

[Flexible Hierarchy Unrelated Request Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-unrelated-request.md)
