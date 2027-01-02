---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44a93d2c85a3d97f22cd5d3cf1661d0a8910173f8f1728186090774f46db223b
title: Configuration Save Instance Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/requests/connect-requests-save-configuration-instance-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-save-configuration-instance-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca81df138563fee61a3e3106f2236f7d45f5205629c69ac9ab25de5037348a41
products:
  - Revenue Cloud
---

# Configuration Save Instance Input

Input representation of the request to save a product configuration instance.

## JSON Example


```nolang

{
"contextId": "008d27d7-e004-4906-a949-ee7d7c323c77"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextId`|String|Transaction context ID of the product configuration instance that’s to be saved.|Required|60.0|

