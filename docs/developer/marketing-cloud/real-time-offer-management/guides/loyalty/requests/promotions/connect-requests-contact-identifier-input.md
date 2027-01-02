---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d51c6f2e9eec48b5ae114b34268cb7161688b5cf23eb0aa9386f8a31b0f15cf4
title: Contact Identifier Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/promotions/connect-requests-contact-identifier-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-contact-identifier-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7d343a0ddc9bb965eb57238ffa2b955da3883cf22cbe8951fbf49c90a1231e3
products:
  - Marketing
---

# Contact Identifier Input

Contact details of the account being enrolled in the promotion.

## JSON example


```nolang
{
  "id": "003xx000004TmiQAAS",
  "lastName": "Diaz",
  "email": "diaz@example.com"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`email`|String|Email address associated with the contact record.|Any one of `id`, `lastName`, or `email`|67.0|
|`id`|String|ID of the contact record.|Any one of `id`, `lastName`, or `email`|67.0|
|`lastName`|String|Last name of the contact record.|Any one of `id`, `lastName`, or `email`|67.0|

