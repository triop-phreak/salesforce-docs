---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68be8ccda584aace79792c20ec5fa655eb7f4131c299866c83ad87d6dfef0ca8
title: Flexible Hierarchy Search Reference Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-search-reference-record.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-search-reference-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7fd52b39260ffd79b33744fea366da6d2014a001de7bc9fe678bc72658326c94
products:
  - Financial Services
---

# Flexible Hierarchy Search Reference Record

Output representation of the reference record of a node that's returned by a flexible hierarchy search or a snapshot search.

## JSON Example


```nolang
{
  "id": "001xx000004TmiQAAS",
  "name": "Acme Corporation",
  "type": "Account"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the reference record.|Big, 68.0|68.0|
|`name`|String|Name of the reference record.|Big, 68.0|68.0|
|`type`|String|API name of the object that's associated with the reference record.|Big, 68.0|68.0|

