---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3e1da82608bc69adf9a68a54111bf6f2bb9d6cb63c0d7912f3137768a730d3d
title: OrderBy Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-requests-order-by.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-order-by.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4648b19bf83b5cda9b2adb81c81ad5691a4d0a9458bf12c6c4b4de7567bb7d37
products:
  - Industry Solutions
---

# OrderBy Input

Input representation of the orderBy clause to sort actionable list members.

## JSON Example



```nolang
{
   "orderBy" : {
       "orderByList" : [
          {
             "fieldName" : "Name",
             "operator" : "ASC",
             "nulls" : "First"
          }
       ]
   }
}

```

## Properties

| Name        | Type   | Description                                                                                  | Required or Optional | Available Version |
| ----------- | ------ | -------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `fieldName` | String | Name of the field used for sorting actionable list members                                   | Required             | 57.0              |
| `nulls`     | String | Specifies where to show the fields with a null value-at the top or bottom of the sorted list | Optional             | 57.0              |
| `operator`  | String | Specifies the sorting order:<ul><li>`ASC`</li><li>`DESC`</li></ul>                           | Required             | 57.0              |
