---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e24661b3e56893b78457509b21d6d41babefefe3ddf352737583b1ee7425aa75
title: Policy Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-policy-detail-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-policy-detail-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbf75833bfcb671a81139218dc91c6ea75b41d9388911be234791348fedd118f
products:
  - Revenue Cloud
---

# Policy Details

Output representation of the details of a policy.

## JSON Example

This example includes the details for different policy types.


```nolang
{
  "bindingObjectGrantDetail": [
    {
      "effectiveEndDate": "Sat Oct 04 23:59:59 GMT 2025",
      "effectiveStartDate": "Fri Sep 05 00:00:00 GMT 2025",
      "grantType": "Grant",
      "id": "1B0SB0000000Eiv0AE",
      "product": {
        "id": "01tSB000006XMtqYAG"
      },
      "quantity": 100,
      "record": {
        "id": "02iSB000000IoETYA0"
      },
      "unitOfMeasure": {
        "id": "0hESB0000003yfp2AA"
      },
      "usageRefreshPolicy": {
        "id": "1BYSB0000001lOH4AY",
        "negotiable": null
      },
      "usageRolloverPolicy": {
        "id": "1BVSB000000A1xJ4AS",
        "negotiable": null
      },
      "validityPeriodTerm": 1,
      "validityPeriodUnit": "Month"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the policy.|Big, 65.0|65.0|
|`negotiable`|String|Indicates whether the policy is negotiable. Valid values are `Negotiable` or `Non-Negotiable`.|Big, 65.0|65.0|

