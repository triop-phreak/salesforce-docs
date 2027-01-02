---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b273b50649b79e9db94354f2e65f8c24d03f83fffb049061ded1cd084de6327
title: Member Benefits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-member-benefits-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-member-benefits-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0eecbd51b2ee74cc0a676219fd6b78e1d1510a89f24bf9ae7a73d3c0e28fbfb
products:
  - Loyalty Management
---

# Member Benefits

﻿Output representation of all benefits available for a member.

## JSON Example


```nolang

{
  "result" : {
      "benefitId": "0lB000000abc123",
      "benefitName": "15 Kg Luggage",
      "benefitTypeId": "0lo0000000afja435",
      "benefitTypeName": "Carry On Luggage",
      "startDate": "23-05-2015",
      "endDate": "22-05-2035",
      "isActive": true,
      "createdRecordId": "570000000ak123",
      "createdRecordName": "15 Kg Luggage Carry On",
      “description”: ”This is a carry on luggage member benefit”
  },
  {
      "benefitId": "0lB000000gsy88",
      "benefitName": "Priority Support",
      "benefitTypeId": "0lo0000000pi23ii",
      "benefitTypeName": "Support Entitlements",
      "startDate": "16-08-2020",
      "endDate": "15-02-2021",
      "isActive": true,
      "createdRecordId": "550000000aj112",
      "createdRecordName": "Priority Support Entitlement",
      “description”: ”This is a support entitlement member benefit”
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`memberBenefits`|[Member Benefit Output](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-member-benefit-output.md)[]|List of all benefits available for a member.|Small, 51.0|51.0|

