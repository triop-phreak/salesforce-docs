---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1cfa8809192ade8f57257312d943efd9ef993f2a461fa0f60eefcc81c849fdec
title: Interest Tag Update Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/responses/connect-responses-interest-tag-update-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-interest-tag-update-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14fd063d3e8b40ce5cdd27d5e236787050ef1d6b4f2416016e1e22e0b41cedb7
products:
  - Industry Solutions
---

# Interest Tag Update Output

Output representation of Interest Tag update request.

## JSON Example



```nolang
{
   "success":true,
   "updated":true
}
```

## Properties

| Property Name | Type    | Description                                                                   | Filter Group and Version | Available Version |
| ------------- | ------- | ----------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `isSuccess`   | Boolean | Indicates whether the update request was successful `true`) or not (`false`). | Small, 54.0              | 54.0              |
| `isUpdated`   | Boolean | Indicates whether an Interest Tag was updated (`true`) or not (`false`).      | Small, 54.0              | 54.0              |
