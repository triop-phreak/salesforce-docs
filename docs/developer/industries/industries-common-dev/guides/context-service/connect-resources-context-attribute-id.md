---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b9f0941915f5a1f60a36c3c997d874af6fa4de58797541ea251b20d0f2b3100
title: Context Attribute ID (GET, DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-context-attribute-id.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-context-attribute-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef5f0691f11eda21ac8fd03ed37c547e0152f624aca26fbe5dd985f71a92ed0d
products:
  - Industry Solutions
---

# Context Attribute ID (GET, DELETE)

Query and delete a context attribute using an ID.

## Resource



```nolang
/connect/context-nodes/{contextNodeId}/context-attributes/{contextAttributeId}
```

The {contextNodeId} parameter is the ID of the context node.

The {contextAttributeId} parameter is the ID of the context attribute.

## Example for GET



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-nodes/{contextNodeId}/context-attributes/{contextAttributeId}
```

{yourInstance} is the domain name of your Salesforce instance.

## Example for DELETE



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-nodes/{contextNodeId}/context-attributes/{contextAttributeId}
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

GET, DELETE

## Response Body for GET

[Context Attribute Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-attribute.md)
