---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ef2e32d591c3a781ddffca8f037b7e1dc5c820569bf71ac3676029adfa5ce9a
title: Usage Resource Grant And Policy Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-usage-resource-grant-and-policy-detail-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-usage-resource-grant-and-policy-detail-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0a05651de8877f61e3294497886334c6c295793141fc3920bef20f096c49580
products:
  - Revenue Cloud
---

# Usage Resource Grant And Policy Detail

Output representation of the details of a usage resource grant and policy.

## JSON Example


```nolang
{
  "usageResourceGrantAndPolicyDetail": {
    "grantDetail": {
      "grantType": "Grant",
      "id": "1BXxx0000004C9lGAE",
      "quantity": 100,
      "usageGrantNegotiable": "Negotiable",
      "usageRefreshPolicy": {
        "id": "1BYxx0000004C92GAE",
        "negotiable": "Non-Negotiable"
      },
      "usageRolloverPolicy": {
        "id": "1BVxx0000004C93GAE",
        "negotiable": "Non-Negotiable"
      },
      "validityPeriodTerm": 1,
      "validityPeriodUnit": "Month"
    },
    "negotiatedGrantDetail": {
      "grantType": "Grant",
      "id": "1X6xx00000000OECAY",
      "quantity": 100,
      "usageGrantNegotiable": "Negotiable",
      "usageRefreshPolicy": {
        "id": "1BYxx0000004C92GAE",
        "negotiable": "Non-Negotiable"
      },
      "usageRolloverPolicy": {
        "id": "1BVxx0000004C93GAE",
        "negotiable": "Non-Negotiable"
      },
      "validityPeriodTerm": 1,
      "validityPeriodUnit": "Month"
    },
    "negotiatedResourcePolicyDetail": {
      "id": "1X5xx00000000OECAY",
      "ratingFrequencyPolicy": {
        "id": null,
        "negotiable": null
      },
      "usageAggregationPolicy": {
        "id": null,
        "negotiable": null
      },
      "usageCommitmentPolicy": {
        "id": "7Pexx0000004C92CAE",
        "negotiable": "Non-Negotiable"
      },
      "usageOveragePolicy": {
        "id": null,
        "negotiable": null
      }
    },
    "resourcePolicyDetail": {
      "id": "7Suxx0000004C9kCAE",
      "ratingFrequencyPolicy": {
        "id": null,
        "negotiable": null
      },
      "usageAggregationPolicy": {
        "id": null,
        "negotiable": null
      },
      "usageCommitmentPolicy": {
        "id": "7Pexx0000004C92CAE",
        "negotiable": "Non-Negotiable"
      },
      "usageOveragePolicy": {
        "id": null,
        "negotiable": null
      }
    }
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`grant​Detail`|[Grant Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-negotiated-grant-detail-output.md)|Details about the grants from the ProductUsageGrant object.|Big, 65.0|65.0|
|`negotiated​Grant​Detail`|[Grant Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-negotiated-grant-detail-output.md)|Details about the negotiated grants from the LineItemUsageResourceGrant or TransactionUsageEntitlement object.|Big, 65.0|65.0|
|`negotiated​Resource​PolicyDetail`|[Resource Policy Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-resource-policy-detail-output.md)|Details about the policy from the LineItemUsageResourcePolicy or BindingObjectUsageResourcePolicy object.|Big, 65.0|65.0|
|`resourcePolicy​Detail`|[Resource Policy Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-resource-policy-detail-output.md)|Details about the policy from the ProductUsageResourcePolicy object.|Big, 65.0|65.0|

