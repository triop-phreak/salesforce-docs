---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13e27566cf1f6a76312c1c0d80d3e95e5f47d054093797d50eb7db63f4fe57de
title: Referral Form Definition Status Update Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-form-definition-status-update-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-form-definition-status-update-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 161e991d582daa12ed2b78da7332859e5c009a3ddd527b0df1ab662597c1444d
products:
  - Financial Services
---

# Referral Form Definition Status Update Input

Input representation used to activate or deactivate a referral form configuration definition without modifying its steps, sections, fields, or other configuration details.

## JSON Example


```nolang
{
  "isActive": true
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`isActive`|Boolean|Indicates whether to activate the referral form configuration definition (`true`) or deactivate it (`false`).|Required|67.0|

