---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cba2876f32a654acd0e50f2a2b121fdb4963b9f2544a3eed459c29d9d53b1e3d
title: Search Results Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-provider-search.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-provider-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33d34048142b7230b1ad76dafc6e331d1d4edc9043be87a0ea235df6be4ede2b
products:
  - Life Sciences
---

# Search Results Output

Output representation for provider search request.

## JSON example


```nolang
{
  "success": true,
  "message": "",
  "code": "200",
  "response": {
    "simpleSearchFieldSetMembers": {
      "HCO": {},
      "HCP": {}
    },
    "groupAddressMatches": []
  }
}
```

## Properties

|Name|Type|Description|Filter Group and Version|Available version|
|----|----|-----------|------------------------|-----------------|
|`success`|Boolean|Indicates whether the API request was successful (`true`) or not (`false`..|Small, 65.0|65.0|
|`message`|String|Message returned in case of an API failure.|Small, 65.0|65.0|
|`code`|String|HTTP response code.|Small, 65.0|65.0|
|`response`|Map\<String, Object>|Actual search data, which includes results for `simpleSearch​FieldSet​Members` and `group​Address​Matches`.|Small, 65.0|65.0|

