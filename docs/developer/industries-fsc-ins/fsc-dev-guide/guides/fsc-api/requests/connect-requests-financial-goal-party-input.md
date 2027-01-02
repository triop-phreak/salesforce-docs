---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccff1a083296cf221c96a1f01025729d4455c83c47d1d8df3a991ce28e32af77
title: Financial Goal Party Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-financial-goal-party-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-financial-goal-party-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 863eb80f2e3069657818e4748d955034b46f2e3c9927e6066decfd3c3cda0851
products:
  - Financial Services
---

# Financial Goal Party Input

Input for adding or removing financial goal members.

## JSON Example

In this example, `role` is a custom field.


```nolang
{
  "accountId": "001xx000003GYyJAAW",
  "customFields": {
    "role": "Auto purchaser"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountId`|String|ID of a Person Account that represents a goal member.|At least one required|59.0|
|`customFields`|Map\<String, Object>|Custom fields added for a particular banking institution.|Optional|59.0|

