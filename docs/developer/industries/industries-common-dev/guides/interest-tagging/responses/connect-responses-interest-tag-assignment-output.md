---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d8a96f13dbc9b6fdbb2a669541581f49848f0b65bc2cf2c1d9d6982592e8e0d
title: Interest Tag Assignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/responses/connect-responses-interest-tag-assignment-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-interest-tag-assignment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6e279785105c89222ebd5d711c54689a2b094d422b3654e9d2a09daf715f2ea
products:
  - Industry Solutions
---

# Interest Tag Assignment

Output representation of an Interest Tag record assignment.

## JSON Example



```nolang
{
   "errors":[],
   "success":true,
   "created":true
}
```

## Properties

| Property Name | Type     | Description                                                                                        | Filter Group and Version | Available Version |
| ------------- | -------- | -------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `errors`      | String[] | Any error messages that were returned by the API.                                                  | Small, 54.0              | 54.0              |
| `isCreated`   | Boolean  | Indicates whether an Interest Tag or a record assignment was successful (`true`) or not (`false`). | Small, 54.0              | 54.0              |
| `isSuccess`   | Boolean  | Indicates whether the assignment request was successful (`true`) or not (`false`).                 | Small, 54.0              | 54.0              |
