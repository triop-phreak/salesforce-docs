---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ba93d6fb3ae3d63d593867bf9e556c8e0dba73df81dce75149c761cf5dc20fd
title: Context Mapping Id (GET, DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-context-mapping-id.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-context-mapping-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a8ded7596ab7ff0cc00b7b647dd17d0f82e736fecb7d94edbe54a8b3139eb3a
products:
  - Industry Solutions
---

# Context Mapping Id (GET, DELETE)

Query and delete a context mapping using an Id.

## Resource



```nolang
/connect/context-definitions/{contextDefinitionId}/context-mappings/{contextMappingId}
```

The {contextDefinitionId} parameter is the ID of the context definition.

The {contextMappingId} parameter is the ID of the context mapping.

## Example for GET



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-definitions/{contextDefinitionId}/context-mappings/{contextMappingId}
```

{yourInstance} is the domain name of your Salesforce instance.

## Example for DELETE



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-definitions/{contextDefinitionId}/context-mappings/{contextMappingId}
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

GET, DELETE

## Response Body for GET

[Context Mapping Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-mapping.md)
