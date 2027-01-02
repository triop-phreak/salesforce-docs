---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7aecc0c0c2dcfd4cda27fbaa0d2f84a2995a88d373fc48405cafcfd0d160d7a
title: Interest Tag Update Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/requests/connect-requests-interest-tag-update-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-interest-tag-update-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dad6a739ce436cd384056d8c5f1de672bd44258c1a6dd348e5535274025d374b
products:
  - Industry Solutions
---

# Interest Tag Update Input

Input representation of an Interest Tag update request.

## JSON Example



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

## Properties

| Name                | Type     | Description                                    | Required or Optional | Available Version |
| ------------------- | -------- | ---------------------------------------------- | -------------------- | ----------------- |
| `addCategoryIds`    | String[] | The categories to assign to an Interest Tag.   | Optional             | 54.0              |
| `removeCategoryIds` | String[] | The categories to remove from an Interest Tag. | Optional             | 54.0              |
| `tagDescription`    | String   | The description of an Interest Tag.            | Optional             | 54.0              |
| `tagName`           | String   | The name of an Interest Tag.                   | Optional             | 54.0              |
