---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5aba710993dc8bac5685d38ae02e671388835c943fb26463664a775b9ef03abc
title: ConnectApi.ProductSellingModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-product-selling-model.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-product-selling-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9e43ebae0cc7c040714f0b434721a34cc5834b2a3b4abfa2ecebb72c29b3b9b
products:
  - Salesforce Platform
---

# ConnectApi.ProductSellingModel

Product selling model for Commerce subscriptions.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`description`|String|Description of the product selling model displayed on the UI.|60.0|
|`displayName`|String|Name of the product selling model displayed on the UI.|60.0|
|`id`|String|ID of the product selling model.|56.0|
|`name`|String|Name of the product selling model.|56.0|
|`pricingTerm`|Integer|Number of pricing term units in the pricing term. Used with `pricingTermUnit` to define the length of the pricing term. For example, if `pricingTermUnit` is `Months` and this property is 1, the subscription is priced monthly. However, if the `sellingModelType` property is set to `OneTime`, the `pricingTerm` property is empty, because the product isn’t sold as a subscription. The only allowed value for this property is 1.|56.0|
|`pricingTermUnit`|[`ConnectApi.​Pricing​TermUnit`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapipricingtermunit)|Unit of time used to define a pricing term. Value is: <ul><li>`Months`—Product is priced on a monthly basis.</li><li>`Annual`—Product is priced on an annual basis.</li></ul><br/>This unit of time is combined with a number (specified by the `pricingTerm` property) to define the full term of the subscription. For example, if the unit of time is `Months` and the `pricingTerm` property is set to 1, the subscription is priced monthly. However, if the `sellingModelType` property is set to `OneTime`, the `pricingTermUnit` property is empty, because the product isn’t sold as a subscription.|56.0|
|`sellingModelType`|[`ConnectApi.​Selling​ModelType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisellingmodeltype)|Type of product selling model. Values are: <ul><li>`Evergreen`—A subscription without an end date. An evergreen subscription continues until the shopper affirmatively cancels it.</li><li>`OneTime`—A product that isn’t sold as a subscription.</li><li>`TermDefined`—A subscription with a defined end date. The subscription continues for a specified time period. When the term ends, the subscription ends.</li></ul>|56.0|
|`subscriptionTermRule`|[`ConnectApi.​Subscription​TermRule`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-subscription-term-rule.md)|Rules for the subscription term.|59.0|

