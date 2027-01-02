---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74c9e0d861810ffa1fac60f8994cf02720d681439ca9c3c5a132b40627e02a69
title: Execution Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/requests/connect-requests-execution-details-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-execution-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 207d87650dd544df81ab339e06aa3110d03640eaf1c0ca0356bd0106ef56c2c9
products:
  - Loyalty Management
---

# Execution Details Input

Run settings that control whether unified loyalty execution creates records or returns simulation results only.

## JSON example


```nolang
{
  "isSimulation": true
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`isSimulation`|Boolean|Indicates whether to run in simulation mode (`true`) without creating records, or to process the execution (`false`). If omitted, the default value is `false`.|Optional|68.0|

