---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75fc65958780cbec6c22fa5389f6e042657a2ff1eae0dbc67ec9229e9ccb7a90
title: Binding Object Resource Policy Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-binding-object-resource-policy-detail-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-binding-object-resource-policy-detail-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e8ad81e44d76b07a211a38d5471322c7f0247e00861e9db878ec00169ff6d37
products:
  - Revenue Cloud
---

# Binding Object Resource Policy Detail

Output representation of the details of a usage resource policy.

## JSON Example

This example includes the details of a usage resource policy.


```nolang
{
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
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`drawdown​Order`|String|Specifies the order or way to process the drawdown. See [Usage Management Essentials](https://help.salesforce.com/s/articleView?id=ind.usage_management_essentials.htm) to know more about a drawdown process.|Big, 65.0|65.0|
|`id`|String|ID of the `Binding Object Usage Resource Policy` record.|Big, 65.0|65.0|
|`ratingFrequency​Policy`|[Policy Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-policy-detail-output.md)|Details of the rating frequency policy.|Big, 65.0|65.0|
|`usageAggregation​Policy`|[Policy Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-policy-detail-output.md)|Details of the usage aggregation policy.|Big, 65.0|65.0|
|`usageCommitment​Policy`|[Policy Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-policy-detail-output.md)|Details of the commitment policy of the usage resource.|Big, 65.0|65.0|
|`usageOverage​Policy`|[Policy Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-policy-detail-output.md)|Details of the overage policy of the usage resource.|Big, 65.0|65.0|

