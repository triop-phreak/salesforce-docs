---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 974b7d2be3f496ed097b53887b09a40810fe8f29439edd19fe3e3303a31c6f17
title: TMF637 v5 Resource Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/Resource_mappings/tmf637_v5_resource_mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/tmf637_v5_resource_mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 445318ef7fc52f0e923ba25f5704b9ef7815921083e6fe71674ab987b2e9f9e5
products:
  - Communications
---
# TMF637 v5 Resource Mappings

These mappings apply to TMF637 v5 on the Salesforce platform. Product inventory is modeled on Asset. Response values come from Asset and related records.

## Constraints and Limitations

- GET list and retrieve are supported from Summer '26. PATCH is supported from Winter '27 for `name`, `description`, and `productSerialNumber` only. POST and DELETE are not supported.
- `productCharacteristic` uses the current AssetStatePeriod only. The current period is the period whose StartDate is less than or equal to today and whose EndDate is greater than today or null.
- `productOrderItem` is returned on retrieve (GET by ID) only.
- Pagination uses `offset` (default 0) and `pageLimit` (default 100).
- `billingAccount`, `productSpecification`, `orderDate`, and `schemaLocation` are omitted from the response. `updatedPayload` is omitted when it is empty.
- `isBundle` is true when Product2.Type is Bundle, and false when Product2.Type is Simple.
- `status` is the latest AssetAction.CategoryEnum, ordered by ActionDate descending.
- Price currency unit is Asset.CurrencyIsoCode. A single-currency org uses the org default currency. In a multi-currency org, aggregated amounts are converted from the corporate currency by using CurrencyType.ConversionRate.
- `dutyFreeAmount.value` is the sum of AssetAction.Amount. `taxIncludedAmount.value` is the sum of AssetAction.Amount plus the sum of AssetAction.EstimatedTaxChange.
- Price alteration is available from Winter '27 and requires the GlobalPrmtRevenueCloudInteg license.
- The product offering `href` is the Product2 sObject href.

## Field Mapping

| TMF637 Field<div style="width:180px"></div>        | Salesforce Source<div style="width:220px"></div>                                      | Notes<div style="width:180px"></div>                                      |
| -------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| id                                                 | Asset.Id                                                                              |                                                                           |
| href                                               | Generated (family, entity, version, id)                                               |                                                                           |
| name                                               | Asset.Name                                                                            |                                                                           |
| description                                        | Asset.Description                                                                     |                                                                           |
| status                                             | Latest AssetAction.CategoryEnum (by ActionDate DESC)                                  |                                                                           |
| isBundle                                           | Product2.Type                                                                         | Bundle = true, Simple = false                                             |
| productOffering.id                                 | Product2.Id                                                                           |                                                                           |
| productOffering.href                               | generateSObjectHref("Product2", Product2.Id)                                          | SObject href                                                              |
| productOffering.name                               | Product2.Name                                                                         |                                                                           |
| productOrderItem                                   | AssetAction → AssetActionSource → OrderItem                                           | List per asset (single GET only)                                          |
| productOrderItem.orderItemId                       | OrderItem.OrderItemNumber                                                             |                                                                           |
| productOrderItem.productOrderId                    | Order.OrderNumber                                                                     |                                                                           |
| productOrderItem.orderDate                         | Order.EffectiveDate                                                                   |                                                                           |
| productOrderItem.orderItemAction                   | OrderAction.Type                                                                      |                                                                           |
| productSerialNumber                                | Asset.SerialNumber                                                                    |                                                                           |
| startDate                                          | Asset.LifecycleStartDate                                                              | ISO 8601                                                                  |
| terminationDate                                    | Asset.LifecycleEndDate                                                                |                                                                           |
| relatedParty                                       | Account (Id, Name)                                                                    | role = customer                                                           |
| productPrice.recurringChargePeriod                 | Latest AssetAction → ProductSellingModel.PricingTermUnit                              |                                                                           |
| productPrice.priceType                             | Latest AssetAction → ProductSellingModel.SellingModelType                             |                                                                           |
| productPrice.price.dutyFreeAmount.unit             | Asset.CurrencyIsoCode                                                                 | Org default currency for single-currency orgs                             |
| productPrice.price.dutyFreeAmount.value            | Sum(AssetAction.Amount) via aggregate query                                           | Converted from corporate currency using CurrencyType                      |
| productPrice.price.taxIncludedAmount.unit          | Asset.CurrencyIsoCode                                                                 |                                                                           |
| productPrice.price.taxIncludedAmount.value         | Sum(Amount) + Sum(EstimatedTaxChange) via aggregate query                             | Converted from corporate currency using CurrencyType                      |
| productCharacteristic                              | AssetStatePeriod (current) → AssetStatePeriodAttribute                                | Current period only                                                       |
| productCharacteristic.name                         | AttributeDefinition.Name                                                              |                                                                           |
| productCharacteristic.value                        | AttributeValue                                                                        |                                                                           |
| productCharacteristic.valueType                    | AttributeDefinition.DataType                                                          |                                                                           |
| @type                                              | Product                                                                               | Fixed value                                                               |

## Price Alteration Mapping

Available from Winter '27. License requirement: GlobalPrmtRevenueCloudInteg.

| TMF637 Field<div style="width:180px"></div> | Salesforce Source<div style="width:280px"></div>                                                                                          |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| name                                         | Promotion.Name                                                                                                                             |
| description                                  | Promotion.Description                                                                                                                      |
| price.dutyFreeAmount.value                   | AssetActionSrcPriceAdjustment.AppliedAdjustmentAmount                                                                                      |
| price.dutyFreeAmount.unit                    | AssetActionSource.CurrencyIsoCode (fallback Asset.CurrencyIsoCode)                                                                         |
| priceType                                    | AssetActionSource.ProductSellingModel.SellingModelType (lowercased)                                                                        |
| recurringChargePeriod                        | ProductSellingModel.PricingTermUnit (lowercased)                                                                                           |
| priority                                     | Promotion.PromotionConfiguration matched rule priority, else PrioritySequence                                                              |
| applicationDuration                          | PromotionConfiguration rule rewardConfiguration[].rewardDetailsList[].termBasedRewards.rewardDuration.value                                |
| unitOfMeasure                                | AssetActionSource.CurrencyIsoCode                                                                                                          |
| @type                                        | constant "PriceAlteration"                                                                                                                 |
