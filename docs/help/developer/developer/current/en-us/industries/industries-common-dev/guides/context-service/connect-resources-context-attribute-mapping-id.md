---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ee217cb44755fe5c4d325e66af7b409487b9bbbd8e930cdb20c81ac37871e45
title: Context Attribute Mapping ID (GET, DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-context-attribute-mapping-id.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-context-attribute-mapping-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72ce74bc21ea2cc10cb28ba01070134767cd72e81f413e8ccaf143e674515b72
products:
  - Industry Solutions
---

# Context Attribute Mapping ID (GET, DELETE)

Query and delete a context attribute mapping using an ID.

## Resource



```nolang
/connect/context-node-mappings/{contextNodeMappingId}/context-attribute-mappings/{contextAttributeMappingId}
```

The {contextNodeMappingId} parameter is the ID of the context node mapping.

The {contextAttributeMappingId} parameter is the ID of the context attribute mapping.

## Example for GET



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-node-mappings/{contextNodeMappingId}/context-attribute-mappings/{contextAttributeMappingId}
```

{yourInstance} is the domain name of your Salesforce instance.

## Example for DELETE



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-node-mappings/{contextNodeMappingId}/context-attribute-mappings/{contextAttributeMappingId}
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

GET, DELETE

## Response Body for GET

[Context Attribute Mapping Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-attribute-mapping.md)
