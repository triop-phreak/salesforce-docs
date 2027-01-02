---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d575e916d9ded6dde1858dede2d7cb35cf124b7ea003a5978017f930bae1c5e
title: Context Tag ID (GET, DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-context-tag-id.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-context-tag-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66829f573c5db0aa47a120b209e31162488d4f34959a4c19181ba32a48e562fe
products:
  - Industry Solutions
---

# Context Tag ID (GET, DELETE)

Query and delete a context tag.

## Resource



```nolang
/connect/context-definitions/{contextDefinitionId}/context-tags/{contextTagId}
```

The {contextDefinitionId} parameter is the ID of the context definition.

The {contextTagId} parameter is the ID of the context tag.

## Example for GET



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-definitions/{contextDefinitionId}/context-tags/{contextTagId}
```

{yourInstance} is the domain name of your Salesforce instance.

## Example for DELETE



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-definitions/{contextDefinitionId}/context-tags/{contextTagId}
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

GET, DELETE

## Response Body for GET

[Context Attribute Tag Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-attribute-tag.md)
