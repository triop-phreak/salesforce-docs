---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ebdb9d590afb16ee46c80c533e1213405a5352cd801b0d9df15b5c7b9d63311
title: Context Node Relationship (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-configure-relationship-node.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-configure-relationship-node.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9708ed14b00cb27d80d663c5a5582562b6bd307540143555f1fc145ba8b6a86f
products:
  - Industry Solutions
---

# Context Node Relationship (POST)

Configure a relationship node by adding child context nodes to a specific context node.

## Resource



```nolang
/connect/context-nodes/{contextNodeId}/configurerelationship
```

The {contextNodeId} specifies the ID of the context node to which you want to add the context nodes from the request body as child nodes.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/context-nodes/11oxx000001G3dtAAC/configurerelationship
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

61.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "contextNodeIds": [
    "11oxx000001G3dtAAC",
    "11oxx000001G3duAAC"
  ]
}
```

### Properties

| Name             | Type   | Description                                                                                                                                   | Required or Optional | Available Version |
| ---------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `contextNodeIds` | String | List of context node IDs to create the relationship nodes by adding them as child nodes to the context node that’s specified in the endpoint. | Required             | 61.0              |

## Response Body for POST

[Context Node List](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-node-list.md)
