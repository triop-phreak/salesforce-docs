---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5a675892abe924c3a31f9c0099b4b605650d4f8dc394c9a368e32325b1102aa
title: Flexible Hierarchy Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-status.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0a5e76c90bbc93de5e3a1c3eb1223c42c7d6959c47bfe88655c46aeba0b8018
products:
  - Financial Services
---

# Flexible Hierarchy Status

Output representation to display the status of the Flexible Hierarchy API request.

## JSON Example


```nolang
{
  "message": "Bulk validation request enqueued successfully.",
  "statusCode": 200
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`message`|String|Message for the API response.|Big, 66.0|66.0|
|`statusCode`|Integer|Status code for the API response.|Big, 66.0|66.0|

