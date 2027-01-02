---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc2016305641323a9ed6a60807eabe193127d2cbce57fd37bbd3a19424326677
title: Offer Identifier Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/promotions/connect-requests-offer-identifier-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-offer-identifier-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6adc788651ba600a72225ad445c07cd3f2a4f0bbb1dfb428a15be65553ae36a8
products:
  - Marketing
---

# Offer Identifier Input

Details of the offer associated with the promotion enrollment.

## JSON example


```nolang
{
  "id": "0kWxx0000007XYZ",
  "code": "OFFER-101"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`code`|String|Unique code of the offer.|Optional|67.0|
|`id`|String|ID of the offer used to enroll the account in a promotion.|Optional|67.0|

