---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9c2fa61f7dda32f29d02c3dfa4b8c8f2e934376e6dc61ab945b99c2e430296e
title: Insurance Policy Cancellation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/requests/connect-requests-insurance-policy-cancellation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-policy-cancellation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8faf6ac53371ab34bccc0f6923deda405714872abe96f126ff6213565cf7517
products:
  - Insurance
---

# Insurance Policy Cancellation Input

Send the cancellation details to cancel an insurance policy, including the effective date, reason, and target status.

## JSON Example


```nolang
{
    "cancellationEffectiveDate": "2026-07-01",
    "cancellationReason": "Non-payment",
    "status": "Cancelled"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`cancellationEffectiveDate`|String|Date after which the policy is no longer valid. Use the format `YYYY-MM-DD`.|Required|67.0|
|`cancellationReason`|String|Reason for canceling the insurance policy.|Optional|67.0|
|`status`|String|Target status of the canceled policy, such as Canceled.|Optional|67.0|

