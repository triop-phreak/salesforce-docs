---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 646746f616dfaf2524a8622d7308a0fe6af4a7ce52464193378e9f0b9c3897b9
title: Pricing Data Sync (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-pricing-data-sync.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-pricing-data-sync.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7135455309172ce827d6f4570200647578ab8841fc60a2312284d6e62af47590
products:
  - Revenue Cloud
---

# Pricing Data Sync (GET)

Sync pricing data to ensure that the lookup tables contain the latest pricing data.

To partially synchronize pricing data, use the Decision Table Refresh Action in a Flow. See [Decision Table Refresh Action](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/dt_actions_refresh_decision_table.htm).

## Resource


```nolang
/connect/core-pricing/sync/{pricingSyncOrigin}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/core-pricing/sync/{syncData}
```

This example shows a sample resource to filter by pricing recipe.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/core-pricing/sync/syncData?pricingRecipeId={12Gxx0000005IzhEAE}

```

## Available Version

60.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`pricing​RecipeId`|String|ID of the pricing recipe whose decision tables you want to sync. If not specified, the default pricing recipe is used.|Optional|67.0|

## Response Body for GET

[Pricing Generic Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-pricing-generic-response.md)

