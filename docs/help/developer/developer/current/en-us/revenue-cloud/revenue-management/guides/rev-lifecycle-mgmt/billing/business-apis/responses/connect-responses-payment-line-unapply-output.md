---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e6dd2e4d0e2b2803649a0419e20e4cc12e05246d3f5986f09d410a7258436f5
title: Payment Line Unapply
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-payment-line-unapply-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-payment-line-unapply-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f18a15342a053bcf9a6e551409f4b319a0aaddad05ae3eb77903ed450aadbc3
products:
  - Revenue Cloud
---

# Payment Line Unapply

Output representation of the details of the reversed payment line application. The details include the ID of the payment line record and date when the payment line application was reversed.

## JSON Example


```nolang
{
  "unappliedDate": "2020-08-11T08:09:01.000Z",
  "id": "1PLR000000000dDOAQ"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the payment line record.|Big, 64.0|64.0|
|`unapplied​Date`|String|Date when the payment line application was reversed.|Big, 64.0|64.0|

