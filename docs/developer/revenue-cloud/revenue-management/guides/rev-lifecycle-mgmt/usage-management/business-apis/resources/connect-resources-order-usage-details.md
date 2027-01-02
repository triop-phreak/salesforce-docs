---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4dbbf988c3768a8b6c543b16f46eac5cb810a959d8d930067fcef08db739828
title: Order Item Usage Details (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/resources/connect-resources-order-usage-details.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-order-usage-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 463758324adda37ee53fc689722e04e821f4ef618427ad678cf3c446174a0e3e
products:
  - Revenue Cloud
---

# Order Item Usage Details (GET)

Get details of a usage-based product associated with an order item.

Here are the details that this API returns.

-   Grants and resources for the product, if rates aren’t configured.
-   Grants, resources, and any configured rates for the product. The rates are returned by the [Rate Plan (GET) API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_get_rate_plan.htm).
-   Resources that include grants, if applicable, and any negotiated rates for the product in case of a rate override request.

This API doesn't return binding target rates. Use the [Binding Object Usage Details API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_retrieve_binding_object_details.htm) to retrieve binding target rates.

## Resource


```nolang
/commerce/sales-orders/line-items/{orderItemId}/usage-details
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/sales-orders/line-items/{802SG000003vZ15YAE}/usage-details
```


```nolang
https://{yourInstance}.salesforce.com/services/data​/v68.0/commerce/sales-orders/line-items/{802SG000003vZ15YAE}/usage-details?optionalFields=OrderItemRateCardEntry.MyCustomDate__c,OrderItemRateCardEntry.MyCustomNumber__c,OrderItemRateAdjustment.myCustomString__c
```

## Available Version

63.0

## HTTP Methods

GET

## Path Parameter for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`orderItemId`|String|ID of the order item.|Required|63.0|

## Query Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`effectiveDate`|String|Date that's used to search for the applicable rate card entries.|Optional|63.0|
|`optionalFields`|String[]|Custom fields that you can use to query these objects. [OrderItemRateCardEntry](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_orderitemratecardentry.htm); or [OrderItemRateAdjustment](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_orderitemrateadjustment.htm).|Optional|63.0|

## Response Body for GET

[Usage Details](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-usage-detail-output.md)

