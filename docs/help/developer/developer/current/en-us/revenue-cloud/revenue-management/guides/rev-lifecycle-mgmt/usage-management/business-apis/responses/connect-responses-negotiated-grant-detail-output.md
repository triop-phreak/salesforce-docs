---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36c91c0100e2588b4e9624741b4caf7ca48a0a96cdb8194bb75a4fc11442dfbe
title: Grant Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-negotiated-grant-detail-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-negotiated-grant-detail-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d70f2a644ef22297986477d54bc420eb1400ede1350ea3b95d00fa162d169a6
products:
  - Revenue Cloud
---

# Grant Detail

Output representation of the details of a grant from the ProductUsageGrant, LineItemUsageResourceGrant, or TransactionUsageEntitlement objects.

## JSON Example


```nolang
{
  "negotiatedGrantDetail": {
    "grantType": "Grant",
    "id": "1X6xx00000000OECAY",
    "quantity": 100,
    "usageGrantNegotiable": "Negotiable",
    "usageRefreshPolicy": {
      "displayName": null,
      "id": "1BYxx0000004C92GAE",
      "negotiable": "Non-Negotiable"
    },
    "usageRolloverPolicy": {
      "displayName": null,
      "id": "1BVxx0000004C92GAE",
      "negotiable": "Non-Negotiable"
    },
    "validityPeriodTerm": 12,
    "validityPeriodUnit": "Month"
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`grantType`|String|Details about the grant type.|Big, 65.0|65.0|
|`id`|String|ID of the usage resource grant.|Big, 65.0|65.0|
|`quantity`|Double|Quantity of the negotiated usage resource grant.|Big, 65.0|65.0|
|`usageGrant​Negotiable`|String|Specifies whether the grant is negotiable or not.|Big, 65.0|65.0|
|`usageRefresh​Policy`|[Policy Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-policy-detail-output.md)|ID of the usage grant refresh policy.|Big, 65.0|65.0|
|`usageRollover​Policy`|[Policy Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-policy-detail-output.md)|ID of the usage grant rollover policy.|Big, 65.0|65.0|
|`validity​PeriodTerm`|Double|Validity period term of the grant.|Big, 65.0|65.0|
|`validity​PeriodUnit`|String|Validity period unit of the grant.|Big, 65.0|65.0|

