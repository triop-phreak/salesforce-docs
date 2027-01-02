---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5db25500623a9b45e5400bbceb1c33ae555375c9cf1cbac40d936b88f1de292
title: Care Plan Generic Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-generic-output.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-generic-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 474b4eb213d045ce4deb65a718c7c278696aa1c4d3890991b8d83d366a78510a
products:
  - Public Sector
---

# Care Plan Generic Output

Output representation of the created care plan record or care plan template record.

## JSON Example


```nolang
{
  "code": "200",
  "id": "1stRN000000000aYAA",
  "isSuccess": true
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|Code of the create request.|Small, 55.0|55.0|
|`id`|String|ID of the record created after the request was successful.|Small, 55.0|55.0|
|`isSuccess`|Boolean|Indicates whether the create request was successful (`true`) or not (`false`).|Small, 55.0|55.0|
|`message`|String|Message of the request in case of failure.|Small, 55.0|55.0|

