---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4206830e29a4f7827875b67a36ba72c34f39fb04783775a08e1d7088b393c47b
title: Binding Object Resource Grant And Policy Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-binding-object-resource-grant-and-policy-detail-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-binding-object-resource-grant-and-policy-detail-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c9f6be9c0e8b0dcabb5d1ab0e9c74a39a22b1809d99002a037523908a836966
products:
  - Revenue Cloud
---

# Binding Object Resource Grant And Policy Detail

Output representation of the details of resource grants and binding policies.

## JSON Example

This example includes the details of resource grants and binding policies for a specified binding object.


```nolang
{
  "bindingObjectResourceGrantAndPolicyDetail": {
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
    ],
    "bindingObjectResourcePolicyDetail": {
      "drawdownOrder": "ExpiringFirst",
      "id": "1X2SB00000002WT0AY",
      "ratingFrequencyPolicy": {
        "id": "1HJSB0000000G3B4AU",
        "negotiable": null
      },
      "usageAggregationPolicy": {
        "id": "1cfSB0000001xHPYAY",
        "negotiable": null
      },
      "usageCommitmentPolicy": {
        "id": null,
        "negotiable": null
      },
      "usageOveragePolicy": {
        "id": "7UkSB00000002OP0AY",
        "negotiable": null
      }
    }
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`bindingObject​Grant​Detail`|[Binding Object Grant Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-binding-object-grant-detail-output.md)[]|Details of the negotiated resource grants for the specified binding object.|Big, 65.0|65.0|
|`bindingObject​ResourcePolicy​Detail`|[Binding Object Resource Policy Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-binding-object-resource-policy-detail-output.md)|Detail of the binding policies.|Big, 65.0|65.0|

