---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1ebf6cfee0ca35bfa7dd0104617de356152fe78c5bdefaa0c91aab3fedbb0c9
title: Group Rating Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-group-rating-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-group-rating-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79c778a79368362406bf2fd94849b2b02649fed0298b4ba645d1fca2be01c585
products:
  - Insurance
---

# Group Rating Response

Output representation of the Group Benefits Group Rating process.

## JSON Example


```nolang
{
  "errors": [],
  "isSuccess": true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)[]|List of errors that occurred during processing.|Small, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the group rating process is successful (`true`) or not (`false`).|Small, 65.0|65.0|

