---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cecf4d483c2dbc3a6454e47f98a6f94eb0498512d05267eda138b565a242adfa
title: Context Tag Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/requests/connect-requests-context-tag-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-tag-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fbe74b435459e0c3b773a6fb70cede20dc06e232fb58666aea16cf9f27a8a63
products:
  - Industry Solutions
---

# Context Tag Input

Input representation of the context tag.

## JSON Example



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

## Properties

| Name                 | Type   | Description                                       | Required or Optional | Available Version |
| -------------------- | ------ | ------------------------------------------------- | -------------------- | ----------------- |
| `contextAttributeId` | String | ID of the (parent) context attribute.             | Required             | 59.0              |
| `contextNodeId`      | String | ID of the (parent) context node.                  | Required             | 59.0              |
| `contextTagId`       | String | ID of this Context tag. Required only for update. | Optional             | 59.0              |
| `name`               | String | Name of the context tag.                          | Required             | 59.0              |
