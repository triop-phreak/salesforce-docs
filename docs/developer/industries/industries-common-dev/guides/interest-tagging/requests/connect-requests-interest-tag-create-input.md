---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82ef8db30832a2087ff073fe76f3fa1aeaf751ae81070c7d51f2084b1754e8a4
title: Interest Tag Create Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/requests/connect-requests-interest-tag-create-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-interest-tag-create-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b4f2393f3ddff984d7d474c68c24509923bdf6bc2d821fbb9ffca58fd5de675
products:
  - Industry Solutions
---

# Interest Tag Create Input

Input representation for creating Interest Tags.

## JSON Example



```nolang
{
   "interestTagList":[
      {
         "tagDescription":"Golf",
         "tagName":"Golf",
         "categoryId":"0qRxx0000000001EAA",
         "recordId" : "001xx000003DGQyAAO"
      }
   ]
}
```

## Properties

| Name             | Type   | Description                                 | Required or Optional | Available Version |
| ---------------- | ------ | ------------------------------------------- | -------------------- | ----------------- |
| `categoryId`     | String | The category ID of an Interest Tag.         | Required             | 54.0              |
| `recordId`       | String | ID of the record to assign an Interest Tag. | Optional             | 54.0              |
| `tagDescription` | String | The description of an Interest Tag.         | Optional             | 54.0              |
| `tagName`        | String | The unique name of an Interest Tag.         | Required             | 54.0              |
