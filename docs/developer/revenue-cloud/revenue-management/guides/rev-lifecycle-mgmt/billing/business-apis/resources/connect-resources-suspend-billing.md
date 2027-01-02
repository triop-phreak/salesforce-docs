---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c44a4412bc82b1043a696ace9f4c1115bb3f8c50912913734821678d4f2ab553
title: Suspend Billing (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-suspend-billing.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-suspend-billing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0035e0c99dd506efcf1c5fd7864f83d615a4b2701ddab9ddca34992f3cccfda
products:
  - Revenue Cloud
---

# Suspend Billing (POST)

Suspend billing for billing schedule groups or an account for a predefined period.

## Resource


```nolang
/commerce/invoicing/actions/suspend-billing
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/invoicing/actions/suspend-billing
```

## Available Version

63.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
    "referenceIds": 
    [
        {
            "referenceId": "001DU000001o2UwYAI",
            "suspendDate": "2024-11-27",
            "resumeDate": "2024-12-27"
        }
    ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`referenceIds`|[Suspend Billing Object Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-suspend-billing-entity-input.md)[]|Input representation of the account or billing schedule group IDs to suspend the billing operation for.|Required|63.0|

## Response Body for POST

[Suspend Resume Billing](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-suspend-resume-billing-output.md)

