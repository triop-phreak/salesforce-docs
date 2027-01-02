---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05185b407043791845b1b7fc62327bd447b11d90ecea8c9e17d0f88e385a7c8c
title: Configuration Get Instance Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/requests/connect-requests-get-configuration-instance-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-get-configuration-instance-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b10e7f002762a4fdec5e47da0ae7aa88d9646b0f9e166c0842eadebbf85e874
products:
  - Revenue Cloud
---

# Configuration Get Instance Input

Input representation of the request to get a product configuration instance.

## JSON Example


```nolang

{
"contextId": "008d27d7-e004-4906-a949-ee7d7c323c77"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextId`|String|Transaction context ID of the product configuration instance that’s to be fetched.|Required|60.0|

