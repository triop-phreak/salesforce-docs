---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bb36081d4c7dfd932cc6ee12c47230c80b496dd3c123737a76d8add42f3222a
title: Referral Detail Card Layout Status Update Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-detail-card-layout-status-update-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-detail-card-layout-status-update-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f6ef47d14ee6bef554ffb3e1f40f1f1f742d73f7a5952c0f3943f8721d7399f
products:
  - Financial Services
---

# Referral Detail Card Layout Status Update Input

Input for activating or deactivating a referral detail card layout.

## JSON Example


```nolang
{
  "isActive": true
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`isActive`|Boolean|Indicates whether to activate the card layout (`true`) or deactivate it (`false`).|Required|68.0|
