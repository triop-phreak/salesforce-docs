---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bb1d484ed33aaee0448485749ca5ce68006db2c04377acc2f5d5719af208824
title: Context Node Id (GET, DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-context-node-id.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-context-node-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37f551fdc494002144f11d308cdd29e7d8d98ac09c519e007099bd5474df00a1
products:
  - Industry Solutions
---

# Context Node Id (GET, DELETE)

Query and delete a context node using an Id.

## Resource



```nolang
/connect/context-definitions/{contextDefinitionId}/context-nodes/{contextNodeId}
```

The {contextDefinitionId} parameter is the ID of the context definition.

The {contextNodeId} parameter is the ID of the context node.

## Example for GET



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-definitions/{contextDefinitionId}/context-nodes/{contextNodeId}
```

{yourInstance} is the domain name of your Salesforce instance.

## Example for POST



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-definitions/{contextDefinitionId}/context-nodes/{contextNodeId}
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

GET, DELETE

## Response Body for GET

[Context Node Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-node.md)
