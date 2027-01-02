---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0465badd39f00b314532edafaa1d24cefc6de1bbac398a72919c7549c474ee6a
title: Context Node Mapping Id (GET, DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-context-node-mapping-id.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-context-node-mapping-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b926a41f1de87d6c8a9c28d3c6f42c8aa52fde9a176efa2836e9d47b3de3c87
products:
  - Industry Solutions
---

# Context Node Mapping Id (GET, DELETE)

Query and delete a context node mapping using an ID.

## Resource



```nolang
/connect/context-mappings/{contextMappingId}/context-node-mappings/{contextNodeMappingId}
```

The {contextMappingId} parameter is the ID of the context mapping.

The {contextNodeMappingId} parameter is the ID of the context node mapping.

## Example for GET



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-mappings/{contextMappingId}/context-node-mappings/{contextNodeMappingId}
```

{yourInstance} is the domain name of your Salesforce instance.

## Example for DELETE



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-mappings/{contextMappingId}/context-node-mappings/{contextNodeMappingId}
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

GET, DELETE

## Response Body for GET

[Context Node Mapping Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-node-mapping.md)
