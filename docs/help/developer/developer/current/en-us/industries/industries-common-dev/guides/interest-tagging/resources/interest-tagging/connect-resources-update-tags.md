---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22c1be3f72290cfb8cb78cb64397c5ae14029bf88e0833a5b1a5352acac17d72
title: Interest Tags (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/resources/interest-tagging/connect-resources-update-tags.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-update-tags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48ac843b66b914831096889ab0d198e418d1bbdaa137e735b58887f1721cd1a8
products:
  - Industry Solutions
---

# Interest Tags (PATCH)

Update Interest Tags.

## Resource



```nolang
/connect/interest-tags/tags/${tagId}
```

## Example for PATCH



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect
/interest-tags/tags/0qOxx0000004C94EAE
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

54.0

## Requires Chatter

No

## HTTP Methods

PATCH

## Request Body for PATCH

### JSON Example



```nolang
{
   "tagDescription":"High networth group",
   "tagName":"High networth",
   "addCategoryIds":[
      "0ZOi000001CkbWugnd",
      "0ZOi000001CkbWugne",
      "0ZOi000001CkbWugnf"
   ],
   "removeCategoryIds":[
      "0ZOi000001CkbWnnnn",
   ]
}
```

### Properties

| Name                | Type     | Description                                    | Required or Optional | Available Version |
| ------------------- | -------- | ---------------------------------------------- | -------------------- | ----------------- |
| `addCategoryIds`    | String[] | The categories to assign to an Interest Tag.   | Optional             | 54.0              |
| `removeCategoryIds` | String[] | The categories to remove from an Interest Tag. | Optional             | 54.0              |
| `tagDescription`    | String   | The description of an Interest Tag.            | Optional             | 54.0              |
| `tagName`           | String   | The name of an Interest Tag.                   | Optional             | 54.0              |

## Response Body for PATCH

[Interest Tag Update Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-interest-tag-update-output.md)
