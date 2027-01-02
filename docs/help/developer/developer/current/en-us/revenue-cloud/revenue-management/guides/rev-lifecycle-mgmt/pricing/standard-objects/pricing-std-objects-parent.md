---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6efbb3bf9cf56b0b7ecc2c100ae95cd699058617daaf874e1f8d9c52bae4d8c3
title: Salesforce Pricing Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/standard-objects/pricing-std-objects-parent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/pricing-std-objects-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f51bc7aa8dbf402e41dc8d2e447d75dfeb6ab0d7f3cd6353c1921f079c7f4d5
products:
  - Revenue Cloud
---

# Salesforce Pricing Standard Objects

The Salesforce Pricing data model provides objects and fields to manage pricing processes, such as product management and calculation and application of discounts.

-   **[AttributeAdjustmentCondition](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-attributeadjustmentcondition.md)**  


    Represents the condition applied to an attribute that determines the price of a product or service being sold. This object is available in API version 60.0 and later.

-   **[AttributeBasedAdjRule](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-attributebasedadjrule.md)**  


    Represents the attribute conditions in a rule associated with the attribute based adjustment made for a product or service being sold. This object is available in API version 60.0 and later.

-   **[AttributeBasedAdjustment](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-attributebasedadjustment.md)**  


    Represents the association between the product selling model and the price adjustment for product or service being sold based on its attributes. This object stores information about the attributes that define the price of the product or service, the discounts applied, along with its value for a given date range. This object is available in API version 60.0 and later.

-   **[AttributeDefinition](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-attributedefinition.md)**  


    Represents a product, asset, or object attribute, for example, a hardware specification or software detail. This object is available in API version 60.0 and later.

-   **[BundleBasedAdjustment](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-bundlebasedadjustment.md)**  


    Represents the association between the product selling model and the price adjustment for a product or service being sold as a bundle. This object stores information of the product or service's price, the discounts applied, along with its value for a given date range. This object is available in API version 60.0 and later.

-   **[CostBook](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-costbook.md)**  


    Represents the cost book that contains multiple cost book entries. This object is available in API version 61.0 and later.

-   **[ContractItemPrice](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricing-contractitemprice.md)**  


    Represents the price of a product on the contract. This object is available in API version 61.0 and later.

-   **[CostBookEntry](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-costbookentry.md)**  


    Represents the total cost of a product or service that’s determined based on various factors that affect a product's price. For example, when a product is manufactured, the weight of the raw material can be a cost factor based on the amount of material required and its shipping cost. This object is available in API version 61.0 and later.

-   **[PriceAdjustmentSchedule](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-priceadjustmentschedule.md)**  


    Represents a series of tiered discounts based on the number of items purchased.  This object is available in API version 60.0 and later.

-   **[PriceAdjustmentTier](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-priceadjustmenttier.md)**  


    Represents a discount tier in a price adjustment schedule.  This object is available in API version 60.0 and later.

-   **[PriceBook2](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricebook2.md)**  


    Represents a price book that contains the list of products that your org sells. This object is available in API version 60.0 and later.

-   **[PriceBookEntry](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricebookentry.md)**  


    Represents a product entry (an association between a Pricebook2 and Product2) in a price book. This object is available in API version 60.0 and later.

-   **[PriceBookEntryDerivedPrice](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricebookentryderivedprice.md)**  


    Represents the price of a product that’s derived from another source such as a product or an asset. This object is available in API version 61.0 and later.

-   **[PriceRevisionPolicy](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricerevisionpolicy.md)**  


    Represents the guidelines and methods used to modify product or service prices, often incorporating formulas based on price revision entries and various adjustments. For example, a policy might dictate that prices are revised based on a formula that considers the regional Consumer Price Index (CPI) with a specific adjustment percentage, effective from a defined date, and categorized as either a flat adjustment or one directly based on the price revision entry data. This object is available in API version 65.0 and later.

-   **[PricingAdjBatchJob](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricingadjbatchjob.md)**  


    Represents the collective update of multiple records on their prices and other adjustments.  This object is available in API version 62.0 and later.

-   **[PricingAdjBatchJobLog](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricingadjbatchjoblog.md)**  


    Represents the report that contains a list of failed adjustment requests along with an error message that describes the reason for failure. This object is available in API version 62.0 and later.

-   **[PricingAPIExecution](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricingapiexecution.md)**  


    Represents the pricing resolution for an pricing element determined using strategy name and formula. This object is available in API version 63.0 and later.

-   **[PricingProcedureResolution](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricingprocedureresolution.md)**  


    Represents a selection for a pricing procedure to execute a pricing process from a list of pricing procedures available. This object is available in API version 60.0 and later.

-   **[PricingProcessExecution](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricingprocessexecution.md)**  


    Represents a record generated during the execution of a discovery or pricing procedure. Multiple procedures may be performed within a single API call, with each recorded in a Pricing API Execution record. This object is available in API version 63.0 and later.

-   **[ProductPriceHistoryLog](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productpricehistorylog.md)**  


    Stores historical pricing data based on the product's price range. This object is available in API version 62.0 and later.

-   **[ProductPriceRange](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productpricerange.md)**  


    Represents the price range of a product determined by using a product selling model that’s stored in the relevant price book. This object is available in API version 62.0 and later.

-   **[ProductSellingModel](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productsellingmodel.md)**  


    Defines one method by which a product can be sold; for example, as a one-time sale, an evergreen subscription, or a termed subscription. If the product is sold on subscription, this object defines the subscription’s term. A product can have multiple product selling models.  This object is available in API version 60.0 and later.

-   **[ProductSellingModelDataTranslation](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productsellingmodeldatatranslation.md)**  


    Represents the translated values of the data stored within the ProductSellingModel record’s fields. This object is available in API version 61.0 and later.

-   **[ProductSellingModelOption](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productsellingmodeloption.md)**  


    A junction object between Product Selling Model and Product2. This object is available in API version 60.0 and later.

-   **[ProcedurePlanCriterion](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-procedureplancriterion.md)**  


    The procedure plan option associated with the procedure plan criterion record. This object is available in API version 67.0 and later.

-   **[ProrationPolicy](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-prorationpolicy.md)**  


    Represents the proration policy associated with a Product Selling Model Option that determines how a product's price is calculated based on subscription duration or billing periods. This object is available in API version 67.0 and later.


**See Also**  


-   [*Object Reference for the platform*: Overview of Salesforce Objects and Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_concepts.htm)
-   [*SOAP API Developer Guide*: Introduction to SOAP API](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_quickstart_intro.htm)

