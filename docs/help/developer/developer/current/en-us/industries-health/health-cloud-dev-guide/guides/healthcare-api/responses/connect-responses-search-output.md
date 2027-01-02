---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 230c3598d1810049be4af3a3426194a2a5c6f8374b51e28bef73b640ebf4ef1b
title: Search Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-search-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-search-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6d7f61c6ff28702882f54687f4fc36ca5e1e51fb9b9606a473c0c5a2c42166c
products:
  - Health
---

# Search Output

Output representation of the search response.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the result if successful (`true`) or not (`false`).|Small, 54.0|54.0|
|`message`|String|The request response message.|Small, 54.0|54.0|
|`searchResult`|[Search Result](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-search-result.md)[]|Represents the search result fields.|Small, 54.0|54.0|
|`searchResultHeader`|[Search Result Header](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-search-result-header.md)[]|Represents the search result header field list.|Small, 54.0|54.0|

