---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad7a24e0f6ad3fefc0b941846c1dfd47b84a66bf6c800a045d9ecf3ceecc4680
title: Asset Usage Details (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/resources/connect-resources-asset-usage-details.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-asset-usage-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d99f9a5a4a94b27b72c83102fa7e268c9aff4f1df13a6f2148f23903b6ccd0a7
products:
  - Revenue Cloud
---

# Asset Usage Details (GET)

Get details of a usage-based product associated with an asset. This covers details of grants, resources, and configured rates for the product, including negotiated rates in case of a rate override.

Here are the details that this API returns.

-   Grants and resources for the product, if rates aren’t configured.
-   Grants, resources, and any configured rates for the product. The rates are returned by the [Rate Plan (GET) API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_get_rate_plan.htm).
-   Resources that include grants, if applicable, and any negotiated rates for the product in case of a rate override request.

This API doesn't return binding target rates. Use the [Binding Object Usage Details API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_retrieve_binding_object_details.htm) to retrieve binding target rates.

## Resource


```nolang
/asset-management/assets/{assetId}/usage-details
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/asset-management/assets/{02iRM0000000tCdYAI}/usage-details
```

## Available Version

63.0

## HTTP Methods

GET

## Path Parameter for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`assetId`|String|ID of the asset.|Required|63.0|

## Query Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`effectiveDate`|String|Date that's used to search for the applicable rate card entries.|Required|63.0|
|`optionalFields`|String[]|Custom fields that you can use to query these objects. [AssetRateCardEntry](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetratecardentry.htm); or [AssetRateAdjustment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetrateadjustment.htm).|Optional|63.0|

## Response Body for GET

[Usage Details](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-usage-detail-output.md)

