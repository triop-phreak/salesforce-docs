---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96160dbe436f9d687e94468792623e5aae127975ad9098dbcb3f89d63905d685
title: Consumption Traceabilities Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/requests/connect-requests-consumption-traceabilities-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-consumption-traceabilities-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2920cbdf28298ae1a0d992a3d3c6b840be3e0ecb78d2978b0ea0c7788b953fb0
products:
  - Revenue Cloud
---

# Consumption Traceabilities Input

Input representation of the details of the liable summary IDs that are used to trace the consumption.

## JSON Example


```nolang
{
  "liableSummaryIds": [
    "1HG000000000001"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`liableSummaryIds`|String[]|List of liable summary IDs to trace the consumption.|Required|66.0|

