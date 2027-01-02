---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e04bb7b3bfc33bb88be5c353bdba8dec38900f1ac6037da47c22efc918ece0a
title: Billing Arrangement (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-get-billing-arrangement.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-get-billing-arrangement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1009805ff58d2c46dedea2138cba9620ae0e07c5c2387f4531ba8405ff52f729
products:
  - Revenue Cloud
---

# Billing Arrangement (GET)

Retrieve a billing arrangement and its associated billing arrangement lines.

This API fetches billing information, including the split percentage allocation for accounts, the remainder percentage, and whether adjustments are applied to the owning account.

## Resource


```nolang
/revenue/billing/billing-arrangement/{billingArrangementId}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/revenue/billing/billing-arrangement//revenue/billing/billing-arrangement/{1bdxx000000004rAAA}
```

## Available Version

66.0

## HTTP Methods

GET

## Request Parameter for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`billing​ArrangementId`|String|Unique ID of the billing arrangement to retrieve.|Required|66.0|

## Response Body for GET

[Billing Arrangement](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-billing-arrangement-output.md)

