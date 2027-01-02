---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f835fc8b576051cda665cec47cb1064a721d81e9c6b86f58db40a0ab88e9451
title: Saved Configuration (GET, POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/resources/connect-resources-save-product-configurations.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-save-product-configurations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f94a0a30ecbfe36a9b75722fbfbfa249dc8a95deff8ee0298acc906461863a8
products:
  - Revenue Cloud
---

# Saved Configuration (GET, POST)

Save and reuse a record's configurations, and get a list of the saved configurations for a record.

## Resource


```nolang
/connect/cpq/configurator/saved-configuration
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/cpq/configurator/saved-configuration
```

## Available Version

63.0

## HTTP Methods

GET, POST

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`referenceRecordId`|String|ID of the record whose saved configurations must be retrieved.|Required|63.0|

## Response Body for GET

[Configuration List](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-favorite-list-output-represenation.md)

## Request Body for POST

**JSON Example**


```nolang
{
  "data": "{\"LegalEntity\":null,\"ProductName\":\"Monitor\",\"businessObjectType\":\"QuoteLineItem\",\"Product\":\"01txx0000006i2aAAA\",\"ItemIsPrimarySegment\":false,\"ListPrice\":144.99,\"ValidationResult\":null,\"StartDate\":null,\"ContractVolumePasId\":null,\"BillingTreatment\":null,\"PeriodBoundaryStartMonth\":null,\"SalesTransactionSourceAsset\":null,\"id\":\"0QLxx0000004C9VGAU\",\"PartnerDiscountPercent\":10,\"PriceWaterFall\":null,\"BillingFrequency\":null,\"ProductCode\":\"MO001\",\"DerivedPricingAttribute\":false,\"TaxTreatment\":null,\"Subtotal\":1739.88,\"ItemRampIdentifier\":null,\"ItemSegmentName\":null,\"SalesTransactionItemAttribute\":[{\"AttributeKey\":\"0tjxx0000000001AAA\",\"AttributeValue\":\"1080p Built-in Display\",\"ParentReference\":\"0QLxx0000004C9VGAU\",\"AttributePicklistValue\":\"0v6xx0000000001AAA\",\"IsPriceImpacting\":false,\"businessObjectType\":\"QuoteLineItemAttribute\",\"AttributeName\":\"Display\",\"id\":\"0zuxx000000000FAAQ\",\"AttributeDefinitionCode\":null,\"SalesTransactionItemAttrParent\":\"0QLxx0000004C9VGAU\"},{\"AttributeKey\":\"0tjxx0000000009AAA\",\"AttributeValue\":\"24 Inch\",\"ParentReference\":\"0QLxx0000004C9VGAU\",\"AttributePicklistValue\":\"0v6xx000000000GAAQ\",\"IsPriceImpacting\":false,\"businessObjectType\":\"QuoteLineItemAttribute\",\"AttributeName\":\"Display_Size\",\"id\":\"0zuxx000000000GAAQ\",\"AttributeDefinitionCode\":null,\"SalesTransactionItemAttrParent\":\"0QLxx0000004C9VGAU\"}],\"PricebookEntry\":\"01uxx0000008yX0AAI\",\"DiscountAmount\":null,\"PricingTermCount\":0,\"SubscriptionTermUnit\":null,\"NetUnitPrice\":144.99,\"ItemEffectiveGrantDate\":null,\"ProductCategory\":null,\"SalesTransactionAction\":null,\"SalesTransactionActionType\":null,\"SalesTransactionItemGroup\":null,\"PeriodBoundaryDay\":null,\"SalesTrxnItemDescription\":null,\"LineItemDistributionType\":null,\"ProrationPolicy\":null,\"ContractDiscountType\":null,\"TransactionType\":null,\"ParentReference\":\"0Q0xx0000004C92CAE\",\"Discount\":null,\"PricingTermUnit\":null,\"ProductSellingModel\":\"0jPxx0000000001EAA\",\"PricingSource\":null,\"StockKeepingUnit\":null,\"PartnerUnitPrice\":130.491,\"ItemTotalAdjustmentAmount\":0,\"SalesTransactionItemSource\":\"0QLxx0000004C9VGAU\",\"ContractAttributePasId\":null,\"SubscriptionTerm\":null,\"SellingModelType\":\"OneTime\",\"EndQuantity\":12,\"NetTotalPrice\":1739.88,\"TotalLineAmount\":1739.88,\"ItemSegmentType\":null,\"ProductBasedOn\":\"11Bxx000002C1nqEAC\",\"Deleted\":false,\"BillingReference\":null,\"ArePartialPeriodsAllowed\":false,\"ItemRecordedPrice\":null,\"CustomProductName\":null,\"ItemSegmentIdentifier\":null,\"SalesTransactionItemParent\":\"0Q0xx0000004C92CAE\",\"Quantity\":12,\"PeriodBoundary\":null,\"ContractDiscountValue\":null,\"LineItemDiscountValue\":null,\"ContractId\":null,\"EndDate\":null,\"ItemGroupSummarySubtotal\":null,\"IsContracted\":false,\"UnitPrice\":144.99,\"StartQuantity\":null,\"ContractPrice\":null,\"TotalPrice\":1739.88,\"LineItemDiscountType\":null,\"ItemPath\":\"01txx0000006i2aAAA\",\"productKey\":[\"0QLxx0000004C9VGAU\"]}\",
  \"description\": \"This configuration is saved for reuse.\",
  \"name\": \"Favorite Configuration\",
  \"referenceRecordId\": \"01txx0000006iCFAAY\"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`data`|String|JSON object that contains the details of the sales transaction, formatted as a string.|Optional|63.0|
|`description`|String|Description of the saved configuration.|Optional|63.0|
|`name`|String|Name of the saved configuration.|Optional|63.0|
|`referenceRecord​Id`|String|ID of the record for which the configuration must be saved.|Required|63.0|

## Response Body for POST

[Configuration Record Save](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-create-favorite-output.md)

**See Also**  


-   [*Salesforce Help*: Considerations to Save and Reuse Configurations](https://help.salesforce.com/s/articleView?id=ind.product_configurator_considerations_to_save_and_reuse_configurations.htm)

