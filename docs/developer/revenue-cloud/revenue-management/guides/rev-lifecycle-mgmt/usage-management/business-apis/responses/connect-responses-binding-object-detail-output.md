---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73023333e4723b5115b268620d33e8fd6d0232be4c378b41f060bd16e22a528c
title: Binding Object Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-binding-object-detail-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-binding-object-detail-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d1fd1361c8e12d2e3ce6bab73fccc3d5fea544e5aecd55201e73f1d3319f411
products:
  - Revenue Cloud
---

# Binding Object Detail

Output representation of the list of records with the binding target details.

## JSON Example

This example includes the details of a binding object.


```nolang
{
  "records": [
    {
      "bindingObjectRate": {
        "id": "1QNSB0000001JyH4AU,1QNSB0000001JyI4AU",
        "negotiatedRate": null,
        "negotiatedRateAdjustments": [
          {
            "lowerBound": 101,
            "name": null,
            "rateAdjustmentId": "1DMSB000001N3C74AK",
            "rateAdjustmentType": "Amount",
            "rateAdjustmentValue": 10,
            "tierUnitOfMeasure": "USD",
            "upperBound": null
          },
          {
            "lowerBound": 1,
            "name": null,
            "rateAdjustmentId": "1DMSB000001N3C64AK",
            "rateAdjustmentType": "Percentage",
            "rateAdjustmentValue": 30,
            "tierUnitOfMeasure": "USD",
            "upperBound": 100
          }
        ],
        "rate": 100,
        "rateCardEntryId": "1CJSB000000207R4AQ,1CJSB000000207S4AQ",
        "rateUnitOfMeasureName": "USD"
      },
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
      },
      "usageResource": {
        "id": "1BRSB0000001x4h4AA"
      }
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`binding​ObjectRate`|[Binding Object Rate](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-binding-object-rate-output.md)|Details about the `Binding Object Rates` object or `Asset Rates` object.|Big, 65.0|65.0|
|`binding​Object​ResourceGrantAnd​PolicyDetail`|[Binding Object Resource Grant and Policy Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-binding-object-resource-grant-and-policy-detail-output.md)|Details about the resource grants and binding policies.|Big, 65.0|65.0|
|`usage​Resource`|[Lookup Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-lookup-detail-output.md)|Details of the usage resource such as the ID of the record.|Big, 65.0|65.0|

