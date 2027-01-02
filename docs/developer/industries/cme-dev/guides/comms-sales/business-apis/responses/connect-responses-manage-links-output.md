---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dae33834036a564a2ab11128247c6314c682ffd3fd8e68a857cbc846cc61c28c
title: Manage Links Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-manage-links-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-manage-links-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6f05d878298980a04b353b16ff7a94f3256ca9947839e644da1ca22df5a2a2e
products:
  - Industry Solutions
---

# Manage Links Response

Check whether the manage-link request succeeded and review validation or cardinality outcomes.

## JSON Example


```nolang
{
  "errors": [],
  "isCardinalitySatisfied": true,
  "isSuccess": true
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`errors`|Object[]|Validation errors returned when the batch fails.|Optional|68.0|
|`isCardinalitySatisfied`|Boolean|Indicates whether cardinality requirements remain satisfied across all processed items.|Optional|68.0|
|`isSuccess`|Boolean|Indicates whether the manage-link request completed successfully.|Optional|68.0|

