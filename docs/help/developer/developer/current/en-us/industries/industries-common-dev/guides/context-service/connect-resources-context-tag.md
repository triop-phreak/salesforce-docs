---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c80d4d5ddb8a352d7dcdf73f590750a0460b9a593406fb77f62b77edcfb809d
title: Context Tag (GET, POST, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-context-tag.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-context-tag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ddfb255279a5deb7fb0eaa824c434a0d1ec84eeda5151221ebf0f0f763b5c16
products:
  - Industry Solutions
---

# Context Tag (GET, POST, PATCH)

Query, create, and update context tag.

## Resource



```nolang
/connect/context-definitions/{contextDefinitionId}/context-tags
```

The {contextDefinitionId} parameter is the ID of the context definition.

## Example for GET



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-definitions/{contextDefinitionId}/context-tags
```

{yourInstance} is the domain name of your Salesforce instance.

## Example for POST



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-definitions/{contextDefinitionId}/context-tags
```

## Example for PATCH



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-definitions/{contextDefinitionId}/context-tags
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

GET, POST, PATCH

## Response Body for GET

[Context Tag List Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-tag-list.md)

**note:** When the `includeReferencedDefinitionTag` query parameter is set to `true` in a GET request, the response will include the name of the context tag in the format `ContextDeveloperName.tagName`.

## Request Body for POST

### JSON Example



```nolang
{
    "contextTags": [
        {
            "name": "Attribute_Tag",
            "contextAttributeId": "11nxx000001hOozAAE"
        },
        {
            "name": "Node_Tag",
            "contextNodeId": "11oxx000001G9D2AAK"
        }
    ]
}
```

### Properties

| Name                 | Type   | Description                                       | Required or Optional | Available Version |
| -------------------- | ------ | ------------------------------------------------- | -------------------- | ----------------- |
| `contextAttributeId` | String | ID of the (parent) context attribute.             | Required             | 59.0              |
| `contextNodeId`      | String | ID of the (parent) context node.                  | Required             | 59.0              |
| `contextTagId`       | String | ID of this Context tag. Required only for update. | Optional             | 59.0              |
| `name`               | String | Name of the context tag.                          | Required             | 59.0              |

## Response Body for POST

[Context Tag List Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-tag-list.md)

## Request Body for PATCH

### JSON Example



```nolang
{
    "contextTags": [
        {
            "name": "Updated_ATag",
            "contextTagId": "11kxx00000ZzcDpAAJ"
        }
    ]
}
```

## Response Body for PATCH

[Context Tag List Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-tag-list.md)
